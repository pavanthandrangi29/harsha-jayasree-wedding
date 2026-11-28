import { CONFIG } from '../config';

/** "Harsha ∞ Jayasree" — one simple serif everywhere, with a fine gold infinity between the names. */
export default function CoupleNames({ className = '', as: Tag = 'p', gold = 'url(#gFoil)' }: { className?: string; as?: 'p' | 'h1' | 'h2'; gold?: string }) {
  return (
    <Tag className={`couple-names ${className}`} aria-label={`${CONFIG.groom} and ${CONFIG.bride}`}>
      <span>{CONFIG.groom}</span>
      <svg className="couple-names__infinity" viewBox="0 0 24 12" aria-hidden="true">
        <path d="M6 10.5C3.5 10.5 1.5 8.6 1.5 6S3.5 1.5 6 1.5c4.5 0 7.5 9 12 9 2.5 0 4.5-1.9 4.5-4.5S20.5 1.5 18 1.5c-4.5 0-7.5 9-12 9Z"
          fill="none" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span>{CONFIG.bride}</span>
    </Tag>
  );
}
