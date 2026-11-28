import { useState } from 'react';
import { CONFIG } from '../config';
import { downloadIcs, googleCalendarUrl } from '../lib/calendar';
import { Corners } from './Ornaments';

const PIN = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;

export default function Finale({ toast }: { toast: (msg: string) => void }) {
  const [sheet, setSheet] = useState(false);
  return (
    <footer className="finale">
      <h2 data-reveal>See you there!</h2>
      <p className="finale__venue" data-reveal><b>{CONFIG.venue.name}</b><br />{CONFIG.venue.city}</p>
      <div id="directions" className="directions" data-reveal>
        <p className="directions__title">Directions</p>
        <a className="btn btn--primary directions__main" href={CONFIG.venue.mapsUrl} target="_blank" rel="noopener noreferrer">
          {PIN}<span>{CONFIG.venue.name}<small>Reception &amp; Wedding Venue · 19<sup className="ord">th</sup> Dec</small></span>
        </a>
        <a className="btn btn--light directions__minor" href={CONFIG.hall.mapsUrl} target="_blank" rel="noopener noreferrer">
          {PIN}<span>{CONFIG.hall.name}<small>Virat Nagar · Haldi &amp; Sangeeth · 16<sup className="ord">th</sup> Dec</small></span>
        </a>
      </div>
      <button className="btn btn--light" data-reveal onClick={() => setSheet(true)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" /></svg>
        Add to Calendar
      </button>
      <p className="finale__blessing" data-reveal>Your presence and blessings will make our celebration complete.<b>{CONFIG.families} Families</b></p>
      <div className="credit" data-reveal>
        <div className="credit__rule"><i /><b /><i /></div>
        <p className="credit__by">Designed with <span className="credit__heart">♥</span> by{' '}
          <a href={CONFIG.credit.url} target="_blank" rel="noopener noreferrer">{CONFIG.credit.name}</a></p>
        <p className="credit__contact">Want a website like this?{' '}
          <a href={CONFIG.credit.url} target="_blank" rel="noopener noreferrer">Contact Pavan →</a></p>
      </div>
      <Corners which={['bl', 'br']} />

      <div className={`sheet-bg ${sheet ? 'is-open' : ''}`} onClick={() => setSheet(false)} />
      <div className={`sheet ${sheet ? 'is-open' : ''}`} role="dialog" aria-label="Add to calendar" aria-hidden={!sheet}>
        <h4>Add to Calendar</h4>
        <a className="btn btn--primary" href={googleCalendarUrl()} target="_blank" rel="noopener noreferrer">Google Calendar · Shubh Muhurtham</a>
        <button className="btn btn--light" onClick={() => { downloadIcs(); setSheet(false); toast('Calendar file downloaded 📅'); }}>
          Apple / Outlook · all 7 events (.ics)
        </button>
        <button className="sheet__close" onClick={() => setSheet(false)}>Close</button>
      </div>
    </footer>
  );
}
