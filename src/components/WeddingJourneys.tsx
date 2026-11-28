import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { CONFIG, DAY_EVENTS, WEEK_EVENTS, type WeddingEvent } from '../config';
import { HEART_D, MAP_W, pct } from '../lib/road';
import Journey, { type CarState } from './Journey';

/* ------------------------------------------------------------------ shared bits */

type Scenery = [string, number, number, number, number]; // [art, centre x, ground y, width, height]

function SceneryArt({ items, H }: { items: Scenery[]; H: number }) {
  return <>{items.map(([name, x, y, w, h], i) => (
    <img key={i} className="journey__scenery" src={CONFIG.art(name)} alt="" decoding="async"
      style={{ left: pct(x - w / 2, MAP_W), top: pct(y - h, H), width: pct(w, MAP_W) }} />
  ))}</>;
}

/** Absolutely placed image in map units (x/y = top-left). */
const place = (x: number, y: number, w: number, H: number): CSSProperties => ({ left: pct(x, MAP_W), top: pct(y, H), width: pct(w, MAP_W) });

function CardText({ e, pelli = false }: { e: WeddingEvent; pelli?: boolean }) {
  return (
    <>
      {!pelli && e.tag && <span className="stop__tag">{e.tag}</span>}
      <h3>{e.title}</h3>
      {pelli && e.tag && <span className="stop__tag">{e.tag}</span>}
      <p className="te">{e.te}</p>
      {e.place && <p className="stop__place">{e.place}</p>}
      <p className="stop__when date">{e.when.map((w, k) => <span key={k}>{w}</span>)}</p>
    </>
  );
}

