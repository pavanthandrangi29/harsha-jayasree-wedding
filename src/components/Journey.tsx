import { useEffect, useRef } from 'react';
import { CONFIG, EVENTS } from '../config';
import { HEART_D, MAP_H, MAP_W, ROAD_D, SCENERY, STOPS, pct, sampleRoad } from '../lib/road';

/**
 * "The Wedding Journey": a static road (plain vector, never repainted), pre-rendered
 * watercolor art as images, and the couple's car — the only thing that moves.
 * The car is driven by window scroll; it reads no layout while animating and
 * sleeps whenever it has arrived.
 */
export default function Journey() {
  const mapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const rotRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);
  const stopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pinRefs = useRef<(SVGUseElement | null)[]>([]);
  const heartRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const map = mapRef.current!, car = carRef.current!, rotEl = rotRef.current!, flip = flipRef.current!;
    const road = sampleRoad(pathRef.current!);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mapTop = 0, sc = 1, vh = 0, cw = 0, ch = 0, docH = 0;
    let disp = 0, rot = 0, facing = 1, active = -1, visited = -1, running = false, raf = 0, placed = false;

    const measure = () => {
      const r = map.getBoundingClientRect();
      mapTop = r.top + window.scrollY; sc = r.width / MAP_W; vh = window.innerHeight;
      cw = car.offsetWidth; ch = cw * CONFIG.car.aspect; docH = document.documentElement.scrollHeight;
      wake();
    };
    const wake = () => { if (!running) { running = true; raf = requestAnimationFrame(tick); } };

    function tick() {
      const top = window.scrollY;
      let raw = road.lenForY((top + vh * 0.6 - mapTop) / sc);
      if (top + vh >= docH - 4) raw = road.L;
      const target = road.dwell(raw), prev = disp;
      disp += (target - disp) * (reduce || !placed ? 1 : 0.12);
      if (Math.abs(target - disp) < 0.05) disp = target;
      const d = disp - prev;
      const [x, y] = road.at(disp), [xa, ya] = road.at(disp - 1.5), [xb, yb] = road.at(disp + 1.5);
      let tx = xb - xa, ty = yb - ya;
      if (d < 0) { tx = -tx; ty = -ty; }
      if (Math.abs(d) > 0.03 && Math.abs(tx) > 0.15) {
        const f = tx > 0 ? 1 : -1;
        if (f !== facing) { facing = f; flip.classList.toggle('is-left', f < 0); }
      }
      // lean into the road while driving (max 24°), level when parked at a milestone
      const ang = (facing > 0 ? Math.atan2(ty, tx) : Math.atan2(-ty, -tx)) * 57.2958;
      const tilt = Math.max(-24, Math.min(24, ang)) * Math.min(1, Math.abs(d) / 0.5);
      const prevRot = rot;
      rot += (tilt - rot) * 0.12; if (Math.abs(tilt - rot) < 0.05) rot = tilt;
      rotEl.style.transform = `rotate(${rot.toFixed(2)}deg)`;
      car.style.transform = `translate3d(${(x * sc - cw / 2).toFixed(1)}px, ${(y * sc - ch * CONFIG.car.base).toFixed(1)}px, 0)`;
      if (!placed) { placed = true; car.classList.add('is-placed'); }
      car.classList.toggle('is-moving', Math.abs(d) > 0.08);

      let a = -1;
      road.stopLens.forEach((s, i) => { if (Math.abs(disp - s) < 2) a = i; if (disp >= s - 2) visited = Math.max(visited, i); });
      if (a !== active) {
        active = a;
        stopRefs.current.forEach((el, i) => el?.classList.toggle('is-active', i === a));
        pinRefs.current.forEach((p, i) => p?.classList.toggle('is-visited', i <= visited));
        if (a === STOPS.length - 1) heartRef.current?.classList.add('is-visible');
      }
      if (disp === target && Math.abs(rot - prevRot) < 0.01 && Math.abs(d) < 0.001) {
        running = false; car.classList.remove('is-moving'); return;
      }
      raf = requestAnimationFrame(tick);
    }

    const onScroll = () => wake();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', measure);
    // the page above can change height (the scroll unrolls, fonts load) — re-measure then
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    document.fonts?.ready.then(measure);
    measure();
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', measure); ro.disconnect(); };
  }, []);

  return (
    <section className="journey" aria-labelledby="journey-title">
      <div className="journey__head" data-reveal>
        <h2 id="journey-title">The Wedding Journey</h2>
        <p className="te">పెళ్లి ప్రయాణం</p>
        <p className="hint">Scroll slowly and ride along with the couple</p>
      </div>

      <div ref={mapRef} className="journey__map" style={{ aspectRatio: `${MAP_W} / ${MAP_H}` }}>
        {SCENERY.map(([name, x, y, w, h], i) => (
          <img key={i} className="journey__scenery" src={CONFIG.art(name)} alt="" decoding="async"
            style={{ left: pct(x - w / 2, MAP_W), top: pct(y - h, MAP_H), width: pct(w, MAP_W) }} />
        ))}

        <svg className="journey__road" viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="gRoadFill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="360" y2="0">
              <stop offset="0" stopColor="#f1deb0" /><stop offset=".5" stopColor="#f7ebc9" /><stop offset="1" stopColor="#eed8a6" />
            </linearGradient>
            <symbol id="pin" viewBox="0 0 24 32">
              <path d="M12 31 C12 31 2 18.5 2 11 A10 10 0 0 1 22 11 C22 18.5 12 31 12 31Z" fill="currentColor" stroke="#8a6a2e" strokeWidth="1.2" />
              <circle cx="12" cy="11" r="4.2" fill="#fff" />
            </symbol>
          </defs>
          <path d={ROAD_D} fill="none" stroke="#d6b574" strokeWidth="31" strokeLinecap="round" opacity=".55" />
          <path ref={pathRef} d={ROAD_D} fill="none" stroke="url(#gRoadFill)" strokeWidth="27" strokeLinecap="round" />
          <path d={ROAD_D} fill="none" stroke="#fffaf0" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 9" />
          {STOPS.map((s, i) => (
            <use key={i} ref={(el) => { pinRefs.current[i] = el; }} href="#pin" x={s.x - 8} y={s.y - 24} width="16" height="21"
              className={`journey__pin ${'pelli' in s ? 'journey__pin--pelli' : ''}`} />
          ))}
        </svg>

        <img className="journey__finale-scene" src={CONFIG.art('finale-scene')} alt="" decoding="async"
          style={{ top: pct(1440, MAP_H) }} />

        <svg ref={heartRef} data-reveal className="journey__heart" viewBox="-115 -118 230 278" aria-hidden="true"
          style={{ left: pct(252 - 115, MAP_W), top: pct(1262 - 118, MAP_H), width: pct(230, MAP_W) }}>
          <path d={HEART_D} transform="translate(3 3) rotate(2)" pathLength={1} fill="none" stroke="#b23a48" strokeWidth="1.6" strokeLinecap="round" opacity=".45" />
          <path d={HEART_D} pathLength={1} fill="none" stroke="#b23a48" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {STOPS.map((s, i) => {
          const e = EVENTS[i], pelli = 'pelli' in s;
          return (
            <div key={i} ref={(el) => { stopRefs.current[i] = el; }} data-reveal className={`stop ${pelli ? 'stop--pelli' : ''}`}
              style={{ left: pct(s.card[0], MAP_W), top: pct(s.card[1], MAP_H) }}>
              <img className="stop__art" src={CONFIG.art(`stop-${i}`)} alt="" decoding="async" />
              {!pelli && e.tag && <span className="stop__tag">{e.tag}</span>}
              <h3>{e.title}</h3>
              {pelli && <span className="stop__tag">{e.tag}</span>}
              <p className="te">{e.te}</p>
              <p className="stop__when">{e.when.map((w, k) => <span key={k}>{w}</span>)}</p>
            </div>
          );
        })}

        <div ref={carRef} className="car" aria-hidden="true">
          <div ref={rotRef} className="car__rot">
            <div ref={flipRef} className="car__flip">
              <img src={CONFIG.car.src} alt="" decoding="async" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
