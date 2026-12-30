'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SHOPS } from '@/lib/site';
import { calm } from './Shutter';

// Where the four shops stand in the picture, in % of its width.
const LEFT = 1.613, WIDTH = 24.194, OPENING = 19.355, POST = 2.419;
const left = (i: number) => LEFT + WIDTH * i;
const middle = (i: number) => left(i) + WIDTH / 2;

const src = (name: string) => ({
  src: `/gali/${name}-1500.webp`,
  srcSet: `/gali/${name}-1500.webp 1500w, /gali/${name}-2400.webp 2400w`,
  sizes: 'max(100vw, 160vh)',
});

export default function Gali() {
  const router = useRouter();
  const lane = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const busy = useRef(false);
  const [open, setOpen] = useState(-1);
  const [zoom, setZoom] = useState(false);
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
    // Coming back from the league site can restore this page exactly as it was left: shut the shop again.
    const back = (e: PageTransitionEvent) => { if (e.persisted) { busy.current = false; setOpen(-1); setZoom(false); } };
    addEventListener('resize', look);
    addEventListener('pageshow', back);
    const pending = timers.current;
    return () => { removeEventListener('resize', look); removeEventListener('pageshow', back); clearTimeout(first); pending.forEach(clearTimeout); };
  }, [look, router]);

  const enter = (i: number) => {
    if (busy.current) return;
    busy.current = true;
    const { id, href } = SHOPS[i];
    const go = () => (id === 'uscl' ? window.location.assign(href) : router.push(href));
    if (calm()) return go();
    goTo(i);
    setOpen(i);
    timers.current.push(
      setTimeout(() => setZoom(true), 430),
      setTimeout(go, 1080),
      setTimeout(() => { busy.current = false; setOpen(-1); setZoom(false); }, 9000), // the next page never came
    );
  };

  const idle = open < 0;
  return (
    <section aria-label="The gali" className="gali">
      <div ref={lane} className="lane" onScroll={look}>
        <div className="stage" style={{ transformOrigin: `${middle(Math.max(0, open))}% 66%`, transform: zoom ? 'scale(4.6)' : 'none' }}>
          <img className="full" {...src('lane-shut')} fetchPriority="high" alt="A night lane with four painted shop shutters: Shop, Sportswear, Auction House and USCL" />
          {SHOPS.map((s, i) => {
            const l = left(i), r = l + WIDTH, on = open === i, peek = idle && near === i;
            const mask = `linear-gradient(90deg,transparent ${l - 0.6}%,#000 ${l + 1.6}%,#000 ${r - 1.6}%,transparent ${r + 0.6}%)`;
            const shift = { left: `-${(l + POST) / (OPENING / 100)}%` };
            return (
              <div key={s.id}>
                <img className="full glow" {...src('lane-open')} alt="" style={{ opacity: on ? 1 : peek ? 0.5 : 0, maskImage: mask, WebkitMaskImage: mask }} />
                <button type="button" className="tap" aria-label={`Open ${s.name}`} onClick={() => enter(i)} style={{ left: `${l}%` }}>
                  <span className="hole">
                    <img {...src('lane-open')} alt="" style={shift} />
                    <span className={`roll${on ? ' go' : peek ? ' peek' : ''}`}><img {...src('lane-shut')} alt="" style={shift} /></span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <div className="sky" style={{ opacity: idle ? 1 : 0 }}>
        <h1>Everything cricket. One gali.</h1>
        <p className="hint">Tap a shutter to walk in</p>
      </div>
      <nav className="tabs" aria-label="Shops in the lane" style={{ visibility: idle ? 'visible' : 'hidden' }}>
        {SHOPS.map((s, i) => <button key={s.id} type="button" aria-pressed={near === i} onClick={() => goTo(i)}>{s.short}</button>)}
      </nav>
    </section>
  );
}
