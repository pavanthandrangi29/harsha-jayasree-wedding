import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface PetalsHandle { burst: (x: number, y: number) => void }

const COLORS = ['#f2c4c4', '#f6d6cf', '#eccfa2', '#e3bf7e', '#f8e3dc', '#d9a7a2'];
type Petal = { x: number; y: number; s: number; vy: number; vx: number; rot: number; vr: number; fl: number; vf: number; c: string; sw: number; life?: number };

/** Light falling petals, drawn on a 1x canvas and paused while off-screen. */
const Petals = forwardRef<PetalsHandle>(function Petals(_, ref) {
  const cv = useRef<HTMLCanvasElement>(null);
  const api = useRef<PetalsHandle>({ burst: () => {} });
  useImperativeHandle(ref, () => ({ burst: (x, y) => api.current.burst(x, y) }), []);

  useEffect(() => {
    const canvas = cv.current!, ctx = canvas.getContext('2d')!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, raf = 0, running = false;
    const make = (y?: number): Petal => ({
      x: Math.random() * W, y: y ?? Math.random() * H, s: Math.random() * 5 + 6, vy: Math.random() * 0.5 + 0.35, vx: (Math.random() - 0.5) * 0.3,
      rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.03, fl: Math.random() * 6.3, vf: Math.random() * 0.04 + 0.02,
      c: COLORS[Math.floor(Math.random() * COLORS.length)], sw: Math.random() * 6.3,
    });
    const resize = () => { W = canvas.offsetWidth; H = canvas.offsetHeight; canvas.width = W; canvas.height = H; };
    resize();
    const items: Petal[] = Array.from({ length: reduce ? 6 : 16 }, () => make());
    const draw = (p: Petal) => {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, 0.3 + 0.7 * Math.abs(Math.sin(p.fl)));
      if (p.life !== undefined) ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      const s = p.s;
      ctx.fillStyle = p.c; ctx.beginPath(); ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.95, -s * 0.55, s * 0.7, s * 0.65, 0, s); ctx.bezierCurveTo(-s * 0.7, s * 0.65, -s * 0.95, -s * 0.55, 0, -s); ctx.fill();
      ctx.restore();
    };
    const frame = (t: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (let i = items.length - 1; i >= 0; i--) {
        const p = items[i];
        if (p.life !== undefined) { p.vy += 0.045; p.vx *= 0.985; p.life -= 0.006; if (p.life <= 0) { items.splice(i, 1); continue; } }
        p.x += p.vx + Math.sin(t * 0.001 + p.sw) * 0.35; p.y += p.vy; p.rot += p.vr; p.fl += p.vf;
        if (p.life === undefined && p.y > H + 20) Object.assign(p, make(-20));
        draw(p);
      }
      raf = requestAnimationFrame(frame);
    };
    const setRun = (on: boolean) => {
      if (on && !running) { running = true; raf = requestAnimationFrame(frame); }
      else if (!on && running) { running = false; cancelAnimationFrame(raf); }
    };
    const io = new IntersectionObserver(([e]) => setRun(e.isIntersecting && !document.hidden));
    io.observe(canvas);
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    api.current.burst = (x, y) => {
      if (reduce) return;
      for (let i = 0; i < 36; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, sp = Math.random() * 5 + 2.5;
        items.push({ ...make(), x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1.6 + Math.random() * 0.6 });
      }
    };
    return () => { setRun(false); io.disconnect(); ro.disconnect(); };
  }, []);

  return <canvas ref={cv} className="petals" aria-hidden="true" />;
});

export default Petals;
