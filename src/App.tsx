import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { CONFIG } from './config';
import { music } from './lib/music';
import { useReveal } from './hooks/useReveal';
import { Corners, OrnamentDefs } from './components/Ornaments';
import Cover from './components/Cover';
import Montage from './components/Montage';
import SaveTheDate from './components/SaveTheDate';
import InvitationHeader from './components/InvitationHeader';
import WeddingRoute from './components/WeddingRoute';
import Finale from './components/Finale';
import MusicToggle from './components/MusicToggle';
import WhatsAppShare from './components/WhatsAppShare';
import DesktopPanels from './components/DesktopPanels';

type Stage = 'cover' | 'montage' | 'open';
const skipIntro = new URLSearchParams(location.search).has('skip');

/** Preload + decode every photo up front so the montage never stutters. */
[CONFIG.hero, ...CONFIG.montage].forEach(({ src }) => {
  const im = new Image(); im.decoding = 'async'; im.src = src;
  im.decode?.().catch(() => {});
});
if (skipIntro) music.muted = true; // preview mode: start silent

export default function App() {
  const [stage, setStage] = useState<Stage>(skipIntro ? 'open' : 'cover');
  const [coverLeaving, setCoverLeaving] = useState(false);
  const [ripple, setRipple] = useState<{ x: number; y: number; k: number } | null>(null);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimer = useRef(0);

  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', stage !== 'open');
    if (stage === 'open') window.scrollTo(0, 0);
  }, [stage]);
  useReveal(stage === 'open');

  const open = useCallback((e: MouseEvent<HTMLButtonElement>) => {
    if (stage !== 'cover') return;
    const r = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX || r.left + r.width / 2, y: e.clientY || r.top + r.height / 2, k: Date.now() });
    music.start();
    setCoverLeaving(true);
    setStage('montage');
    window.setTimeout(() => setCoverLeaving(false), 800);
  }, [stage]);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(''), 2600);
  }, []);

  return (
    <>
      <OrnamentDefs />
      <DesktopPanels visible={stage === 'open'} />
      <div className="page">
        <SaveTheDate startOpen={skipIntro && new URLSearchParams(location.search).has('open')} />
        <div id="invitation" className="parchment">
          <div className="parchment__frame" />
          <Corners which={['tl', 'tr']} />
          <InvitationHeader />
          <WeddingRoute />
          <Finale toast={toast} />
        </div>
      </div>

      {(stage === 'cover' || coverLeaving) && <Cover leaving={coverLeaving} onOpen={open} />}
      {stage === 'montage' && <Montage onDone={() => setStage('open')} />}
      {ripple && <span key={ripple.k} className="ripple" style={{ left: ripple.x, top: ripple.y }} onAnimationEnd={() => setRipple(null)} />}
      {stage === 'open' && <div className="fab-row"><WhatsAppShare /><MusicToggle initiallyMuted={skipIntro} /></div>}
      <div className={`toast ${toastMsg ? 'is-shown' : ''}`} role="status">{toastMsg}</div>
    </>
  );
}
