/** Everything guests see that you might want to edit lives here. */
const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;

export const CONFIG = {
  families: 'Thandrangi & Karri',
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
  /** Instrumental mp3 (e.g. asset('music/track.mp3')). Empty = soft generated veena + tanpura. */
  audioUrl: '',
  hero: { src: asset('assets/hero.jpg'), pos: '50% 28%' },
  montage: [
    { src: asset('assets/m1.jpg'), pos: '50% 45%', caption: 'Two Souls · One Forever', motion: 'kb-zoom-in' },
    { src: asset('assets/m2.jpg'), pos: '50% 50%', caption: 'Written in the Stars', motion: 'kb-zoom-out' },
    { src: asset('assets/m3.jpg'), pos: '40% 45%', caption: 'A Promise of Eternity', motion: 'kb-pan-left' },
    { src: asset('assets/m4.jpg'), pos: '45% 30%', caption: 'December 19, 2026', motion: 'kb-pan-right' },
    { src: asset('assets/m5.jpg'), pos: '50% 30%', caption: 'Welcome to Our Wedding', motion: 'kb-zoom-center' },
  ],
  montageMs: 5000,
  /** Car sprite faces right. aspect = height / width; base = where the wheels touch (fraction of height). */
  car: { src: asset('assets/car.webp'), aspect: 430 / 556, base: 0.912 },
  art: (name: string) => asset(`art/${name}.webp`),
};

export interface WeddingEvent {
  title: string;
  tag?: string;
  te: string;
  when: string[];
  start: string;
  hours: number;
}

export const EVENTS: WeddingEvent[] = [
  { title: 'Pellirata', te: 'పెండ్లిరాట', when: ['Thu, 17 Dec 2026 · 9:05 AM'], start: '2026-12-17T09:05:00+05:30', hours: 1 },
  { title: 'Pellikoduku & Pellikuthuru', te: 'పెండ్లికుమారుడు · పెండ్లికుమార్తె', when: ['Thu, 17 Dec 2026 · 9:45 AM'], start: '2026-12-17T09:45:00+05:30', hours: 2 },
  { title: 'Pradhanam', te: 'ప్రధానం', when: ['Fri, 18 Dec 2026 · 6:45 PM'], start: '2026-12-18T18:45:00+05:30', hours: 3 },
  { title: 'Bayaluderuta', tag: 'The Procession', te: 'బయలుదేరుట', when: ['Sat, 19 Dec 2026 · 9:15 AM'], start: '2026-12-19T09:15:00+05:30', hours: 2 },
  { title: 'Pelli', tag: 'Shubh Muhurtham', te: 'పెళ్లి · శుభ ముహూర్తం', when: ['Sat, 19 Dec 2026', '4:28 AM (Night)'], start: '2026-12-20T04:28:00+05:30', hours: 2 },
];
