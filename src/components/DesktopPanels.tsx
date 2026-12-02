import { useEffect, useState } from 'react';
import { CONFIG } from '../config';
import CoupleNames from './CoupleNames';
import { Corners, Namam } from './Ornaments';

const target = new Date(CONFIG.muhurthamISO).getTime();
const pad = (n: number) => String(n).padStart(2, '0');
const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;

/**
 * Wide screens only (hidden by CSS on phones and tablets): elegant panels beside the
 * invitation — the couple and date on the left, a countdown, QR code and share on the right.
 */
export default function DesktopPanels({ visible }: { visible: boolean }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!visible || !matchMedia('(min-width: 1100px)').matches) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [visible]);
  const left = Math.max(0, target - now);
  const cd = [
    [Math.floor(left / 864e5), 'Days'], [pad(Math.floor((left % 864e5) / 36e5)), 'Hours'],
    [pad(Math.floor((left % 36e5) / 6e4)), 'Mins'], [pad(Math.floor((left % 6e4) / 1e3)), 'Secs'],
  ] as const;
  const share = `https://wa.me/?text=${encodeURIComponent(CONFIG.shareUrl)}`;

  return (
    <div className={`desk ${visible ? 'is-on' : ''}`} aria-hidden={!visible}>
      <aside className="desk__panel desk__panel--left">
        <div className="desk__card">
          <Corners className="desk-orn" />
          <Namam className="desk__emblem" />
          <p className="desk__sri">॥ ఓం నమో వేంకటేశాయ ॥</p>
          <p className="desk__kicker">The Wedding of</p>
          <CoupleNames className="desk__names" />
          <p className="desk__full">Chi. Harsha &nbsp;❀&nbsp; Chi. La. Sou. Jayasree</p>
          <div className="desk__rule"><i /><b /><i /></div>
          <p className="desk__day">Saturday</p>
          <p className="desk__date date">19<sup className="ord">th</sup> December 2026</p>
          <p className="desk__time">Shubh Muhurtham · 4:28 AM<br /><span>(early morning of 20<sup className="ord">th</sup>)</span></p>
          <div className="desk__rule"><i /><b /><i /></div>
          <p className="desk__venue">{CONFIG.venue.name}<small>{CONFIG.venue.city}</small></p>
        </div>
      </aside>

      <aside className="desk__panel desk__panel--right">
        <div className="desk__card">
          <Corners className="desk-orn" />
          <p className="desk__kicker">Counting down to the Muhurtham</p>
          <div className="desk__countdown">
            {cd.map(([v, l]) => <div key={l}><b>{v}</b><small>{l}</small></div>)}
          </div>
          <div className="desk__rule"><i /><b /><i /></div>
          <p className="desk__kicker">Best experienced on your phone</p>
          <div className="desk__qr"><img src={asset('assets/qr-invite.svg')} alt="QR code to open the invitation on your phone" width="148" height="148" /></div>
          <p className="desk__hint">Scan to open the invitation</p>
          <a className="desk__share" href={share} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
        </div>
      </aside>
    </div>
  );
}
