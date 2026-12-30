'use client';

import { useMemo, useState } from 'react';
import { chatApp, messageLink } from '@/lib/site';
import Jersey, { COLOURS, PATTERNS, type Design } from './Jersey';

const EXTRAS = ['Trousers', 'Caps', 'Kit bags with names', 'Training tees', 'League merchandise'];
const colourName = (hex: string) => COLOURS.find((c) => c[1] === hex)?.[0] ?? hex;

/** "Rohit 45" per line, number optional. */
function readSquad(text: string) {
  return text.split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 25).map((line) => {
    const m = /^(.*?)[\s,.\-]*(\d{1,3})$/.exec(line);
    return { name: (m ? m[1] : line).trim().slice(0, 14), number: m ? m[2] : '' };
  });
}

function Swatches({ label, value, onPick }: { label: string; value: string; onPick: (hex: string) => void }) {
  return (
    <div role="group" aria-label={label}>
      <p style={{ fontWeight: 700, marginBottom: 6 }}>{label}: {colourName(value)}</p>
      <div className="swatches">{COLOURS.map(([name, hex]) => <button key={hex} type="button" className="swatch" aria-label={name} aria-pressed={hex === value} onClick={() => onPick(hex)} style={{ '--c': hex } as React.CSSProperties} />)}</div>
    </div>
  );
}

export default function Designer() {
  const [design, setDesign] = useState<Design>({ team: 'Falcons', base: '#1b2450', second: '#f2601d', pattern: 'Fade' });
  const [front, setFront] = useState(false);
  const [name, setName] = useState('Captain');
  const [number, setNumber] = useState('10');
  const [squad, setSquad] = useState('Aarav 7\nKabir 18\nMeera 23\nDev 45\nIshaan 99');
  const [count, setCount] = useState('15');
  const [extras, setExtras] = useState<string[]>([]);
  const [when, setWhen] = useState('');
  const set = (part: Partial<Design>) => setDesign((d) => ({ ...d, ...part }));
  const players = useMemo(() => readSquad(squad), [squad]);

  const look = `${design.pattern}, ${colourName(design.base)}${` with ${colourName(design.second)}`}`;
  const message = [
    'Hi Urban Sports, I would like a quote for team kit.',
    `Team: ${design.team || 'not decided'}`,
    `Jersey: ${look}`,
    `Quantity: ${count || 'not sure'}`,
    ...(extras.length ? [`Also: ${extras.join(', ')}`] : []),
    ...(when ? [`Needed by: ${when.split('-').reverse().join('/')}`] : []),
    ...(players.length ? ['Names:', ...players.map((p) => `${p.name} ${p.number}`.trim())] : []),
  ].join('\n');

  return (
    <>
      <div className="split try" style={{ alignItems: 'center' }}>
        <div style={{ display: 'grid', gap: 22 }}>
          <div className="fields">
            <label className="field wide">Team name<input value={design.team} maxLength={18} autoComplete="off" onChange={(e) => { set({ team: e.target.value }); setFront(true); }} /></label>
            <label className="field">Player name<input value={name} maxLength={14} autoComplete="off" onChange={(e) => { setName(e.target.value); setFront(false); }} /></label>
            <label className="field">Number<input value={number} maxLength={3} inputMode="numeric" autoComplete="off" onChange={(e) => setNumber(e.target.value.replace(/\D/g, ''))} /></label>
          </div>
          <Swatches label="Main colour" value={design.base} onPick={(base) => set({ base })} />
          <Swatches label="Second colour" value={design.second} onPick={(second) => set({ second })} />
          <div role="group" aria-label="Pattern" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {PATTERNS.map((p) => <button key={p} type="button" className="pick" aria-pressed={p === design.pattern} onClick={() => set({ pattern: p })}>{p}</button>)}
          </div>
        </div>
        <div className="try-on" style={{ textAlign: 'center' }}>
          <Jersey design={design} name={name} number={number} front={front} label={front ? `Front of the jersey: ${design.team}` : `Back of the jersey: ${name} ${number}`} />
          <button type="button" className="btn line" style={{ marginTop: 18 }} onClick={() => setFront(!front)}>{front ? 'See the back' : 'See the front'}</button>
        </div>
      </div>

      <section style={{ marginTop: 'clamp(60px, 8vw, 110px)' }}>
        <h2 className="h2">Now see the whole squad</h2>
        <p style={{ margin: '12px 0 22px', maxWidth: 560 }}>One player on each line, name then number. It goes to us with your quote request.</p>
        <label className="field" style={{ maxWidth: 460 }}>Squad list<textarea rows={6} value={squad} onChange={(e) => setSquad(e.target.value)} maxLength={900} spellCheck={false} /></label>
      </section>
      <ul className="rail" tabIndex={0} aria-label="Your team's jerseys" style={{ marginTop: 28 }}>
        {players.map((p, i) => <li key={i}><Jersey design={design} name={p.name} number={p.number} label={`${p.name} ${p.number}`} /></li>)}
      </ul>

      <section style={{ marginTop: 'clamp(60px, 8vw, 110px)', display: 'grid', gap: 22 }}>
        <h2 className="h2">Get a price</h2>
        <div className="fields" style={{ maxWidth: 560 }}>
          <label className="field">How many jerseys<input value={count} inputMode="numeric" maxLength={5} onChange={(e) => setCount(e.target.value.replace(/\D/g, ''))} /></label>
          <label className="field">Needed by (optional)<input type="date" value={when} onChange={(e) => setWhen(e.target.value)} /></label>
        </div>
        <div role="group" aria-label="Also needed">
          <p style={{ fontWeight: 700, marginBottom: 8 }}>Also needed</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {EXTRAS.map((x) => <button key={x} type="button" className="pick" aria-pressed={extras.includes(x)} onClick={() => setExtras((e) => (e.includes(x) ? e.filter((v) => v !== x) : [...e, x]))}>{x}</button>)}
          </div>
        </div>
        <div><a className="btn" href={messageLink(message, `Kit quote for ${design.team}`)}>Send it for a quote on {chatApp}</a>
          <p style={{ marginTop: 12, maxWidth: 520 }}>Your design, names and numbers are typed into the message for you. Final artwork comes back to you before we print.</p></div>
      </section>
    </>
  );
}
