'use client';

import { useEffect, useReducer, useRef } from 'react';

const TEAMS = ['You', 'Falcons', 'Titans', 'Kings'];
const PURSE = 100000, STEP = 5000, SQUAD = 3;
const LOTS = [
  { name: 'Opening batter', category: 'Category A+', base: 15000, worth: [0, 34000, 45000, 28000] },
  { name: 'Left-arm spinner', category: 'Category B', base: 5000, worth: [0, 20000, 12000, 26000] },
  { name: 'All-rounder', category: 'Category A+', base: 15000, worth: [0, 52000, 38000, 44000] },
  { name: 'Wicketkeeper', category: 'Category A', base: 10000, worth: [0, 22000, 31000, 26000] },
  { name: 'Fast bowler', category: 'Category A', base: 10000, worth: [0, 36000, 27000, 41000] },
];
const money = (n: number) => n.toLocaleString('en-IN');

interface State { phase: 'ready' | 'live' | 'sold' | 'end'; lot: number; bid: number; lead: number; calls: number; purse: number[]; squad: { lot: number; price: number }[][] }
type Action = { type: 'start' | 'next' | 'tick' | 'again' } | { type: 'bid'; team: number };

const fresh: State = { phase: 'ready', lot: 0, bid: 0, lead: -1, calls: 0, purse: TEAMS.map(() => PURSE), squad: TEAMS.map(() => []) };
const nextBid = (s: State) => (s.lead < 0 ? LOTS[s.lot].base : s.bid + STEP);

/** The keenest rival who still wants the player at the next price, or -1. */
function rival(s: State) {
  const price = nextBid(s);
  let best = -1;
  LOTS[s.lot].worth.forEach((w, t) => { if (t > 0 && t !== s.lead && w >= price && s.purse[t] >= price && (best < 0 || w > LOTS[s.lot].worth[best])) best = t; });
  return best;
}

function reduce(s: State, a: Action): State {
  switch (a.type) {
    case 'start': return { ...fresh, phase: 'live' };
    case 'again': return fresh;
    case 'bid':
      if (s.phase !== 'live' || a.team === s.lead || nextBid(s) > s.purse[a.team] || (a.team === 0 && s.squad[0].length >= SQUAD)) return s;
      return { ...s, bid: nextBid(s), lead: a.team, calls: 0 };
    case 'tick': {
      if (s.phase !== 'live') return s;
      const r = rival(s);
      if (r > 0) return { ...s, bid: nextBid(s), lead: r, calls: 0 };
      if (s.calls < 2) return { ...s, calls: s.calls + 1 };
      if (s.lead < 0) return { ...s, phase: 'sold' };
      return {
        ...s, phase: 'sold',
        purse: s.purse.map((p, t) => (t === s.lead ? p - s.bid : p)),
        squad: s.squad.map((q, t) => (t === s.lead ? [...q, { lot: s.lot, price: s.bid }] : q)),
      };
    }
    case 'next': return s.lot + 1 < LOTS.length ? { ...s, phase: 'live', lot: s.lot + 1, bid: 0, lead: -1, calls: 0 } : { ...s, phase: 'end' };
  }
}

export default function Auction() {
  const [s, act] = useReducer(reduce, fresh);
  const lot = LOTS[s.lot];
  const next = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (s.phase !== 'live') return;
    // Rivals think a little longer than you do, so there is always time to answer.
    const t = setTimeout(() => act({ type: 'tick' }), s.calls ? 1500 : 1900);
    return () => clearTimeout(t);
  }, [s]);
  useEffect(() => { if (s.phase === 'sold') next.current?.focus({ preventScroll: true }); }, [s.phase]);

  if (s.phase === 'ready' || s.phase === 'end') {
    const mine = s.squad[0];
    return (
      <div className="board">
        {s.phase === 'ready' ? (
          <><h2 className="h2">Take a seat</h2><p style={{ margin: '12px 0 22px', maxWidth: 540 }}>You own a franchise. You have {money(PURSE)} points and room for {SQUAD} players. Five go under the hammer and three other teams want them too.</p>
            <button type="button" className="btn" onClick={() => act({ type: 'start' })}>Start the auction</button></>
        ) : (
          <><h2 className="h2">{mine.length ? `You signed ${mine.length} of ${SQUAD}` : 'You went home with a full purse'}</h2>
            <ul className="rules" style={{ margin: '18px 0', maxWidth: 520 }}>{mine.map((p) => <li key={p.lot} style={{ display: 'flex', justifyContent: 'space-between' }}><span>{LOTS[p.lot].name}</span><b>{money(p.price)}</b></li>)}<li style={{ display: 'flex', justifyContent: 'space-between' }}><span>Left in your purse</span><b>{money(s.purse[0])}</b></li></ul>
            <button type="button" className="btn" onClick={() => act({ type: 'again' })}>Play again</button></>
        )}
      </div>
    );
  }

  const full = s.squad[0].length >= SQUAD, price = nextBid(s), poor = price > s.purse[0];
  const say = s.phase === 'sold' ? (s.lead < 0 ? 'No bids. Unsold.' : s.lead === 0 ? `Yours for ${money(s.bid)}.` : `Sold to the ${TEAMS[s.lead]}.`)
    : s.calls === 1 ? 'Going once.' : s.calls === 2 ? 'Going twice.'
    : s.lead < 0 ? `Bidding opens at ${money(lot.base)}.` : s.lead === 0 ? 'You have the bid.' : `${TEAMS[s.lead]} have the bid.`;
  return (
    <div className="board">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px 32px', alignItems: 'baseline' }}>
        <div><h2 className="h3">{lot.name}</h2><p>{lot.category}, player {s.lot + 1} of {LOTS.length}</p></div>
        <span className="bid">{money(s.bid)}</span>
      </div>
      <p aria-live="polite" style={{ minHeight: 34, margin: '8px 0 16px', fontWeight: 700, fontSize: 22 }}>{say}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between', minHeight: 96 }}>
        {s.phase === 'live'
          ? <button type="button" className="btn" disabled={s.lead === 0 || poor || full} onClick={() => act({ type: 'bid', team: 0 })}>{full ? 'Your squad is full' : poor ? 'Not enough points' : `Bid ${money(price)}`}</button>
          : <button ref={next} type="button" className="btn" onClick={() => act({ type: 'next' })}>{s.lot + 1 < LOTS.length ? 'Next player' : 'See your squad'}</button>}
        {s.phase === 'sold' && <span className="stamp">{s.lead < 0 ? 'UNSOLD' : 'SOLD!'}</span>}
      </div>
      <ul className="purses">{TEAMS.map((t, i) => <li key={t} className={i === s.lead ? 'lead' : ''}><b>{t}</b><br />{money(s.purse[i])}<br />{s.squad[i].length} {s.squad[i].length === 1 ? 'player' : 'players'}</li>)}</ul>
    </div>
  );
}
