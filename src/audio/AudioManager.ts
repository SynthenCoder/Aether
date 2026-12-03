/** Ambient sound design: a tuned pad, wind, and sparse chimes / pulses / ticks that change with the chapter. All synthesised; no audio assets. */
type Preset = {root: number; filter: number; wind: number; chime: number; pulse: number; tick: number};
export const PRESETS: Preset[] = [
  {root: 55, filter: 500, wind: 0.01, chime: 0.3, pulse: 0, tick: 0},     // prologue
  {root: 55, filter: 520, wind: 0.015, chime: 0.3, pulse: 0, tick: 0},    // 1 overview
  {root: 49, filter: 700, wind: 0.06, chime: 0.1, pulse: 0, tick: 0},     // 2 geography: wind
  {root: 58, filter: 600, wind: 0.02, chime: 0.3, pulse: 0.2, tick: 0},   // 3 people
  {root: 65.4, filter: 650, wind: 0.02, chime: 0.9, pulse: 0, tick: 0},   // 4 culture: bowls
  {root: 46, filter: 420, wind: 0.035, chime: 0.1, pulse: 0.2, tick: 0},  // 5 urban: hum
  {root: 52, filter: 800, wind: 0.05, chime: 0.2, pulse: 0, tick: 0},     // 6 migration
  {root: 61.7, filter: 560, wind: 0.02, chime: 0.5, pulse: 0, tick: 0},   // 7 households
  {root: 69.3, filter: 900, wind: 0.01, chime: 0.8, pulse: 0, tick: 0},   // 8 education
  {root: 49, filter: 500, wind: 0.03, chime: 0, pulse: 0.6, tick: 0},     // 9 labour: rhythm
  {root: 58, filter: 480, wind: 0.01, chime: 0.4, pulse: 0.9, tick: 0},   // 10 fertility: heartbeat
  {root: 43.6, filter: 360, wind: 0.02, chime: 0.2, pulse: 0.2, tick: 0.6}, // 11 ageing
  {root: 65, filter: 700, wind: 0.015, chime: 0.7, pulse: 0, tick: 0},    // 12 inclusion
  {root: 55, filter: 520, wind: 0.02, chime: 0.2, pulse: 0, tick: 1},     // 13 history: clock
  {root: 73.4, filter: 1100, wind: 0.02, chime: 0.5, pulse: 0, tick: 0},  // 14 future
  {root: 55, filter: 640, wind: 0.02, chime: 0.5, pulse: 0, tick: 0},     // 15 conclusion
];
const RATIOS = [1, 1.5, 2, 3], PENT = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2];
class AudioManager {
  ctx: AudioContext | null = null; master: GainNode | null = null; amb: GainNode | null = null; muted = false; volume = 0.5; scene = 0; ducked = false;
  private pad: OscillatorNode[] = []; private padFilter: BiquadFilterNode | null = null; private windGain: GainNode | null = null; private loop = 0;
  private level = {chime: 0, pulse: 0, tick: 0};
  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    const ctx = (this.ctx = new AudioContext());
    this.master = ctx.createGain(); this.master.gain.value = this.muted ? 0 : this.volume; this.master.connect(ctx.destination);
    this.amb = ctx.createGain(); this.amb.gain.value = this.ducked ? 0.45 : 1; this.amb.connect(this.master);
    const f = (this.padFilter = ctx.createBiquadFilter()); f.type = 'lowpass'; f.frequency.value = 500; f.connect(this.amb);
    RATIOS.forEach((r, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), lg = ctx.createGain();
      o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = 55 * r; g.gain.value = 0.07 / (i + 1);
      l.frequency.value = 0.05 + i * 0.03; lg.gain.value = 0.03 / (i + 1); l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(f); o.start(); l.start(); this.pad.push(o);
    });
    // wind: looped noise through a band-pass filter
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = nb.getChannelData(0); let last = 0;
    for (let i = 0; i < d.length; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
    const src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(); src.buffer = nb; src.loop = true; bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 0.6;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0; src.connect(bp); bp.connect(this.windGain); this.windGain.connect(this.amb); src.start();
    this.loop = window.setInterval(() => this.step(), 700);
    this.setScene(this.scene);
  }
  setScene(ch: number) {
    this.scene = ch; const c = this.ctx; if (!c || !this.padFilter || !this.windGain) return;
    const p = PRESETS[ch] ?? PRESETS[0], t = c.currentTime;
    this.pad.forEach((o, i) => o.frequency.setTargetAtTime(p.root * RATIOS[i], t, 1.5));
    this.padFilter.frequency.setTargetAtTime(p.filter, t, 1.2); this.windGain.gain.setTargetAtTime(p.wind, t, 1.5);
    this.level = {chime: p.chime, pulse: p.pulse, tick: p.tick};
  }
  /** Lower the ambience while narration is speaking. */
  duck(on: boolean) { this.ducked = on; if (this.amb && this.ctx) this.amb.gain.setTargetAtTime(on ? 0.45 : 1, this.ctx.currentTime, 0.4); }
  private note(freq: number, vol: number, dur: number) {
    const c = this.ctx!, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(vol, c.currentTime + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.connect(g); g.connect(this.amb!); o.start(); o.stop(c.currentTime + dur + 0.05);
  }
  private step() {
    const c = this.ctx; if (!c || this.muted || c.state !== 'running' || document.hidden) return;
    const p = PRESETS[this.scene] ?? PRESETS[0];
    if (Math.random() < this.level.chime * 0.45) this.note(p.root * 8 * PENT[Math.floor(Math.random() * PENT.length)], 0.045, 2.6);
    if (Math.random() < this.level.pulse * 0.55) { this.note(p.root, 0.16, 0.4); window.setTimeout(() => { if (this.ctx && !this.muted) this.note(p.root * 1.05, 0.1, 0.3); }, 170); }
    if (this.level.tick > 0 && Math.random() < 0.7 * this.level.tick) this.note(1800, 0.02, 0.05);
  }
  apply() { if (this.master) this.master.gain.value = this.muted ? 0 : this.volume; }
  setVolume(v: number) { this.volume = v; this.apply(); }
  setMuted(m: boolean) { this.muted = m; this.apply(); }
}
export const audio = new AudioManager();
