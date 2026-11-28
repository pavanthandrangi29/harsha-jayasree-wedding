import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { CONFIG, DAY_EVENTS, WEEK_EVENTS, type WeddingEvent } from '../config';
import { HEART_D, MAP_W, pct } from '../lib/road';
import Journey, { type CarState } from './Journey';
import Walker from './Walker';

/**
 * One continuous road for the whole celebration:
 *   Haldi Function → Sangeeth → ── The Wedding Day ── → Thandrangi's Nilayam (groom walks out and boards)
 *   → Karri's Nilayam (bride joins) → Uregimpu → Minakshi Conventions → parked by the arch.
 */
const H = 2640;
const ROAD =
  'M180 30 C180 115 85 115 85 200 C85 343 275 317 275 460 C275 650 85 770 85 960 C85 1170 275 1170 275 1380 ' +
  'C275 1590 85 1590 85 1800 C85 2010 275 2010 275 2220 C275 2410 90 2450 100 2550 C105 2580 120 2595 150 2600';
const STOPS = [
  { x: 85, y: 200 }, { x: 275, y: 460 },                     // Haldi Function, Sangeeth
  { x: 85, y: 960, dwell: 130 }, { x: 275, y: 1380, dwell: 130 }, // Thandrangi's Nilayam, Karri's Nilayam
  { x: 85, y: 1800, dwell: 70 }, { x: 275, y: 2220 },         // Uregimpu, Minakshi Conventions
];
const BANNER_Y = 646;

/** Walk windows in map units (scroll position): the car waits at the stop meanwhile. */
const GROOM = { from: 258, to: 120, ground: 960, w: 46, start: 850, end: 1060 };
const BRIDE = { from: 128, to: 288, ground: 1380, w: 36, start: 1270, end: 1480 };

type Scenery = [string, number, number, number, number]; // [art, centre x, ground y, width, height]
const SCENERY: Scenery[] = [
  ['palm', 325, 78, 46, 62], ['bush', 38, 310, 40, 20], ['palm', 322, 345, 50, 66], ['mtree', 40, 612, 62, 70], ['bush', 330, 600, 36, 18],
  ['bush', 40, 800, 36, 18], ['mtree', 325, 1180, 56, 64], ['banana', 35, 1600, 40, 64], ['bush', 40, 1990, 36, 18], ['palm', 325, 2060, 50, 66],
  ['bush', 180, 170, 30, 15],
];

const place = (x: number, y: number, w: number): CSSProperties => ({ left: pct(x, MAP_W), top: pct(y, H), width: pct(w, MAP_W) });
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const toDirections = () => document.getElementById('directions')?.scrollIntoView({ behavior: 'smooth', block: 'center' });

function CardText({ e, pelli = false, directions = false }: { e: WeddingEvent; pelli?: boolean; directions?: boolean }) {
  return (
    <>
      {!pelli && e.tag && <span className="stop__tag">{e.tag}</span>}
      <h3>{e.title}</h3>
      {pelli && e.tag && <span className="stop__tag">{e.tag}</span>}
      {e.te && <p className="te">{e.te}</p>}
      {e.place && <p className="stop__place">{e.place}</p>}
      <p className="stop__when date">{e.when.map((w, k) => <span key={k}>{w}</span>)}</p>
      {directions && <button className="stop__dir" onClick={toDirections}>Directions at the bottom ↓</button>}
    </>
  );
}

function Stop({ i, x, y, top, wide, children }: { i: number; x: number; y: number; top?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <div data-stop={i} data-reveal className={`stop ${top ? 'stop--top' : ''} ${wide ? 'stop--wide' : ''}`} style={{ left: pct(x, MAP_W), top: pct(y, H) }}>
      {children}
    </div>
  );
}

