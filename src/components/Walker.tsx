import { forwardRef, type CSSProperties } from 'react';
import { CONFIG } from '../config';

/**
 * Full-figure walkers (from sources/groom_walking.png and bride_walking.png).
 * The groom's legs are separate pieces that swing; both figures sway and bob.
 * Per-frame CSS variables: --a (leg / sway angle, deg).
 */
interface Props { who: 'groom' | 'bride'; style: CSSProperties }

const Walker = forwardRef<HTMLDivElement, Props>(function Walker({ who, style }, ref) {
  return (
    <div ref={ref} className={`walker walker--${who}`} style={style} aria-hidden="true">
      <div className="walker__figure">
        {who === 'groom' ? (
          <>
            <img className="walker__leg walker__leg--l" src={CONFIG.groomWalk.legL} alt="" decoding="async" />
            <img className="walker__leg walker__leg--r" src={CONFIG.groomWalk.legR} alt="" decoding="async" />
            <img className="walker__img" src={CONFIG.groomWalk.body} alt="" decoding="async" />
          </>
        ) : (
          <img className="walker__img" src={CONFIG.brideWalk} alt="" decoding="async" />
        )}
      </div>
    </div>
  );
});

export default Walker;
