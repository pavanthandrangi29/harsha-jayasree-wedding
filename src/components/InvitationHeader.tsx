import { CONFIG } from '../config';
import Countdown from './Countdown';
import { Namam } from './Ornaments';
import CoupleNames from './CoupleNames';

export default function InvitationHeader() {
  return (
    <header className="inv-head">
      <Namam className="inv-head__emblem" />
      <p className="inv-head__sri">॥ ఓం నమో వేంకటేశాయ ॥</p>
      <p className="inv-head__invite">With the blessings of elders, the {CONFIG.families} families joyfully invite you to the wedding of</p>
      <CoupleNames as="h1" className="inv-head__names" />
      <p className="inv-head__full">{CONFIG.fullNames}</p>
      <div className="inv-head__date" data-reveal>
        <p className="inv-head__day">Saturday</p>
        <p className="inv-head__big date">19<sup className="ord">th</sup> December 2026</p>
        <p className="inv-head__time">4:28 AM · Shubh Muhurtham<br /><span className="inv-head__early">(early morning of 20<sup className="ord">th</sup>)</span></p>
      </div>
      <p className="inv-head__panch" data-reveal>Vrischika Lagnam · Aswini Nakshatram<br />Margasira Masam · Parabhava Nama Samvatsaram</p>
      <p className="inv-head__venue" data-reveal>
        <svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 31 C12 31 2 18.5 2 11 A10 10 0 0 1 22 11 C22 18.5 12 31 12 31Z" fill="#C69B4B" /><circle cx="12" cy="11" r="4.2" fill="#fff" /></svg>
        {CONFIG.venue.name}
      </p>
      <Countdown />
    </header>
  );
}
