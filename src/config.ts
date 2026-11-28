/** Everything guests see that you might want to edit lives here. */
const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;

export const CONFIG = {
  families: 'Thandrangi & Karri',
  /** Short link shared on WhatsApp (redirects to the live invitation). */
  shareUrl: 'https://tinyurl.com/harsha-jayasree-wedding',
  /** Footer credit. */
  credit: { name: 'GOAP Digital', url: 'https://goapdigital.netlify.app/', phone: '+919705577004' },
  groom: 'Harsha',
  bride: 'Jayasree',
  fullNames: 'Chi. Harsha  ❀  Chi. La. Sou. Jayasree',
  /**
   * Muhurtham as printed: Saturday 19 Dec 2026, రాత్రి 4:28 (Saturday night).
   * In clock time that is the early hours of Sunday 20 Dec — used for the countdown & calendar.
   */
  muhurthamISO: '2026-12-20T04:28:00+05:30',
  venue: {
    name: 'Minakshi Conventions',
    city: 'Vepagunta, Visakhapatnam',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Minakshi+Conventions+Vepagunta+Visakhapatnam',
  },
  /** Haldi Function & Sangeeth venue. Replace mapsUrl with the exact Google Maps pin link if you have it. */
  hall: {
    name: 'Akshaya Convention',
    city: 'Virat Nagar, Visakhapatnam',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Akshaya+Convention+Virat+Nagar+Visakhapatnam',
  },
  /** Background song, looped seamlessly. Empty = soft generated veena + tanpura. */
  audioUrl: asset('music/padi-padi-leche.mp3'),
  /** Cover photo (shown in black & white). */
  hero: { src: asset('assets/hero.jpg'), pos: '50% 26%' },
  /** 5-second montage (in colour). */
  montage: [
    { src: asset('assets/m1.jpg'), pos: '50% 45%', caption: 'Two Souls · One Forever', motion: 'kb-zoom-in' },
    { src: asset('assets/m2.jpg'), pos: '50% 50%', caption: 'Written in the Stars', motion: 'kb-zoom-out' },
    { src: asset('assets/m3.jpg'), pos: '40% 45%', caption: 'A Promise of Eternity', motion: 'kb-pan-left' },
    { src: asset('assets/m4.jpg'), pos: '45% 30%', caption: 'December 19, 2026', motion: 'kb-pan-right' },
    { src: asset('assets/m5.jpg'), pos: '50% 30%', caption: 'Welcome to Our Wedding', motion: 'kb-zoom-center' },
  ],
  montageMs: 5000,
  /** Car sprites face right and share one frame. aspect = height / width; base = where the wheels touch. */
  car: {
    couple: asset('assets/car.webp'),
    groom: asset('assets/car-groom.webp'),
    empty: asset('assets/car-empty.webp'),
    aspect: 430 / 556,
    base: 0.912,
  },
  groomWalk: { body: asset('assets/groom-walk-body.webp'), legL: asset('assets/groom-walk-leg-l.webp'), legR: asset('assets/groom-walk-leg-r.webp') },
  brideWalk: asset('assets/bride-walk.webp'),
  homeThandrangi: asset('assets/home-thandrangi.webp'),
  venuePhoto: asset('assets/venue-minakshi.webp'),
  art: (name: string) => asset(`art/${name}.webp`),
};

export interface WeddingEvent {
  title: string;
  tag?: string;
  te: string;
  when: string[];
  place?: string;
  start: string;
  hours: number;
}

const AKSHAYA = 'Akshaya Convention, Virat Nagar';

/** 16 Dec — before the wedding day. */
export const WEEK_EVENTS: WeddingEvent[] = [
  { title: 'Haldi Function', te: '', when: ['Wed, 16 Dec 2026 · 2:00 PM'], place: AKSHAYA, start: '2026-12-16T14:00:00+05:30', hours: 3 },
  { title: 'Sangeeth', te: 'సంగీత్', when: ['Wed, 16 Dec 2026 · 5:00 PM onwards'], place: AKSHAYA, start: '2026-12-16T17:00:00+05:30', hours: 4 },
];

/** The wedding day (19 Dec). */
export const DAY_EVENTS: WeddingEvent[] = [
  { title: "Thandrangi's Nilayam", tag: 'Bayaluderuta · The groom sets out', te: 'బయలుదేరుట', when: ['Sat, 19 Dec 2026 · 9:15 AM'], start: '2026-12-19T09:15:00+05:30', hours: 1 },
  { title: "Karri's Nilayam", tag: 'The groom arrives for the bride', te: 'కర్రి వారి నిలయం', when: ['Sat, 19 Dec 2026 · Morning'], start: '2026-12-19T09:40:00+05:30', hours: 1 },
  { title: 'Uregimpu', tag: 'The Procession', te: 'ఊరేగింపు', when: ['Sat, 19 Dec 2026 · from 10:00 AM'], place: 'Opp. Alwardas College, Venkatapuram', start: '2026-12-19T10:00:00+05:30', hours: 3 },
  { title: 'Reception & Wedding Venue', te: 'రిసెప్షన్ · వివాహ వేదిక', when: ['Sat, 19 Dec 2026', '7:00 PM onwards'], place: 'Minakshi Conventions', start: '2026-12-19T19:00:00+05:30', hours: 4 },
];

/** The Shubh Muhurtham itself (shown on the cover, scroll and header; also in the calendar file). */
export const MUHURTHAM_EVENT: WeddingEvent = { title: 'Pelli', tag: 'Shubh Muhurtham', te: 'పెళ్లి · శుభ ముహూర్తం', when: ['Sat, 19 Dec 2026 · 4:28 AM (early morning of 20th)'], place: 'Minakshi Conventions', start: '2026-12-20T04:28:00+05:30', hours: 2 };

/** Everything in the calendar file. */
export const EVENTS: WeddingEvent[] = [...WEEK_EVENTS, ...DAY_EVENTS, MUHURTHAM_EVENT];
