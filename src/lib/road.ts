/** Geometry of "The Wedding Journey" map, in a 360 × MAP_H coordinate space. */
export const MAP_W = 360;
export const MAP_H = 1690;

export const ROAD_D =
  'M180 30 C180 115 85 115 85 200 C85 343 275 317 275 460 C275 603 85 577 85 720 ' +
  'C85 863 275 837 275 980 C275 1140 85 1110 85 1270 C85 1460 100 1610 140 1650';

/** Where the car stops (x, y) and where each milestone card is centred. */
export const STOPS = [
  { x: 85, y: 200, card: [258, 176] },
  { x: 275, y: 460, card: [102, 432] },
  { x: 85, y: 720, card: [258, 696] },
  { x: 275, y: 980, card: [102, 956] },
  { x: 85, y: 1270, card: [252, 1150], pelli: true },
] as const;

export const HEART_D =
  'M0 -50 C-14 -102 -104 -112 -106 -34 C-108 36 -48 96 0 150 C48 96 106 36 104 -34 C102 -110 16 -100 3 -47 C1 -40 -1 -34 -4 -28';

/** Scenery: [art name, centre x, ground y, width, height]. */
export const SCENERY: [string, number, number, number, number][] = [
  ['palm', 325, 78, 46, 62], ['bush', 38, 310, 40, 20], ['palm', 322, 345, 50, 66], ['mtree', 40, 612, 62, 70],
  ['bush', 330, 600, 36, 18], ['palm', 325, 868, 50, 66], ['banana', 34, 1128, 40, 64], ['mtree', 322, 1100, 56, 64],
  ['bush', 36, 1560, 40, 20], ['bush', 180, 170, 30, 15],
];

export const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;

/** Sampled road: uniform-length lookup table + helpers used by the car. */
export function sampleRoad(path: SVGPathElement, n = 1200) {
  const L = path.getTotalLength();
  const xs = new Float32Array(n + 1), ys = new Float32Array(n + 1);
  for (let i = 0; i <= n; i++) { const p = path.getPointAtLength((L * i) / n); xs[i] = p.x; ys[i] = p.y; }
  const at = (len: number): [number, number] => {
    const f = Math.min(1, Math.max(0, len / L)) * n, i = Math.min(n - 1, Math.floor(f)), k = f - i;
    return [xs[i] + (xs[i + 1] - xs[i]) * k, ys[i] + (ys[i + 1] - ys[i]) * k];
  };
  /** Road is monotonic in y, so a scroll position maps to one length. */
  const lenForY = (y: number) => {
    if (y <= ys[0]) return 0;
    if (y >= ys[n]) return L;
    let lo = 0, hi = n;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ys[m] <= y) lo = m; else hi = m; }
    return (L * (lo + (y - ys[lo]) / Math.max(1e-6, ys[hi] - ys[lo]))) / n;
  };
  const stopLens = STOPS.map((s) => {
    let best = 0, bd = Infinity;
    for (let i = 0; i <= n; i++) { const d = (xs[i] - s.x) ** 2 + (ys[i] - s.y) ** 2; if (d < bd) { bd = d; best = i; } }
    return (L * best) / n;
  });
  /** The car eases into each stop and waits there for a little scrolling. */
  const DWELL = 44, ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  const dwell = (r: number) => {
    let pr = 0, ps = 0;
    for (const s of stopLens) {
      if (r < s - DWELL) return ps + (s - ps) * ease(clamp01((r - pr) / Math.max(1, s - DWELL - pr)));
      if (r <= s + DWELL) return s;
      pr = s + DWELL; ps = s;
    }
    return ps + (L - ps) * ease(clamp01((r - pr) / Math.max(1, L - pr)));
  };
  return { L, at, lenForY, stopLens, dwell };
}
