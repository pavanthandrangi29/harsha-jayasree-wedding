import { forwardRef } from 'react';

/**
 * A full-figure walker: the waist-up cut-out from the car artwork plus a matching
 * lower body drawn in SVG. Leg swing is driven by CSS variables set per frame:
 *   --a  leg angle in degrees,  --f  stride (-1…1)
 */
interface Props { who: 'groom' | 'bride'; src: string; style: React.CSSProperties }

function GroomBody() {
  return (
    <svg className="walker__body walker__body--groom" viewBox="0 -6 100 108" aria-hidden="true">
      {/* legs (behind the sherwani), pivoting at the hip */}
      <g className="leg leg--back">
        <path d="M50 30 L46 92" stroke="#e6d6b4" strokeWidth="11" strokeLinecap="round" />
        <path d="M50 30 L46 92" stroke="#f3e7cf" strokeWidth="8.6" strokeLinecap="round" />
        <path d="M39 96 Q46 89 55 95 Q47 99 39 96Z" fill="#c69b4b" stroke="#8a6a2e" strokeWidth="1" />
      </g>
      <g className="leg leg--front">
        <path d="M66 30 L68 92" stroke="#e6d6b4" strokeWidth="11" strokeLinecap="round" />
        <path d="M66 30 L68 92" stroke="#f3e7cf" strokeWidth="8.6" strokeLinecap="round" />
        <path d="M61 96 Q69 89 78 95 Q70 99 61 96Z" fill="#c69b4b" stroke="#8a6a2e" strokeWidth="1" />
      </g>
      {/* sherwani skirt, flaring to the knee */}
      <path className="hem" d="M38 -6 L78 -6 L86 52 Q58 58 30 52Z" fill="#6f1b2a" stroke="#3d0c16" strokeWidth="1.2" />
      <path d="M58 -6 V54" stroke="#3d0c16" strokeWidth="1" opacity=".7" />
      <path d="M31 50 Q58 56 85 50" fill="none" stroke="#c69b4b" strokeWidth="2.4" />
      <circle cx="58" cy="4" r="1.6" fill="#e2c06a" /><circle cx="58" cy="14" r="1.6" fill="#e2c06a" />
      <path d="M40 8 L44 40 M74 8 L72 40" stroke="#8f2a3b" strokeWidth=".9" opacity=".6" />
    </svg>
  );
}

function BrideBody() {
  return (
    <svg className="walker__body walker__body--bride" viewBox="0 -4 100 110" aria-hidden="true">
      {/* feet peeking from under the saree */}
      <path className="foot foot--back" d="M34 100 Q41 95 48 100 Q41 103 34 100Z" fill="#e2a874" stroke="#b9794a" strokeWidth=".8" />
      <path className="foot foot--front" d="M52 100 Q59 95 66 100 Q59 103 52 100Z" fill="#e2a874" stroke="#b9794a" strokeWidth=".8" />
      {/* arms */}
      <path className="arm arm--l" d="M20 0 C14 12 12 24 15 34" fill="none" stroke="#e2a874" strokeWidth="8" strokeLinecap="round" />
      <path className="arm arm--r" d="M70 0 C76 12 78 24 75 34" fill="none" stroke="#e2a874" strokeWidth="8" strokeLinecap="round" />
      <path d="M12 26 h7 M71 26 h7" stroke="#d4a017" strokeWidth="2.4" strokeLinecap="round" />
      {/* saree skirt with gold border and pleats */}
      <g className="skirt">
        <path d="M26 18 L64 18 L80 98 Q46 104 10 98Z" fill="#4f2a85" stroke="#2f1656" strokeWidth="1.1" />
        <path d="M11 92 Q46 99 79 92 L80 98 Q46 104 10 98Z" fill="#d4a017" />
        <path d="M40 34 L36 92 M45 34 L44 93 M50 34 L52 93" stroke="#d4a017" strokeWidth="1.1" opacity=".75" />
      </g>
      {/* blouse / torso with the gold pallu across */}
      <path d="M20 -4 L70 -4 L64 22 L26 22Z" fill="#5b2a86" stroke="#2f1656" strokeWidth="1.1" />
      <path d="M68 -4 L28 22 L36 24 L72 2Z" fill="#d4a017" opacity=".95" />
    </svg>
  );
}

const Walker = forwardRef<HTMLDivElement, Props>(function Walker({ who, src, style }, ref) {
  return (
    <div ref={ref} className={`walker walker--${who}`} style={style} aria-hidden="true">
      <img className="walker__bust" src={src} alt="" decoding="async" />
      {who === 'groom' ? <GroomBody /> : <BrideBody />}
    </div>
  );
});

export default Walker;
