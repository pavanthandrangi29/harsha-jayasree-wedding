import { useEffect, useRef } from 'react';

/** 25 floating gold-dust particles (5 soft bokeh) over the cover. Fades out when `fading`. */
export default function GoldDust({ fading }: { fading: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const fadingRef = useRef(fading);
  fadingRef.current = fading;

  useEffect(() => {
    const cv = ref.current!, ctx = cv.getContext('2d')!;
    let W = 0, H = 0, raf = 0, fade = 1, running = true;
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const g = sprite.getContext('2d')!, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(246,230,194,1)'); gr.addColorStop(0.35, 'rgba(223,192,134,.55)'); gr.addColorStop(1, 'rgba(223,192,134,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; ph: number; bokeh: boolean };
    const make = (i: number, y?: number): P => ({
      x: Math.random() * W, y: y ?? Math.random() * H, r: i < 5 ? Math.random() * 6 + 7 : Math.random() * 2.1 + 0.7,
      vy: -(Math.random() * 0.28 + 0.12), vx: (Math.random() - 0.5) * 0.22, a: Math.random() * 0.55 + 0.2, ph: Math.random() * 6.3, bokeh: i < 5,
    });
    const resize = () => {
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const parts = Array.from({ length: 25 }, (_, i) => make(i));
    const frame = (t: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      if (fadingRef.current) fade = Math.max(0, fade - 0.04);
      parts.forEach((p, i) => {
        p.y += p.vy; p.x += p.vx + Math.sin(t * 0.0008 + p.ph) * 0.14;
        if (p.y < -15) Object.assign(p, make(i, H + 15));
        const a = p.a * (0.65 + 0.35 * Math.sin(t * 0.002 + p.ph)) * fade;
        if (p.bokeh) { ctx.globalAlpha = a * 0.65; ctx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
        else { ctx.globalAlpha = a; ctx.fillStyle = '#DFC086'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill(); }
      });
      ctx.globalAlpha = 1;
      if (fade <= 0) return;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => { running = !document.hidden; if (running) raf = requestAnimationFrame(frame); else cancelAnimationFrame(raf); };
    document.addEventListener('visibilitychange', onVis);
    addEventListener('resize', resize);
    return () => { running = false; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis); removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} className="gold-dust" aria-hidden="true" />;
}
