'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, ViewTransition, type MouseEvent } from 'react';
import { SHOPS } from '@/lib/site';

// Where the four shops stand in the picture, in % of its width.
const LEFT = 1.613, WIDTH = 24.194;
const middle = (i: number) => LEFT + WIDTH * (i + 0.5);
const OPEN_MS = 620; // matches .roll in site.css

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A lane of four shutters. One rolls up, and the photo inside grows into the next page. */
export default function Gali() {
  const router = useRouter();
  const lane = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [open, setOpen] = useState(-1);
  const [near, setNear] = useState(-1);

  const look = useCallback(() => {
    const e = lane.current;
    if (!e) return;
    const fits = e.scrollWidth <= e.clientWidth + 4;
    const at = ((e.scrollLeft + e.clientWidth / 2) / e.scrollWidth) * 100;
    setNear(fits ? -1 : Math.max(0, Math.min(3, Math.round((at - middle(0)) / WIDTH))));
  }, []);

  const goTo = (i: number) => {
    const e = lane.current;
    if (e && e.scrollWidth > e.clientWidth + 4) e.scrollTo({ left: (e.scrollWidth * middle(i)) / 100 - e.clientWidth / 2, behavior: calm() ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    SHOPS.forEach((s) => { if (s.id !== 'uscl') router.prefetch(s.href); });
    const first = setTimeout(look, 500);
    // Coming back from the league site can restore this page as it was left: shut the shop again.
    const back = (e: PageTransitionEvent) => { if (e.persisted) setOpen(-1); };
    addEventListener('resize', look);
    addEventListener('pageshow', back);
    const pending = timers.current;
    return () => { removeEventListener('resize', look); removeEventListener('pageshow', back); clearTimeout(first); pending.forEach(clearTimeout); };
  }, [look, router]);

  const enter = (e: MouseEvent, i: number) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (open >= 0) return;
    const { id, href } = SHOPS[i];
    const go = () => (id === 'uscl' ? window.location.assign(href) : router.push(href));
    if (calm()) return go();
    goTo(i);
    setOpen(i);
    timers.current.push(setTimeout(go, OPEN_MS), setTimeout(() => setOpen(-1), 9000)); // shut again if the next page never came
  };

  return (
    <section className="gali" aria-label="Our four shops">
      <div ref={lane} className="lane" onScroll={look}>
        <div className="stage" style={{ transformOrigin: `${middle(Math.max(0, open))}% 66%`, transform: open >= 0 ? 'scale(1.12)' : 'none' }}>
          <img className="full" src="/lane/shut-1500.webp" srcSet="/lane/shut-1500.webp 1500w, /lane/shut-2400.webp 2400w" sizes="max(100vw, 160vh)" fetchPriority="high" alt="Four shops on a city street at dusk: Shop, Sportswear, Auction House and USCL" />
          {SHOPS.map((s, i) => {
            const l = LEFT + WIDTH * i, r = l + WIDTH;
            const mask = `linear-gradient(90deg,transparent ${l - 0.6}%,#000 ${l + 1.6}%,#000 ${r - 1.6}%,transparent ${r + 0.6}%)`;
            return (
              <div key={s.id}>
                <img className="full glow" src="/lane/open-1500.webp" srcSet="/lane/open-1500.webp 1500w, /lane/open-2400.webp 2400w" sizes="max(100vw, 160vh)" alt="" style={{ opacity: open === i ? 1 : 0, maskImage: mask, WebkitMaskImage: mask }} />
                <a className="tap" href={s.href} aria-label={`${s.name}: ${s.line}`} onClick={(e) => enter(e, i)} style={{ left: `${l}%` }}>
                  <span className="hole">
                    <ViewTransition name={`photo-${s.id}`} share="morph" default="none"><img src={`/lane/in-${s.id}.webp`} alt="" /></ViewTransition>
                    <span className={`roll${open === i ? ' go' : near === i && open < 0 ? ' peek' : ''}`}><img src={`/lane/out-${s.id}.webp`} alt="" /></span>
                  </span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
      <div className="over" style={{ opacity: open < 0 ? 1 : 0 }}>
        <h1 className="h1">Everything your team needs to play cricket</h1>
        <p>Tap a shutter to walk in</p>
      </div>
      <nav className="tabs" aria-label="Look along the street">{SHOPS.map((s, i) => <button key={s.id} type="button" aria-pressed={near === i} onClick={() => goTo(i)}>{s.short}</button>)}</nav>
    </section>
  );
}
