/** Road geometry helpers for the journey maps (360-unit-wide coordinate space). */
export const MAP_W = 360;

export const HEART_D =
  'M0 -50 C-14 -102 -104 -112 -106 -34 C-108 36 -48 96 0 150 C48 96 106 36 104 -34 C102 -110 16 -100 3 -47 C1 -40 -1 -34 -4 -28';

export interface RoadStop { x: number; y: number; dwell?: number }

export const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;

/** Sampled road: uniform-length lookup table + helpers used by the car. */
export function sampleRoad(path: SVGPathElement, stops: RoadStop[], n = 1400) {
  const L = path.getTotalLength();
  const xs = new Float32Array(n + 1), ys = new Float32Array(n + 1);
  for (let i = 0; i <= n; i++) { const p = path.getPointAtLength((L * i) / n); xs[i] = p.x; ys[i] = p.y; }
  const at = (len: number): [number, number] => {
    const f = Math.min(1, Math.max(0, len / L)) * n, i = Math.min(n - 1, Math.floor(f)), k = f - i;
    return [xs[i] + (xs[i + 1] - xs[i]) * k, ys[i] + (ys[i + 1] - ys[i]) * k];
  };
  /** Roads are monotonic in y, so a scroll position maps to one length. */
  const lenForY = (y: number) => {
    if (y <= ys[0]) return 0;
    if (y >= ys[n]) return L;
    let lo = 0, hi = n;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ys[m] <= y) lo = m; else hi = m; }
    return (L * (lo + (y - ys[lo]) / Math.max(1e-6, ys[hi] - ys[lo]))) / n;
  };
  const stopLens = stops.map((s) => {
    let best = 0, bd = Infinity;
    for (let i = 0; i <= n; i++) { const d = (xs[i] - s.x) ** 2 + (ys[i] - s.y) ** 2; if (d < bd) { bd = d; best = i; } }
    return (L * best) / n;
  });
  /** The car eases into each stop and waits there for a little scrolling (per-stop `dwell`). */
  const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  const dwell = (r: number) => {
    let pr = 0, ps = 0;
    for (let i = 0; i < stopLens.length; i++) {
      const s = stopLens[i], W = stops[i].dwell ?? 44;
      if (r < s - W) return ps + (s - ps) * ease(clamp01((r - pr) / Math.max(1, s - W - pr)));
      if (r <= s + W) return s;
      pr = s + W; ps = s;
    }
    return ps + (L - ps) * ease(clamp01((r - pr) / Math.max(1, L - pr)));
  };
  return { L, at, lenForY, stopLens, dwell };
}
