import {useEffect} from 'react';
import {NARRATION} from '../animations/Narration';
import {useStore} from '../app/store';
export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;
/** Subtitle line for the current chapter, with optional spoken narration (browser speech synthesis). */
export default function Captions() {
  const {chapter, captions, narrate, started} = useStore(), line = NARRATION[chapter];
  useEffect(() => {
    if (!started || !narrate || !canSpeak() || !line) return;
    const synth = window.speechSynthesis; synth.cancel();
    const u = new SpeechSynthesisUtterance(line); u.rate = 0.95; u.lang = 'en-US'; synth.speak(u);
    return () => synth.cancel();
  }, [chapter, narrate, started, line]);
  if (!captions || !line) return null;
  return <p className="hud captions" key={chapter} role="status" aria-live="polite">{line}</p>;
}
