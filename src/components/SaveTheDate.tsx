import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { CONFIG } from '../config';
import { Flourish, Namam } from './Ornaments';
import Petals, { type PetalsHandle } from './Petals';

const MIN = 24;
const fringe = Array.from({ length: 8 }, (_, i) => {
  const x = 10.6 + i * 1.25;
  return `M${x.toFixed(1)} 37 Q${(x + (i - 3.5) * 0.3).toFixed(1)} 56 ${(15 + (x - 15) * 1.5).toFixed(1)} 76`;
});

/** "Pull the tassel to unroll the date" — drag (or tap) to open the royal scroll. */
export default function SaveTheDate({ startOpen = false }: { startOpen?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const petals = useRef<PetalsHandle>(null);
  const [opened, setOpened] = useState(false);
  const [dragging, setDragging] = useState(false);
  const st = useRef({ h: MIN, maxH: 0, opened: false, anim: 0, drag: null as null | { y: number; h: number; t: number; moved: number } });

  const set = (v: number) => { st.current.h = v; if (paper.current) paper.current.style.height = `${v}px`; };
  const animateTo = (target: number, dur: number, done?: () => void) => {
    cancelAnimationFrame(st.current.anim);
    const from = st.current.h, t0 = performance.now();
    const ease = target > from ? (x: number) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2 : (x: number) => 1 - (1 - x) ** 3;
    const step = (now: number) => {
      const x = Math.min(1, (now - t0) / dur);
      set(from + (target - from) * ease(x));
      if (x < 1) st.current.anim = requestAnimationFrame(step); else { set(target); done?.(); }
    };
    st.current.anim = requestAnimationFrame(step);
  };
  const open = () => {
    if (st.current.opened) return;
    st.current.opened = true;
    animateTo(st.current.maxH, 1400, () => {
      setOpened(true);
      const r = paper.current!.getBoundingClientRect(), c = section.current!.getBoundingClientRect();
      petals.current?.burst(r.left - c.left + r.width / 2, r.top - c.top + r.height * 0.45);
    });
  };

  useEffect(() => {
    const measure = () => { st.current.maxH = inner.current!.offsetHeight; if (st.current.opened) set(st.current.maxH); };
    measure();
    document.fonts?.ready.then(measure);
    addEventListener('resize', measure);
    if (startOpen) open();
    return () => removeEventListener('resize', measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const down = (e: RPointerEvent<HTMLElement>) => {
    if (st.current.opened) return;
    cancelAnimationFrame(st.current.anim);
    st.current.drag = { y: e.clientY, h: st.current.h, t: performance.now(), moved: 0 };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    e.preventDefault();
  };
  const move = (e: RPointerEvent<HTMLElement>) => {
    const d = st.current.drag; if (!d) return;
    const dy = e.clientY - d.y; d.moved = Math.max(d.moved, Math.abs(dy));
    set(Math.min(st.current.maxH, Math.max(MIN, d.h + dy)));
    if (st.current.h >= st.current.maxH - 2) { st.current.drag = null; setDragging(false); open(); }
  };
  const up = () => {
    const d = st.current.drag; if (!d) return;
    const tap = d.moved < 8 && performance.now() - d.t < 400;
    st.current.drag = null; setDragging(false);
    if (tap || st.current.h > st.current.maxH * 0.3) open(); else animateTo(MIN, 450);
  };
  const handlers = { onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up };

  return (
    <section ref={section} id="save-the-date" className={`std ${opened ? 'is-open' : ''} ${dragging ? 'is-dragging' : ''}`} aria-label="Save the date">
      <Petals ref={petals} />
      <div className="std__inner">
        <p className="std__kicker">{CONFIG.families} families</p>
        <h2 className="std__title">Save the Date</h2>
        <div className="divider"><i /><b /><i /></div>
        <p className="std__sub">Pull the tassel to unroll the date</p>

        <div className="scroll">
          <div className="roller"><span className="roller__band roller__band--l" /><span className="roller__band roller__band--r" /></div>
          <div ref={paper} className="paper" style={{ height: MIN }}>
            <div ref={inner} className="paper__inner">
              <div className="paper__frame" />
              {(['tl', 'tr', 'bl', 'br'] as const).map((c) => <Flourish key={c} className={`paper__corner paper__corner--${c}`} />)}
              <Namam className="paper__emblem" />
              <p className="paper__sri">॥ OM NAMO VENKATESAYA ॥</p>
              <h3 className="paper__muhurtham">Shubh Muhurtham</h3>
              <p className="paper__names">{CONFIG.groom}<svg className="paper__infinity" viewBox="0 0 24 12" aria-label="and"><path d="M6 10.5C3.5 10.5 1.5 8.6 1.5 6S3.5 1.5 6 1.5c4.5 0 7.5 9 12 9 2.5 0 4.5-1.9 4.5-4.5S20.5 1.5 18 1.5c-4.5 0-7.5 9-12 9Z" fill="none" stroke="url(#gFoil)" strokeWidth="1.5" strokeLinecap="round" /></svg>{CONFIG.bride}</p>
              <p className="paper__month date">December</p>
              <div className="paper__daterow date"><span>Saturday</span><b>19<sup className="ord">th</sup></b><span>4:28 AM</span></div>
              <p className="paper__early">(early morning of 20<sup className="ord">th</sup>)</p>
              <p className="paper__year date">2026</p>
              <p className="paper__lagnam">Vrischika Lagnam · Aswini Nakshatram</p>
            </div>
          </div>
          <div className="roller roller--bottom" {...handlers}>
            <span className="roller__band roller__band--l" /><span className="roller__band roller__band--r" />
            <button className="tassel" aria-label="Pull the tassel to unroll the date"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } }}>
              <svg viewBox="0 0 30 80" aria-hidden="true">
                <path d="M15 -2 V22" stroke="#C69B4B" strokeWidth="2" />
                <circle cx="15" cy="25" r="5.2" fill="url(#gFoil)" stroke="#a07a35" strokeWidth=".6" />
                <path d="M11 36 C9 50 7.4 64 8 76 H22 C22.6 64 21 50 19 36Z" fill="#efdcab" />
                <g stroke="#c9a45c" strokeWidth=".9" fill="none" strokeLinecap="round">{fringe.map((d) => <path key={d} d={d} />)}</g>
                <path d="M10 30 H20 L19.2 37 H10.8Z" fill="url(#gFoil)" stroke="#a07a35" strokeWidth=".5" />
                <rect x="10.2" y="45" width="9.6" height="2.8" rx="1.2" fill="#5A1422" />
              </svg>
            </button>
            <div className="pull-hint" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 4v15M6 13l6 6 6-6" /></svg>pull
            </div>
          </div>
        </div>

        <div className="std__scrollhint" aria-hidden="true"><span className="std__scrollhint-line" /><span className="std__scrollhint-text">scroll</span></div>
        <div className="std__after">
          {!opened && <button className="std__tap" onClick={open}>or tap here to unroll</button>}
          <button className="std__next" onClick={() => document.getElementById('invitation')?.scrollIntoView({ behavior: 'smooth' })}>
            Scroll down for the Wedding Journey<span>↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
