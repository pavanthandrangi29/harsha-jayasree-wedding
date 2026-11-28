/** Shared gold gradients, the Srivari namam emblem and gold filigree corners (light inline SVG, no filters). */

export function OrnamentDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gFoil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a6a2e" />
          <stop offset=".3" stopColor="#e9cf8f" />
          <stop offset=".55" stopColor="#C69B4B" />
          <stop offset=".78" stopColor="#f3e2b0" />
          <stop offset="1" stopColor="#a07a35" />
        </linearGradient>
        <radialGradient id="gAura">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".9" />
          <stop offset=".6" stopColor="#ffd27a" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
        <symbol id="pin" viewBox="0 0 24 32">
          <path d="M12 31 C12 31 2 18.5 2 11 A10 10 0 0 1 22 11 C22 18.5 12 31 12 31Z" fill="currentColor" stroke="#8a6a2e" strokeWidth="1.2" />
          <circle cx="12" cy="11" r="4.2" fill="#fff" />
        </symbol>
      </defs>
    </svg>
  );
}

const f1 = (n: number) => Math.round(n * 10) / 10;
const flames = Array.from({ length: 13 }, (_, i) => {
  const a = Math.PI + (i / 12) * Math.PI, x = 60 + Math.cos(a) * 43, y = 64 + Math.sin(a) * 43;
  return { d: `M${f1(x)} ${f1(y - 3.2)} C${f1(x + 2.2)} ${f1(y - 0.6)} ${f1(x + 1.4)} ${f1(y + 2)} ${f1(x)} ${f1(y + 2.4)} C${f1(x - 1.4)} ${f1(y + 2)} ${f1(x - 2.2)} ${f1(y - 0.6)} ${f1(x)} ${f1(y - 3.2)}Z`, r: `rotate(${f1((a * 180) / Math.PI + 90)} ${f1(x)} ${f1(y)})` };
});
const spokes = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return `M${f1(87 + Math.cos(a) * 2.6)} ${f1(60 + Math.sin(a) * 2.6)} L${f1(87 + Math.cos(a) * 7)} ${f1(60 + Math.sin(a) * 7)}`;
});

/** Srivari namam with shankha & chakra on a lotus, under a gold prabhavali arch. */
export function Namam({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 132" aria-hidden="true">
      <circle cx="60" cy="64" r="56" fill="url(#gAura)" opacity=".7" />
      <g fill="none" stroke="url(#gFoil)" strokeLinecap="round">
        <path d="M22 114 V64 A38 38 0 0 1 98 64 V114" strokeWidth="2.2" />
        <path d="M28 114 V65 A32 32 0 0 1 92 65 V114" strokeWidth=".9" />
      </g>
      {flames.map((f, i) => <path key={i} d={f.d} fill="#C69B4B" transform={f.r} />)}
      <path d="M44 34 H52 V80 Q52 90 60 90 Q68 90 68 80 V34 H76 V82 Q76 101 60 101 Q44 101 44 82Z" fill="#FFFDF7" stroke="url(#gFoil)" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M57.3 37 H62.7 V80 Q62.7 86 60 90 Q57.3 86 57.3 80Z" fill="#b3343f" />
      <circle cx="60" cy="31" r="2.2" fill="#C69B4B" />
      <g stroke="url(#gFoil)" strokeWidth="1.2" fill="#FFFDF7">
        <path d="M33 52 C40 53 41 61 38 67 C36 71 31 71 29.5 67 C27.5 61 28 55 33 52Z" />
        <path d="M37.5 66 L36 72 H31 L30.5 67" fill="none" />
        <path d="M33 55 C36 57 36 62 33 63 C31 63 31 60 33 59" fill="none" strokeWidth=".8" />
      </g>
      <g stroke="url(#gFoil)" fill="none">
        <circle cx="87" cy="60" r="7.4" strokeWidth="1.4" fill="#FFFDF7" />
        <circle cx="87" cy="60" r="2.2" fill="#C69B4B" stroke="none" />
        {spokes.map((d, i) => <path key={i} d={d} strokeWidth=".8" />)}
        <path d="M87 50.5 Q89 53 87 52.6 Q85 53 87 50.5Z" fill="#C69B4B" stroke="none" />
      </g>
      <g stroke="url(#gFoil)" strokeWidth="1" fill="#fbe9e4">
        <path d="M60 102 C54 108 54 116 60 120 C66 116 66 108 60 102Z" />
        <path d="M58 118 C50 116 44 110 42 104 C50 104 56 110 58 118Z" />
        <path d="M62 118 C70 116 76 110 78 104 C70 104 64 110 62 118Z" />
        <path d="M56 120 C46 122 36 118 30 112 C40 110 50 114 56 120Z" fill="#fff6ef" />
        <path d="M64 120 C74 122 84 118 90 112 C80 110 70 114 64 120Z" fill="#fff6ef" />
      </g>
      <path d="M28 124 H92" stroke="url(#gFoil)" strokeWidth="1.2" />
    </svg>
  );
}

/** Gold filigree for a top-left corner; flip with CSS for the other corners. */
export function Flourish({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" aria-hidden="true">
      <g fill="none" stroke="url(#gFoil)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 58 V15 Q3 3 15 3 H58" strokeWidth="1.3" />
        <path d="M8 52 V18 Q8 8 18 8 H52" strokeWidth=".6" />
        <path d="M15 3 C15 13 25 17 31 11 C35 7 31 1 26 4 C23 6 25 10 28 9" strokeWidth="1.1" />
        <path d="M3 15 C13 15 17 25 11 31 C7 35 1 31 4 26 C6 23 10 25 9 28" strokeWidth="1.1" />
        <path d="M18 18 C25 14 31 20 27 25 C24 28 20 25 22 23" strokeWidth="1" />
        <path d="M31 11 C38 9 44 12 48 8" strokeWidth=".8" />
        <path d="M11 31 C9 38 12 44 8 48" strokeWidth=".8" />
      </g>
      <path d="M36 9 Q42 3 48 6 Q42 11 36 9Z" fill="#C69B4B" fillOpacity=".45" />
      <path d="M9 36 Q3 42 6 48 Q11 42 9 36Z" fill="#C69B4B" fillOpacity=".45" />
      <circle cx="18" cy="18" r="1.8" fill="#C69B4B" />
      <circle cx="3" cy="3" r="1.6" fill="#C69B4B" />
    </svg>
  );
}

export function Corners({ which = ['tl', 'tr', 'bl', 'br'], className = 'orn' }: { which?: string[]; className?: string }) {
  return <>{which.map((c) => <Flourish key={c} className={`${className} ${className}--${c}`} />)}</>;
}
