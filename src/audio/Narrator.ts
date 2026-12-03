import {NARRATION, RECORDED} from '../animations/Narration';
import {audio} from './AudioManager';
/** Plays one chapter's narration and reports the word being spoken so subtitles can follow along.
 *  Order of preference: a recorded file at /audio/narration/chNN.mp3, then browser speech synthesis, then a timed read-through. */
export type NarrHandlers = {onWord: (i: number) => void; onEnd: () => void};
const WPM = 150;
export const wordStarts = (text: string) => { const out: number[] = [], re = /\S+/g; let m: RegExpExecArray | null; while ((m = re.exec(text))) out.push(m.index); return out; };
export const wordIndexAt = (starts: number[], charIndex: number) => { let i = 0; while (i + 1 < starts.length && starts[i + 1] <= charIndex) i++; return i; };
function pickVoice(): SpeechSynthesisVoice | undefined {
  const vs = window.speechSynthesis.getVoices(); if (!vs.length) return undefined;
  const score = (v: SpeechSynthesisVoice) => { if (!/^en/i.test(v.lang)) return -1; let s = 10; if (/natural|neural|premium|enhanced/i.test(v.name)) s += 8; if (/google|microsoft|apple/i.test(v.name)) s += 2; if (/en-(IN|GB)/i.test(v.lang)) s += 3; if (/daniel|sonia|ryan|libby|samantha|karen|rishi|veena/i.test(v.name)) s += 3; if (v.localService) s += 1; return s; };
  return vs.map((v) => [v, score(v)] as const).filter(([, s]) => s >= 0).sort((a, b) => b[1] - a[1])[0]?.[0];
}
class Narrator {
  speechOK = typeof window !== 'undefined' && 'speechSynthesis' in window;
  rate = 0.95; private token = 0; private timers: number[] = []; private el: HTMLAudioElement | null = null;
  private clear() { this.timers.forEach((t) => { window.clearTimeout(t); window.clearInterval(t); }); this.timers = []; }
  stop() { this.token++; this.clear(); if (this.el) { this.el.pause(); this.el = null; } if (this.speechOK) { try { window.speechSynthesis.cancel(); } catch { /* ignore */ } } audio.duck(false); }
  estimateMs(text: string) { return Math.round(text.split(/\s+/).length / (WPM * this.rate) * 60000) + 800; }
  async play(chapter: number, h: NarrHandlers, speak: boolean) {
    this.stop(); const t = this.token, text = NARRATION[chapter] ?? '';
    if (!text) { h.onEnd(); return; }
    const starts = wordStarts(text), n = starts.length, live = () => t === this.token;
    const finish = () => { if (!live()) return; this.clear(); audio.duck(false); h.onEnd(); };
    const timed = (ms: number) => { const t0 = performance.now(); this.timers.push(window.setInterval(() => { if (live()) h.onWord(Math.min(n - 1, Math.floor((performance.now() - t0) / ms * n))); }, 120)); this.timers.push(window.setTimeout(finish, ms)); };
    audio.duck(true);
    if (!speak) { timed(this.estimateMs(text)); return; }
    const tts = () => {
      if (!live()) return;
      if (!this.speechOK) { timed(this.estimateMs(text)); return; }
      const synth = window.speechSynthesis; synth.cancel();
      const u = new SpeechSynthesisUtterance(text), v = pickVoice(); u.rate = this.rate; u.lang = 'en-US'; if (v) { u.voice = v; u.lang = v.lang; }
      let gotBoundary = false;
      u.onboundary = (e) => { if (!live()) return; gotBoundary = true; h.onWord(wordIndexAt(starts, e.charIndex)); };
      u.onend = finish;
      u.onerror = () => { if (!live()) return; this.clear(); timed(this.estimateMs(text)); };
      synth.speak(u);
      this.timers.push(window.setTimeout(() => { if (!live() || gotBoundary) return; const t0 = performance.now(), ms = this.estimateMs(text); const iv = window.setInterval(() => { if (!live() || gotBoundary) { window.clearInterval(iv); return; } h.onWord(Math.min(n - 1, Math.floor((performance.now() - t0) / ms * n))); }, 120); this.timers.push(iv); }, 1200));
    };
    if (RECORDED.includes(chapter)) {
      const el = new Audio(`/audio/narration/ch${String(chapter).padStart(2, '0')}.mp3`); this.el = el;
      el.onended = finish; el.onerror = () => { if (!live()) return; this.el = null; this.clear(); tts(); };
      this.timers.push(window.setInterval(() => { if (live() && el.duration) h.onWord(Math.min(n - 1, Math.floor(el.currentTime / el.duration * n))); }, 120));
      try { await el.play(); return; } catch { if (!live()) return; this.clear(); this.el = null; }
    }
    tts();
  }
}
export const narrator = new Narrator();
