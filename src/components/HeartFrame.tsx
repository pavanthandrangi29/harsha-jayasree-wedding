import type { CSSProperties } from 'react';

/**
 * An elegant heart that frames the Pelli card: soft blush wash, gold-foil outline with a
 * fine rose inner line (both draw themselves when revealed), roses in the dip and a gold
 * heart charm at the tip. Local coordinates: the dip is at (0, 0), the tip at (0, 334).
 */
const OUTER = 'M0 0 C-22 -46 -122 -48 -122 42 C-122 172 -64 252 0 334 C64 252 122 172 122 42 C122 -48 22 -46 0 0 Z';
const INNER = 'M0 12 C-20 -30 -112 -32 -112 44 C-112 166 -58 238 0 318 C58 238 112 166 112 44 C112 -32 20 -30 0 12 Z';

function Rose({ x, y, r, c1, c2 }: { x: number; y: number; r: number; c1: string; c2: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={c1} />
      <circle r={r * 0.72} fill={c2} />
      <path d={`M${-r * .62} ${r * .1} A${r * .62} ${r * .62} 0 0 1 ${r * .5} ${-r * .3}`} fill="none" stroke="#8e1f2b" strokeWidth={r * .14} strokeLinecap="round" opacity=".7" />
      <path d={`M${-r * .3} ${r * .26} A${r * .34} ${r * .34} 0 0 1 ${r * .3} ${-r * .08}`} fill="none" stroke="#8e1f2b" strokeWidth={r * .12} strokeLinecap="round" opacity=".7" />
    </g>
  );
}

export default function HeartFrame({ style }: { style: CSSProperties }) {
  return (
    <svg className="heart-frame" data-reveal viewBox="-140 -62 280 410" style={style} aria-hidden="true">
      <defs>
        <radialGradient id="hfWash" cx=".5" cy=".42" r=".62">
          <stop offset="0" stopColor="#fdf1ee" stopOpacity=".95" />
          <stop offset=".7" stopColor="#f7dcd7" stopOpacity=".55" />
          <stop offset="1" stopColor="#f1c9c4" stopOpacity=".35" />
        </radialGradient>
        <linearGradient id="hfGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a6a2e" /><stop offset=".3" stopColor="#ecd394" /><stop offset=".55" stopColor="#C69B4B" />
          <stop offset=".8" stopColor="#f3e2b0" /><stop offset="1" stopColor="#a07a35" />
        </linearGradient>
      </defs>
      <path className="heart-frame__wash" d={OUTER} fill="url(#hfWash)" />
      <path className="heart-frame__line heart-frame__line--outer" d={OUTER} pathLength={1} fill="none" stroke="url(#hfGold)" strokeWidth="3" strokeLinejoin="round" />
      <path className="heart-frame__line heart-frame__line--inner" d={INNER} pathLength={1} fill="none" stroke="#b23a48" strokeWidth="1.1" strokeDasharray="0" opacity=".55" />
      {/* tiny gold beads along the outline */}
      {[[-96, -14], [-121, 64], [-104, 176], [-54, 270], [96, -14], [121, 64], [104, 176], [54, 270]].map(([x, y], i) => (
        <circle key={i} className="heart-frame__bead" cx={x} cy={y} r="2.2" fill="url(#hfGold)" />
      ))}
      {/* roses in the dip */}
      <g className="heart-frame__roses">
        <path d="M-30 -6 C-22 -20 -10 -18 -4 -8 C-14 -12 -22 -10 -30 -6Z M30 -6 C22 -20 10 -18 4 -8 C14 -12 22 -10 30 -6Z" fill="#6f9a4b" />
        <path d="M-40 2 C-30 -4 -22 -2 -18 4 C-26 2 -34 4 -40 2Z M40 2 C30 -4 22 -2 18 4 C26 2 34 4 40 2Z" fill="#88b05c" />
        <Rose x={-17} y={-4} r={8} c1="#c0394a" c2="#dd5a6b" />
        <Rose x={17} y={-4} r={8} c1="#c0394a" c2="#dd5a6b" />
        <Rose x={0} y={-10} r={10.5} c1="#a92a3c" c2="#d24a5c" />
        <circle cx="-28" cy="4" r="2.4" fill="#f3e2b0" /><circle cx="28" cy="4" r="2.4" fill="#f3e2b0" />
      </g>
      {/* gold heart charm at the tip */}
      <path className="heart-frame__charm" d="M0 352 C-9 344 -9 336 -3.5 335 C-1.6 334.6 -.4 335.6 0 337 C.4 335.6 1.6 334.6 3.5 335 C9 336 9 344 0 352Z"
        fill="url(#hfGold)" stroke="#8a6a2e" strokeWidth=".6" />
      <path d="M0 334 V336" stroke="url(#hfGold)" strokeWidth="1.2" />
    </svg>
  );
}
