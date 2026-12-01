import {audio} from './AudioManager';
export function blip(freq = 660, dur = 0.12, vol = 0.12) {
  const c = audio.ctx; if (!c || audio.muted) return;
  const o = c.createOscillator(), g = c.createGain(); o.frequency.value = freq; g.gain.setValueAtTime(vol, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur); o.connect(g); g.connect(audio.master!); o.start(); o.stop(c.currentTime + dur);
}
export const hover = () => blip(880, 0.08, 0.06);
export const click = () => blip(520 + Math.random() * 300);
export const pulse = () => { blip(220, 0.4, 0.1); setTimeout(() => blip(330, 0.3, 0.06), 90); };
let whooshBuffer: AudioBuffer | null = null;
let whooshContext: AudioContext | null = null;
export function whoosh() {
  const c = audio.ctx; if (!c || audio.muted) return;
  if (!whooshBuffer || whooshContext !== c) {
    whooshBuffer = c.createBuffer(1, Math.floor(c.sampleRate * 1.2), c.sampleRate);
    const data = whooshBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / data.length);
    whooshContext = c;
  }
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = whooshBuffer; f.type = 'bandpass';
  f.frequency.setValueAtTime(300, c.currentTime); f.frequency.exponentialRampToValueAtTime(2500, c.currentTime + 1); g.gain.value = 0.12;
  s.connect(f); f.connect(g); g.connect(audio.master!); s.start();
}
