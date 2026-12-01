class AudioManager {
  ctx: AudioContext | null = null; master: GainNode | null = null; muted = false; volume = 0.5;
  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    const ctx = (this.ctx = new AudioContext()); this.master = ctx.createGain(); this.master.gain.value = this.volume; this.master.connect(ctx.destination);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; f.connect(this.master);
    [55, 82.4, 110.5, 164.8].forEach((fr, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
      o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = fr; g.gain.value = 0.07 / (i + 1);
      l.frequency.value = 0.05 + i * 0.03; lg.gain.value = 0.03 / (i + 1); l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(f); o.start(); l.start();
    });
  }
  apply() { if (this.master) this.master.gain.value = this.muted ? 0 : this.volume; }
  setVolume(v: number) { this.volume = v; this.apply(); }
  setMuted(m: boolean) { this.muted = m; this.apply(); }
}
export const audio = new AudioManager();
