import {CHAPTERS} from '../animations/ChapterAnimations';
import {useStore} from '../app/store';
import {audio} from '../audio/AudioManager';
import {click} from '../audio/SoundEffects';
import {useState} from 'react';
export default function Navigation() {
  const {chapter, goTo} = useStore(), [mute, setMute] = useState(false), [vol, setVol] = useState(0.5);
  return (<>
    <div className="hud nav"><button aria-label="Previous chapter" onClick={() => goTo(chapter - 1)}>‹</button>
      {CHAPTERS.map((c, i) => <button key={i} title={c.title} aria-label={`Go to ${c.title}`} aria-current={i === chapter ? 'step' : undefined} className={'dot' + (i === chapter ? ' on' : '')} onClick={() => goTo(i)} />)}
      <button aria-label="Next chapter" onClick={() => goTo(chapter + 1)}>›</button></div>
    <div className="hud audio">
      <button aria-label="Toggle fullscreen" title="Toggle fullscreen" onClick={() => { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }}>⛶</button>
      <button aria-label={mute ? "Unmute audio" : "Mute audio"} onClick={() => { const m = !mute; setMute(m); audio.setMuted(m); click(); }}>{mute ? '🔇' : '🔊'}</button>
      <input aria-label="Volume" type="range" min="0" max="1" step=".05" value={vol} onChange={(e) => { setVol(+e.target.value); audio.setVolume(+e.target.value); }} />
    </div></>);
}
