import { Fragment, type ReactNode } from 'react';

const suffix = (n: number) => (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');

/**
 * Adds a small superscript ordinal to day numbers next to a month or written as "20th":
 *   "Sat, 19 Dec 2026"  →  Sat, 19ᵗʰ Dec 2026     "December 19, 2026" → December 19ᵗʰ, 2026
 */
export function ordinals(text: string): ReactNode {
  const re = /\b(\d{1,2})(th|st|nd|rd)?(?=(?: Dec| December|, 20\d\d|th\b|\)|$))/g;
  const out: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null, k = 0;
  while ((m = re.exec(text))) {
    const n = Number(m[1]);
    if (n < 1 || n > 31) continue;
    out.push(text.slice(last, m.index));
    out.push(<Fragment key={k++}>{m[1]}<sup className="ord">{m[2] || suffix(n)}</sup></Fragment>);
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}
