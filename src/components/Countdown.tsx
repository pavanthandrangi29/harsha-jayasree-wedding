import { useEffect, useState } from 'react';
import { CONFIG } from '../config';

const target = new Date(CONFIG.muhurthamISO).getTime();
const parts = (ms: number) => ({
  d: Math.floor(ms / 864e5), h: Math.floor((ms % 864e5) / 36e5), m: Math.floor((ms % 36e5) / 6e4), s: Math.floor((ms % 6e4) / 1e3),
});
const pad = (n: number) => String(n).padStart(2, '0');

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = target - now;
  if (left <= 0) return <p className="cd-label">Happily married! Thank you for your blessings ❤</p>;
  const p = parts(left);
  return (
    <>
      <div className="countdown" data-reveal>
        {([[String(p.d), 'Days'], [pad(p.h), 'Hours'], [pad(p.m), 'Mins'], [pad(p.s), 'Secs']] as const).map(([v, l]) => (
          <div className="cd" key={l}><b>{v}</b><small>{l}</small></div>
        ))}
      </div>
      <p className="cd-label">until the Shubh Muhurtham</p>
    </>
  );
}
