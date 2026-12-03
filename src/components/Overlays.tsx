import {useEffect, useRef} from 'react';
import {CHAPTERS} from '../animations/ChapterAnimations';
import {useStore, Quality} from '../app/store';
import {click} from '../audio/SoundEffects';
import {canSpeak} from './Captions';
import {leaveFs, startDirector, stopDirector, toggleTour, togglePresenter} from '../app/modes';
import {setQuality} from '../app/quality';
export const TOUR_MS = 16000, TOUR_NARRATED_MS = 22000;
const SHORTCUTS: [string, string][] = [['← / →', 'Previous / next chapter'], ['C', 'Open the chapter index'], ['E', 'Open the data explorer'], ['D', 'Director’s Mode: a hands-free narrated documentary'], ['P', 'Play or pause the guided story'], ['H', 'Presentation mode (hides controls, full screen)'], ['T', 'Show or hide captions'], ['V', 'Turn spoken narration on or off'], ['?', 'Show this help'], ['Esc', 'Close a panel or leave Director / presentation mode'], ['Drag · scroll', 'Orbit and zoom the 3D scene']];
export function Toolbar() {
  const {menu, tour, presenter, captions, narrate, director, set} = useStore();
  return (<div className="hud toolbar">
    <button aria-expanded={menu} aria-haspopup="dialog" onClick={() => { click(); set({menu: true, tour: false}); }}>☰<span className="lbl"> Chapters</span></button>
    <button aria-pressed={tour} onClick={() => { click(); toggleTour(); }}>{tour ? '❚❚' : '▶'}<span className="lbl">{tour ? ' Pause story' : ' Play story'}</span></button>
    <button className="director-btn" aria-pressed={director} onClick={() => { click(); if (director) stopDirector(); else startDirector(); }}>◉<span className="lbl"> Director</span></button>
    <button onClick={() => { click(); set({explorer: true, tour: false}); }}>◇<span className="lbl"> Explore</span></button>
    <button aria-pressed={presenter} aria-label="Presentation mode" title="Presentation mode (H)" onClick={() => { click(); togglePresenter(); }}>▣</button>
    <button aria-pressed={captions} aria-label="Captions" title="Captions (T)" onClick={() => { click(); set({captions: !captions}); }}>CC</button>
    {canSpeak() && <button aria-pressed={narrate} aria-label="Spoken narration" title="Narration (V)" onClick={() => { click(); set({narrate: !narrate, captions: !narrate ? true : captions}); }}>♪</button>}
    <button aria-label="Help and settings" title="Help (?)" onClick={() => { click(); set({help: true}); }}>?</button>
  </div>);
}
function Dialog({label, onClose, children}: {label: string; onClose: () => void; children: React.ReactNode}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null, el = ref.current!;
    el.querySelector<HTMLElement>('button')?.focus();
    const trap = (e: KeyboardEvent) => { if (e.key !== 'Tab') return; const f = Array.from(el.querySelectorAll<HTMLElement>('button,[href],input,select')).filter((n) => !n.hasAttribute('disabled')); if (!f.length) return; const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } };
    el.addEventListener('keydown', trap); return () => { el.removeEventListener('keydown', trap); prev?.focus?.(); };
  }, []);
  return (<div className="modal-wrap" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><div className="modal" role="dialog" aria-modal="true" aria-label={label} ref={ref}>{children}</div></div>);
}
export default function Overlays() {
  const {menu, help, tour, presenter, captions, narrate, director, quality, chapter, started, set, goTo} = useStore();
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null, tag = t?.tagName?.toLowerCase() || '';
      if (t?.isContentEditable || ['input', 'textarea', 'select'].includes(tag) || e.ctrlKey || e.metaKey || e.altKey) return;
      const s = useStore.getState(); if (!s.started) return;
      if (e.key === 'Escape') { if (s.explorer) return; if (s.menu || s.help) set({menu: false, help: false}); else if (s.director) stopDirector(); else if (s.presenter) { set({presenter: false}); leaveFs(); } return; }
      if (s.explorer) return;
      const key = e.key.toLowerCase();
      if (key === 'c') set({menu: !s.menu, help: false, tour: false});
      else if (e.key === '?') set({help: !s.help, menu: false});
      else if (key === 'p') toggleTour();
      else if (key === 'h') togglePresenter();
      else if (key === 'd') { if (s.director) stopDirector(); else startDirector(); }
      else if (key === 'e') set({explorer: true, tour: false, menu: false, help: false});
      else if (key === 't') set({captions: !s.captions});
      else if (key === 'v' && canSpeak()) set({narrate: !s.narrate, captions: !s.narrate ? true : s.captions});
    };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [set]);
  useEffect(() => {
    const fs = () => { if (document.fullscreenElement) return; const s = useStore.getState(); if (s.director) stopDirector(); else if (s.presenter) set({presenter: false}); };
    document.addEventListener('fullscreenchange', fs); return () => document.removeEventListener('fullscreenchange', fs);
  }, [set]);
  useEffect(() => {
    const b = document.body.classList; b.toggle('presenting', presenter); b.toggle('captions-on', captions); b.toggle('directing', director);
    return () => { b.remove('presenting'); b.remove('captions-on'); b.remove('directing'); };
  }, [presenter, captions, director]);
  const dwell = narrate ? TOUR_NARRATED_MS : TOUR_MS;
  useEffect(() => {
    if (!started || !tour || menu || help) return;
    const t = window.setTimeout(() => { if (chapter >= CHAPTERS.length - 1) set({tour: false}); else goTo(chapter + 1); }, dwell);
    return () => window.clearTimeout(t);
  }, [tour, chapter, menu, help, started, dwell, set, goTo]);
  const acts: [string, number[]][] = [['Prologue', [0]], ['Act I · People & place', [1, 2, 3, 4, 5, 6]], ['Act II · Lives & livelihoods', [7, 8, 9, 10, 11]], ['Act III · Inclusion & the future', [12, 13, 14, 15]]];
  const qs: [Quality, string][] = [['auto', 'Auto'], ['high', 'High'], ['low', 'Low (faster)']];
  return (<>
    {tour && !menu && !help && <div className="tour-bar" key={chapter + '-' + dwell} style={{animationDuration: dwell + 'ms'}} aria-hidden="true" />}
    {(presenter || director) && <button className="exit-present" onClick={() => { if (director) stopDirector(); else { set({presenter: false}); leaveFs(); } }}>{director ? 'Stop Director' : 'Exit presentation'} · Esc</button>}
    {menu && <Dialog label="Chapter index" onClose={() => set({menu: false})}>
      <header><div><span className="eyebrow">Chapter index</span><h2>Nepal’s demographic story</h2></div><button className="close" aria-label="Close chapter index" onClick={() => set({menu: false})}>×</button></header>
      <div className="menu-grid">{acts.map(([name, ids]) => <section key={name}><h3>{name}</h3>{ids.map((i) => <button key={i} className={'chap' + (i === chapter ? ' on' : '')} aria-current={i === chapter ? 'step' : undefined} onClick={() => { click(); goTo(i); set({menu: false}); }}><b>{i === 0 ? '·' : String(i).padStart(2, '0')}</b><span>{CHAPTERS[i].title}</span></button>)}</section>)}</div>
    </Dialog>}
    {help && <Dialog label="Help and settings" onClose={() => set({help: false})}>
      <header><div><span className="eyebrow">Help & settings</span><h2>Keyboard, mouse and graphics</h2></div><button className="close" aria-label="Close help" onClick={() => set({help: false})}>×</button></header>
      <dl className="keys">{SHORTCUTS.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      <div className="quality" role="group" aria-label="Graphics quality"><span>Graphics quality</span>{qs.map(([k, l]) => <button key={k} aria-pressed={quality === k} className={quality === k ? 'on' : ''} onClick={() => { click(); setQuality(k); }}>{l}</button>)}</div>
      <p className="modal-note">Low quality turns off shadows, sparkles and heavy post-processing and lowers resolution. In chapters 4–5 and 7–13, use the Chart and Quiz buttons at the bottom right. Quiz answers are kept for this visit only.</p>
    </Dialog>}
  </>);
}
