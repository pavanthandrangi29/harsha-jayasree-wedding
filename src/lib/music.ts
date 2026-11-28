import { CONFIG } from '../config';

/**
 * Background music: the configured mp3, or (if none) a soft generated
 * veena + tanpura melody in Mohanam raga. Must be started from a tap.
 */
class Music {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private started = false;
  muted = false;

  start() {
    if (this.started) return;
    this.started = true;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    // created inside the tap, so iOS/Android allow sound
    const ctx = (this.ctx = new AC());
    const master = (this.master = ctx.createGain());
    master.gain.value = 0;
    master.connect(ctx.destination);
    if (!CONFIG.audioUrl) { this.synth(); return; }
    fetch(CONFIG.audioUrl)
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.arrayBuffer(); })
      .then((b) => ctx.decodeAudioData(b))
      .then((buf) => {
        // loop the decoded audio itself: no gap between repeats, trimmed of the mp3's silent edges
        const data = buf.getChannelData(0), th = 0.002;
        let a = 0, z = data.length - 1;
        while (a < z && Math.abs(data[a]) < th) a++;
        while (z > a && Math.abs(data[z]) < th) z--;
        const src = ctx.createBufferSource();
        src.buffer = buf; src.loop = true;
        src.loopStart = a / buf.sampleRate; src.loopEnd = (z + 1) / buf.sampleRate;
        src.connect(master);
        src.start(0, src.loopStart);
        master.gain.setValueAtTime(0, ctx.currentTime);
        master.gain.linearRampToValueAtTime(this.muted ? 0 : 0.85, ctx.currentTime + 1.5);
      })
      .catch(() => this.synth());
  }

  toggle(): boolean {
    this.muted = !this.muted;
    if (this.ctx && this.master) {
      if (this.muted) {
        this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15);
        setTimeout(() => this.muted && this.ctx?.suspend(), 600);
      } else {
        this.ctx.resume();
        this.master.gain.setTargetAtTime(CONFIG.audioUrl ? 0.85 : 0.2, this.ctx.currentTime, 0.3);
      }
    }
    if (!this.started && !this.muted) this.start();
    return this.muted;
  }

  pauseForHidden(hidden: boolean) {
    if (this.muted) return;
    if (this.ctx) { if (hidden) this.ctx.suspend(); else this.ctx.resume(); }
  }

  private synth() {
    const ctx = this.ctx, master = this.master;
    if (!ctx || !master) return;
    master.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 4);

    // gentle echo for space
    const delay = ctx.createDelay(); delay.delayTime.value = 0.36;
    const fb = ctx.createGain(); fb.gain.value = 0.33;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1700;
    delay.connect(lp); lp.connect(fb); fb.connect(delay);
    const wet = ctx.createGain(); wet.gain.value = 0.4; lp.connect(wet); wet.connect(master);

    // tanpura-like drone: Sa, Pa, Sa'
    ([[130.81, 'sine', 0.05], [196, 'triangle', 0.022], [261.63, 'sine', 0.022], [65.41, 'sine', 0.04]] as const).forEach(([f, type, g], i) => {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
      const gn = ctx.createGain(); gn.gain.value = g;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07 + i * 0.05;
      const lg = ctx.createGain(); lg.gain.value = g * 0.45;
      lfo.connect(lg); lg.connect(gn.gain); o.connect(gn); gn.connect(master); o.start(); lfo.start();
    });

    // Mohanam (S R2 G3 P D2) veena-like plucks
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0];
    let idx = 5, next = ctx.currentTime + 1.5, phrase = 0;
    const pluck = (f: number, t: number, v: number) => {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain(), bp = ctx.createBiquadFilter();
      o.type = 'triangle'; o2.type = 'sine';
      o.frequency.setValueAtTime(f * 0.985, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.07);
      o2.frequency.value = f * 2; g2.gain.value = 0.3;
      bp.type = 'lowpass'; bp.frequency.setValueAtTime(3200, t); bp.frequency.exponentialRampToValueAtTime(900, t + 1.4);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0006, t + 2.2);
      o.connect(bp); o2.connect(g2); g2.connect(bp); bp.connect(g); g.connect(master); g.connect(delay);
      o.start(t); o2.start(t); o.stop(t + 2.3); o2.stop(t + 2.3);
    };
    window.setInterval(() => {
      while (next < ctx.currentTime + 0.8) {
        idx = Math.max(0, Math.min(9, idx + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
        const f = scale[idx % 5] * (idx >= 5 ? 2 : 1);
        pluck(f, next, 0.085 + Math.random() * 0.04);
        if (Math.random() < 0.18) pluck(f * 1.5, next + 0.01, 0.03);
        phrase++;
        let d = [0.42, 0.42, 0.84, 0.42, 0.63][Math.floor(Math.random() * 5)];
        if (phrase % 8 === 0) { d += 1.0; idx = Math.random() < 0.5 ? 0 : 5; }
        next += d;
      }
    }, 200);
  }
}

export const music = new Music();
