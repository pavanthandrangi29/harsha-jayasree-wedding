import { useEffect, useRef, useState } from 'react';
import { CONFIG } from '../config';
import { ordinals } from '../lib/text';
import CoupleNames from './CoupleNames';

/**
 * 5-second black & white montage: overlapping crossfades with Ken Burns motion,
 * a drifting gold light-leak and a progress line, then a curtain lift.
 */
export default function Montage({ onDone }: { onDone: () => void }) {
  const n = CONFIG.montage.length;
  const [shown, setShown] = useState<number[]>([]); // slides currently opaque
  const [current, setCurrent] = useState(0);
  const [lifting, setLifting] = useState(false);
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);
  const lifted = useRef(false);

  const lift = () => {
    if (lifted.current) return;
    lifted.current = true;
    timers.current.forEach(clearTimeout);
    setLifting(true);
    window.setTimeout(onDone, 900);
  };

  useEffect(() => {
    const step = CONFIG.montageMs / n, t = timers.current;
    requestAnimationFrame(() => setRunning(true));
    for (let i = 0; i < n; i++) {
      t.push(window.setTimeout(() => {
        setCurrent(i);
        setShown((s) => [...s, i]);
        // hide the previous slide only once this one is fully opaque — no black gaps
        if (i) t.push(window.setTimeout(() => setShown((s) => s.filter((k) => k !== i - 1)), 520));
      }, i ? i * step - 180 : 0));
    }
    t.push(window.setTimeout(lift, CONFIG.montageMs));
    return () => t.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className={`overlay montage ${lifting ? 'is-lifting' : ''}`} aria-label="Photo montage">
      {CONFIG.montage.map((m, i) => (
        <div key={m.src} className={`montage__slide ${shown.includes(i) ? 'is-shown' : ''}`}>
          <img src={m.src} alt="" style={{ objectPosition: m.pos }} className={shown.includes(i) || current >= i ? m.motion : ''} decoding="sync" />
        </div>
      ))}
      <div className="montage__leak" />
      <div className="montage__vignette" />
      <div className="montage__frame" />
      <div className="montage__track"><div className={`montage__progress ${running ? 'is-running' : ''}`} /></div>
      <div className="montage__foot">
        <div>
          <CoupleNames className="montage__names" />
          <p className="montage__cap">{ordinals(CONFIG.montage[current].caption)}</p>
        </div>
        <div className="montage__right">
          <span className="montage__count">{`0${current + 1} / 0${n}`}</span>
          <button className="montage__skip" onClick={lift}>Skip</button>
        </div>
      </div>
    </section>
  );
}
