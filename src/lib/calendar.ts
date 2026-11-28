import { CONFIG, EVENTS } from '../config';

const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

export function googleCalendarUrl() {
  const start = new Date(CONFIG.muhurthamISO), end = new Date(start.getTime() + 2 * 36e5);
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${CONFIG.groom} & ${CONFIG.bride} · Pelli (Shubh Muhurtham)`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: 'Shubh Muhurtham: Saturday, 19th December 2026 · 4:28 AM (early morning of 20th) — Vrischika Lagnam, Aswini Nakshatram. With love, the Thandrangi & Karri families.',
    location: `${CONFIG.venue.name}, ${CONFIG.venue.city}`,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export function downloadIcs() {
  const now = fmt(new Date());
  const location = `${CONFIG.venue.name}, ${CONFIG.venue.city}`;
  const events = EVENTS.map((e, i) => {
    const s = new Date(e.start), en = new Date(s.getTime() + e.hours * 36e5);
    return [
      'BEGIN:VEVENT', `UID:harsha-jayasree-${i}@wedding`, `DTSTAMP:${now}`, `DTSTART:${fmt(s)}`, `DTEND:${fmt(en)}`,
      `SUMMARY:${e.title}${e.tag ? ` (${e.tag})` : ''} · ${CONFIG.groom} & ${CONFIG.bride}`,
      `LOCATION:${location.replace(/,/g, '\\,')}`, `DESCRIPTION:${e.when.join(' · ')} — ${CONFIG.families} families`, 'END:VEVENT',
    ].join('\r\n');
  });
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Harsha Jayasree Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', ...events, 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'Harsha-Jayasree-Wedding.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
