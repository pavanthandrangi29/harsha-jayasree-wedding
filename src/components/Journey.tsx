import { useEffect, useRef, type ReactNode } from 'react';
import { CONFIG } from '../config';
import { MAP_W, sampleRoad, type RoadStop } from '../lib/road';

export type CarState = 'couple' | 'groom' | 'empty';

interface Props {
  height: number;
  road: string;
  stops: RoadStop[];
  /** Which car sprite to show for a given scroll position (in map units). Default: the couple. */
  carState?: (v: number) => CarState;
  /** Called on every animation frame while the car moves — for small story scenes. */
  onFrame?: (v: number, sc: number) => void;
  /** Stop index whose arrival draws the heart. */
  heartAt?: number;
  className?: string;
  children?: ReactNode;
}

/**
 * A scroll-driven road: a static vector road (never repainted), absolutely positioned art,
 * and the couple's car — the only thing that moves. Reads no layout while animating and
 * sleeps whenever the car has arrived.
 */
export default function Journey({ height, road: roadD, stops, carState, onFrame, heartAt, className = '', children }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const rotRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);
  const cb = useRef({ carState, onFrame });
  cb.current = { carState, onFrame };

  useEffect(() => {
    const map = mapRef.current!, car = carRef.current!, rotEl = rotRef.current!, flip = flipRef.current!;
    const road = sampleRoad(pathRef.current!, stops);
    const stopEls = Array.from(map.querySelectorAll<HTMLElement>('[data-stop]'));
    const pins = Array.from(map.querySelectorAll<SVGUseElement>('.journey__pin'));
    const heart = map.querySelector<SVGSVGElement>('.journey__heart');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mapTop = 0, sc = 1, vh = 0, cw = 0, ch = 0, docH = 0;
    let disp = 0, rot = 0, facing = 1, active = -1, visited = -1, running = false, raf = 0, placed = false, state = '';

    const measure = () => {
      const r = map.getBoundingClientRect();
      mapTop = r.top + window.scrollY; sc = r.width / MAP_W; vh = window.innerHeight;
      cw = car.offsetWidth; ch = cw * CONFIG.car.aspect; docH = document.documentElement.scrollHeight;
      wake();
    };
    const wake = () => { if (!running) { running = true; raf = requestAnimationFrame(tick); } };

    function tick() {
      const top = window.scrollY;
      const v = (top + vh * 0.6 - mapTop) / sc;          // scroll position in map units
      let raw = road.lenForY(v);
      if (top + vh >= docH - 4 && v > height * 0.6) raw = road.L;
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
      // lean into the road while driving (max 24°), level when parked
      const ang = (facing > 0 ? Math.atan2(ty, tx) : Math.atan2(-ty, -tx)) * 57.2958;
      const tilt = Math.max(-24, Math.min(24, ang)) * Math.min(1, Math.abs(d) / 0.5);
      const prevRot = rot;
      rot += (tilt - rot) * 0.12; if (Math.abs(tilt - rot) < 0.05) rot = tilt;
      rotEl.style.transform = `rotate(${rot.toFixed(2)}deg)`;
      car.style.transform = `translate3d(${(x * sc - cw / 2).toFixed(1)}px, ${(y * sc - ch * CONFIG.car.base).toFixed(1)}px, 0)`;
      if (!placed) { placed = true; car.classList.add('is-placed'); }
      car.classList.toggle('is-moving', Math.abs(d) > 0.08);

      const s = cb.current.carState?.(v) ?? 'couple';
      if (s !== state) { state = s; car.dataset.state = s; }
      cb.current.onFrame?.(v, sc);

      let a = -1;
      road.stopLens.forEach((sl, i) => { if (Math.abs(disp - sl) < 2) a = i; if (disp >= sl - 2) visited = Math.max(visited, i); });
      if (a !== active) {
        active = a;
        stopEls.forEach((el) => el.classList.toggle('is-active', Number(el.dataset.stop) === a));
        pins.forEach((p, i) => p.classList.toggle('is-visited', i <= visited));
        if (heartAt !== undefined && a === heartAt) heart?.classList.add('is-visible');
      }
      if (disp === target && Math.abs(rot - prevRot) < 0.01 && Math.abs(d) < 0.001) {
        running = false; car.classList.remove('is-moving'); return;   // scrolling wakes it again
      }
      raf = requestAnimationFrame(tick);
    }

    const onScroll = () => wake();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    document.fonts?.ready.then(measure);
    measure();
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', measure); ro.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={mapRef} className={`journey__map ${className}`} style={{ aspectRatio: `${MAP_W} / ${height}` }}>
      <svg className="journey__road" viewBox={`0 0 ${MAP_W} ${height}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={`gRoadFill-${height}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="360" y2="0">
            <stop offset="0" stopColor="#f1deb0" /><stop offset=".5" stopColor="#f7ebc9" /><stop offset="1" stopColor="#eed8a6" />
          </linearGradient>
        </defs>
        <path d={roadD} fill="none" stroke="#d6b574" strokeWidth="31" strokeLinecap="round" opacity=".55" />
        <path ref={pathRef} d={roadD} fill="none" stroke={`url(#gRoadFill-${height})`} strokeWidth="27" strokeLinecap="round" />
        <path d={roadD} fill="none" stroke="#fffaf0" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 9" />
        {stops.map((s, i) => (
          <use key={i} href="#pin" x={s.x - 8} y={s.y - 24} width="16" height="21" className={`journey__pin ${i === heartAt ? 'journey__pin--pelli' : ''}`} />
        ))}
      </svg>
      {children}
      <div ref={carRef} className="car" data-state="couple" aria-hidden="true">
        <div ref={rotRef} className="car__rot">
          <div ref={flipRef} className="car__flip">
            <img className="car__img car__img--couple" src={CONFIG.car.couple} alt="" decoding="async" />
            {carState && <img className="car__img car__img--groom" src={CONFIG.car.groom} alt="" decoding="async" />}
            {carState && <img className="car__img car__img--empty" src={CONFIG.car.empty} alt="" decoding="async" />}
          </div>
        </div>
      </div>
    </div>
  );
}