function Stop({ i, x, y, H, wide, top, children }: { i: number; x: number; y: number; H: number; wide?: boolean; top?: boolean; children: ReactNode }) {
  return (
    <div data-stop={i} data-reveal className={`stop ${wide ? 'stop--wide' : ''} ${top ? 'stop--top' : ''}`} style={{ left: pct(x, MAP_W), top: pct(y, H) }}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ 1 · wedding week (16–18 Dec) */

const WEEK_H = 1440;
const WEEK_ROAD = 'M180 30 C180 115 85 115 85 200 C85 343 275 317 275 460 C275 603 85 577 85 720 C85 863 275 837 275 980 C275 1140 85 1110 85 1270 C85 1350 180 1340 180 1415';
const WEEK_STOPS = [{ x: 85, y: 200 }, { x: 275, y: 460 }, { x: 85, y: 720 }, { x: 275, y: 980 }, { x: 85, y: 1270 }];
const WEEK_CARDS: [number, number][] = [[258, 176], [102, 432], [258, 696], [102, 956], [258, 1246]];
const WEEK_ART = ['stop-haldi', 'stop-3', 'stop-0', 'stop-1', 'stop-2'];
const WEEK_SCENERY: Scenery[] = [
  ['palm', 325, 78, 46, 62], ['bush', 38, 310, 40, 20], ['palm', 322, 345, 50, 66], ['mtree', 40, 612, 62, 70], ['bush', 330, 600, 36, 18],
  ['palm', 325, 868, 50, 66], ['banana', 34, 1128, 40, 64], ['mtree', 322, 1100, 56, 64], ['bush', 180, 170, 30, 15],
];

export function WeddingWeek() {
  return (
    <section className="journey" aria-labelledby="journey-title">
      <div className="journey__head" data-reveal>
        <h2 id="journey-title">The Wedding Journey</h2>
        <p className="te">పెళ్లి ప్రయాణం</p>
        <p className="hint">Scroll slowly and ride along with the couple</p>
      </div>
      <Journey height={WEEK_H} road={WEEK_ROAD} stops={WEEK_STOPS}>
        <SceneryArt items={WEEK_SCENERY} H={WEEK_H} />
        {WEEK_EVENTS.map((e, i) => (
          <Stop key={i} i={i} x={WEEK_CARDS[i][0]} y={WEEK_CARDS[i][1]} H={WEEK_H}>
            <img className="stop__art" src={CONFIG.art(WEEK_ART[i])} alt="" decoding="async" />
            <CardText e={e} />
          </Stop>
        ))}
      </Journey>
    </section>
  );
}

/* ------------------------------------------------------------------ 2 · the wedding day (19 Dec) */

const DAY_H = 1980;
const DAY_ROAD = 'M275 300 C275 510 85 510 85 720 C85 930 275 930 275 1140 C275 1350 85 1350 85 1560 C85 1750 100 1900 140 1940';
const DAY_STOPS = [{ x: 275, y: 300, dwell: 60 }, { x: 85, y: 720, dwell: 110 }, { x: 275, y: 1140, dwell: 70 }, { x: 85, y: 1560 }];
const DAY_SCENERY: Scenery[] = [
  ['palm', 40, 480, 46, 62], ['bush', 330, 420, 36, 18], ['bush', 40, 880, 36, 18], ['mtree', 325, 980, 56, 64],
  ['banana', 35, 1400, 40, 64], ['palm', 325, 1420, 50, 66],
];

/** Walks: [from x, to x, ground y, width, height] in map units; scroll window [start, end] in map units. */
const GROOM = { from: 102, to: 240, ground: 294, w: 46, h: 48, start: 170, end: 330 };
const BRIDE = { from: 258, to: 108, ground: 712, w: 36, h: 37, start: 630, end: 800 };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function WeddingDay() {
  const groomRef = useRef<HTMLImageElement>(null);
  const brideRef = useRef<HTMLImageElement>(null);
  const danceRef = useRef<HTMLDivElement>(null);

  const carState = useCallback((v: number): CarState => (v < GROOM.end ? 'empty' : v < BRIDE.end ? 'groom' : 'couple'), []);
  const onFrame = useCallback((v: number, sc: number) => {
    for (const [el, w] of [[groomRef.current, GROOM], [brideRef.current, BRIDE]] as const) {
      if (!el) continue;
      const t = clamp01((v - w.start) / (w.end - w.start));
      const dx = (w.to - w.from) * Math.min(1, t / 0.9) * sc;          // walks, then steps into the car
      const bob = -Math.abs(Math.sin(t * Math.PI * 7)) * 2.4 * sc * (t > 0 && t < 0.9 ? 1 : 0);
      const fade = t < 0.88 ? 1 : Math.max(0, 1 - (t - 0.88) / 0.12);
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${bob.toFixed(1)}px, 0) scale(${(0.92 + 0.08 * fade).toFixed(3)})`;
      el.style.opacity = t >= 1 ? '0' : fade.toFixed(2);
    }
  }, []);

  // dancers and horse cart only animate while they're on screen
  useEffect(() => {
    const el = danceRef.current!;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-playing', e.isIntersecting), { rootMargin: '80px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const [home, karri, uregimpu, pelli] = DAY_EVENTS;
  return (
    <section className="journey journey--day" aria-labelledby="day-title">
      <div className="day-divider" data-reveal>
        <span className="day-divider__line" />
        <p className="day-divider__kicker">The Wedding Day</p>
        <h2 id="day-title" className="date">Saturday · 19 December 2026</h2>
        <p className="te">పెళ్లి రోజు</p>
        <span className="day-divider__line" />
      </div>

      <Journey height={DAY_H} road={DAY_ROAD} stops={DAY_STOPS} carState={carState} onFrame={onFrame} heartAt={3}>
        <SceneryArt items={DAY_SCENERY} H={DAY_H} />

        {/* Thandrangi's Nilayam — the groom walks out and boards the empty car */}
        <img className="journey__home" src={CONFIG.homeThandrangi} alt="Thandrangi's Nilayam" decoding="async" style={place(32, 108, 140, DAY_H)} />
        <img ref={groomRef} className="walker" src={CONFIG.groomBust} alt="" decoding="async"
          style={place(GROOM.from - GROOM.w / 2, GROOM.ground - GROOM.h, GROOM.w, DAY_H)} />
        <img className="journey__hedge" src={CONFIG.art('hedge')} alt="" decoding="async" style={place(30, 272, 222, DAY_H)} />
        <Stop i={0} x={102} y={312} H={DAY_H} top><CardText e={home} /></Stop>

        {/* Karri's Nilayam — the bride joins him */}
        <img className="journey__home" src={CONFIG.art('karri-house')} alt="Karri's Nilayam" decoding="async" style={place(176, 540, 164, DAY_H)} />
        <img ref={brideRef} className="walker walker--bride" src={CONFIG.brideBust} alt="" decoding="async"
          style={place(BRIDE.from - BRIDE.w / 2, BRIDE.ground - BRIDE.h, BRIDE.w, DAY_H)} />
        <img className="journey__hedge" src={CONFIG.art('hedge')} alt="" decoding="async" style={place(92, 688, 238, DAY_H)} />
        <Stop i={1} x={258} y={730} H={DAY_H} top><CardText e={karri} /></Stop>

        {/* Uregimpu — the procession with dancers and a horse cart */}
        <div ref={danceRef} className="dance-troupe">
          <img className="horse-cart" src={CONFIG.art('horse-cart')} alt="" decoding="async" style={place(14, 1004, 176, DAY_H)} />
          {[[16, 1110, 1], [58, 1114, 2], [100, 1110, 3], [306, 1160, 2], [338, 1164, 1]].map(([x, y, k], i) => (
            <img key={i} className={`dancer dancer--${i % 3}`} src={CONFIG.art(`dancer-${k}`)} alt="" decoding="async" style={place(x, y, 30, DAY_H)} />
          ))}
        </div>
        <Stop i={2} x={102} y={1172} H={DAY_H} top><CardText e={uregimpu} /></Stop>

        {/* Minakshi Conventions — the Shubh Muhurtham, inside the heart */}
        <img className="journey__finale-scene" src={CONFIG.art('finale-scene')} alt="" decoding="async" style={{ top: pct(1730, DAY_H) }} />
        <svg className="journey__heart" data-reveal viewBox="-115 -118 230 278" aria-hidden="true"
          style={{ left: pct(252 - 115, MAP_W), top: pct(1574 - 118, DAY_H), width: pct(230, MAP_W) }}>
          <path d={HEART_D} transform="translate(3 3) rotate(2)" pathLength={1} fill="none" stroke="#b23a48" strokeWidth="1.6" strokeLinecap="round" opacity=".45" />
          <path d={HEART_D} pathLength={1} fill="none" stroke="#b23a48" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <Stop i={3} x={252} y={1436} H={DAY_H} top wide>
          <img className="stop__photo" src={CONFIG.venuePhoto} alt="Minakshi Conventions" decoding="async" />
          <CardText e={pelli} pelli />
        </Stop>
      </Journey>
    </section>
  );
}
