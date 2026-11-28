import type { MouseEvent } from 'react';
import { CONFIG } from '../config';
import GoldDust from './GoldDust';

/** Editorial black & white cover with the gold wax seal. */
export default function Cover({ leaving, onOpen }: { leaving: boolean; onOpen: (e: MouseEvent<HTMLButtonElement>) => void }) {
  return (
    <section className={`overlay cover ${leaving ? 'is-leaving' : ''}`} aria-label="Wedding invitation cover">
      <img className="cover__photo" src={CONFIG.hero.src} style={{ objectPosition: CONFIG.hero.pos }} alt={`${CONFIG.groom} and ${CONFIG.bride}`} fetchPriority="high" />
      <div className="cover__shade" />
      <div className="cover__grain" />
      <div className="hair-frame"><i /><i /><i /><i /></div>
      <GoldDust fading={leaving} />
      <p className="cover__top fade-up" style={{ animationDelay: '.2s' }}>The Wedding of</p>
      <div className="cover__bottom">
        <h1 className="cover__names gold-foil fade-up" data-text={`${CONFIG.groom} & ${CONFIG.bride}`} style={{ animationDelay: '.5s' }}>{CONFIG.groom} &amp; {CONFIG.bride}</h1>
        <p className="cover__date date fade-up" style={{ animationDelay: '.75s' }}>December 19<sup className="ord">th</sup>, 2026</p>
        <p className="cover__time fade-up" style={{ animationDelay: '.85s' }}>Shubh Muhurtham · 4:28 AM<br /><span className="cover__early">(early morning of 20<sup className="ord">th</sup>)</span></p>
        <p className="cover__place fade-up" style={{ animationDelay: '.95s' }}>{CONFIG.venue.name}<br />{CONFIG.venue.city}</p>
        <button className="seal fade-up" style={{ animationDelay: '1.2s' }} onClick={onOpen} aria-label="Open the invitation">
          <span className="seal__halo" />
          <span className="seal__word">Open</span>
        </button>
        <p className="cover__tap fade-up" style={{ animationDelay: '1.45s' }}>Tap to Open</p>
        <p className="cover__mono fade-up" style={{ animationDelay: '1.6s' }}>H &amp; J · 19 · 12 · 2026</p>
      </div>
    </section>
  );
}