export default function WeddingRoute() {
  const groomRef = useRef<HTMLDivElement>(null);
  const brideRef = useRef<HTMLDivElement>(null);
  const troupeRef = useRef<HTMLDivElement>(null);

  const carState = useCallback((v: number): CarState =>
    v < BANNER_Y + 40 ? 'couple' : v < GROOM.end ? 'empty' : v < BRIDE.end ? 'groom' : 'couple', []);

  const onFrame = useCallback((v: number, sc: number) => {
    for (const [el, w] of [[groomRef.current, GROOM], [brideRef.current, BRIDE]] as const) {
      if (!el) continue;
      const t = clamp01((v - w.start) / (w.end - w.start));
      const walking = t > 0 && t < 0.9;
      const dx = (w.to - w.from) * Math.min(1, t / 0.9) * sc;
      const stride = walking ? Math.sin(t * Math.PI * 9) : 0;
      const bob = walking ? -Math.abs(stride) * 1.6 * sc : 0;
      const fade = t < 0.9 ? 1 : Math.max(0, 1 - (t - 0.9) / 0.1);     // steps into the car
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${bob.toFixed(1)}px, 0)`;
      el.style.opacity = t >= 1 ? '0' : fade.toFixed(2);
      el.style.setProperty('--a', `${(stride * 22).toFixed(1)}deg`);
      el.style.setProperty('--f', stride.toFixed(2));
      el.classList.toggle('is-left', w.to < w.from);
    }
  }, []);

  // the procession only animates while it is on screen
  useEffect(() => {
    const el = troupeRef.current!;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-playing', e.isIntersecting), { rootMargin: '80px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [haldi, sangeeth] = WEEK_EVENTS;
  const [home, karri, uregimpu, pelli] = DAY_EVENTS;
  return (
    <section className="journey" aria-labelledby="journey-title">
      <div className="journey__head" data-reveal>
        <h2 id="journey-title">The Wedding Journey</h2>
        <p className="te">పెళ్లి ప్రయాణం</p>
        <p className="hint">Scroll slowly and ride along with the couple</p>
        <p className="journey__note">
          <svg viewBox="0 0 24 32" aria-hidden="true"><use href="#pin" width="24" height="32" /></svg>
          Directions to <b>Akshaya Function Hall</b> and <b>Minakshi Conventions</b> are at the bottom of the page
        </p>
      </div>

      <Journey height={H} road={ROAD} stops={STOPS} carState={carState} onFrame={onFrame} heartAt={5}>
        {SCENERY.map(([name, x, y, w, h], i) => (
          <img key={i} className="journey__scenery" src={CONFIG.art(name)} alt="" decoding="async" style={place(x - w / 2, y - h, w)} />
        ))}

        {/* 16 Dec */}
        <Stop i={0} x={258} y={176}><img className="stop__art" src={CONFIG.art('stop-haldi')} alt="" decoding="async" /><CardText e={haldi} directions /></Stop>
        <Stop i={1} x={102} y={432}><img className="stop__art" src={CONFIG.art('stop-3')} alt="" decoding="async" /><CardText e={sangeeth} directions /></Stop>

        {/* ── the wedding day ribbon across the road ── */}
        <div className="day-ribbon" data-reveal style={{ top: pct(BANNER_Y, H) }}>
          <p className="day-ribbon__kicker">The Wedding Day</p>
          <p className="day-ribbon__date date">Saturday · 19 December 2026</p>
          <p className="te">పెళ్లి రోజు</p>
        </div>

        {/* Thandrangi's Nilayam — the groom walks out and boards the empty car */}
        <img className="journey__home" src={CONFIG.homeThandrangi} alt="Thandrangi's Nilayam" decoding="async" style={place(188, 768, 140)} />
        <Walker ref={groomRef} who="groom" src={CONFIG.groomBust} style={{ ...place(GROOM.from - GROOM.w / 2, 0, GROOM.w), top: 'auto', bottom: pct(H - GROOM.ground, H) }} />
        <Stop i={2} x={258} y={972} top><CardText e={home} /></Stop>

        {/* Karri's Nilayam — the bride joins him */}
        <img className="journey__home" src={CONFIG.art('karri-house')} alt="Karri's Nilayam" decoding="async" style={place(18, 1208, 166)} />
        <Walker ref={brideRef} who="bride" src={CONFIG.brideBust} style={{ ...place(BRIDE.from - BRIDE.w / 2, 0, BRIDE.w), top: 'auto', bottom: pct(H - BRIDE.ground, H) }} />
        <Stop i={3} x={102} y={1392} top><CardText e={karri} /></Stop>

        {/* Uregimpu — the procession */}
        <div ref={troupeRef} className="procession">
          <img className="procession__carriage" src={CONFIG.art('procession-carriage')} alt="Decorated horse carriage" decoding="async" style={place(198, 1636, 152)} />
          <img className="procession__troupe" src={CONFIG.art('procession-troupe')} alt="Dancers and dhol players" decoding="async" style={place(184, 1766, 172)} />
        </div>
        <Stop i={4} x={270} y={1884} top><CardText e={uregimpu} /></Stop>

        {/* Minakshi Conventions — the Shubh Muhurtham, inside the heart */}
        <img className="journey__finale-scene" src={CONFIG.art('finale-scene')} alt="" decoding="async" style={{ top: pct(2390, H) }} />
        <svg className="journey__heart" data-reveal viewBox="-115 -118 230 278" aria-hidden="true"
          style={{ left: pct(108 - 115, MAP_W), top: pct(2228 - 118, H), width: pct(230, MAP_W) }}>
          <path d={HEART_D} transform="translate(3 3) rotate(2)" pathLength={1} fill="none" stroke="#b23a48" strokeWidth="1.6" strokeLinecap="round" opacity=".45" />
          <path d={HEART_D} pathLength={1} fill="none" stroke="#b23a48" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <Stop i={5} x={108} y={2088} top wide>
          <img className="stop__photo" src={CONFIG.venuePhoto} alt="Minakshi Conventions" decoding="async" />
          <CardText e={pelli} pelli />
        </Stop>
      </Journey>
    </section>
  );
}
