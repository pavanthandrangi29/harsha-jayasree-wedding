import { useEffect, useState } from 'react';
import { music } from '../lib/music';

export default function MusicToggle({ initiallyMuted = false }: { initiallyMuted?: boolean }) {
  const [muted, setMuted] = useState(initiallyMuted);
  useEffect(() => {
    const onVis = () => music.pauseForHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);
  return (
    <button className={`mute ${muted ? 'is-muted' : ''}`} onClick={() => setMuted(music.toggle())} aria-label={muted ? 'Play music' : 'Mute music'}>
      {!muted && <span className="mute__ring" />}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
        {muted ? <path d="m22 9-6 6M16 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />}
      </svg>
    </button>
  );
}
