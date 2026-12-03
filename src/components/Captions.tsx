import {useEffect, useMemo} from 'react';
import {NARRATION} from '../animations/Narration';
import {useStore} from '../app/store';
import {narrator} from '../audio/Narrator';
import {stopDirector} from '../app/modes';
export const canSpeak = () => narrator.speechOK;
/** Drives narration and shows subtitles whose current word is highlighted. Also advances Director's Mode when a narration ends. */
export default function Captions() {
  const {chapter, captions, narrate, director, started, wordIndex, set} = useStore(), line = NARRATION[chapter] ?? '';
  const words = useMemo(() => line.split(/\s+/).filter(Boolean), [line]);
  useEffect(() => {
    if (!started) return;
    if (!narrate && !director) { narrator.stop(); set({wordIndex: -1}); return; }
    let advance = 0;
    narrator.play(chapter, {
      onWord: (i) => set({wordIndex: i}),
      onEnd: () => {
        set({wordIndex: -1});
        if (!useStore.getState().director) return;
        advance = window.setTimeout(() => { const s = useStore.getState(); if (!s.director) return; if (s.chapter >= NARRATION.length - 1) stopDirector(); else s.goTo(s.chapter + 1); }, s_chapterPause(chapter));
      },
    }, narrate || director);
    return () => { window.clearTimeout(advance); narrator.stop(); };
  }, [chapter, narrate, director, started, set]);
  if (!captions || !line) return null;
  return <p className="hud captions" key={chapter} role="status" aria-live="off" aria-label={line}>{words.map((w, i) => <span key={i} className={i === wordIndex ? 'now' : i < wordIndex ? 'said' : ''}>{w} </span>)}</p>;
}
const s_chapterPause = (chapter: number) => (chapter >= NARRATION.length - 1 ? 4500 : 1800);
