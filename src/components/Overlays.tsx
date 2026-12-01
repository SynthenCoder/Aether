import {useEffect, useRef} from 'react';
import {CHAPTERS} from '../animations/ChapterAnimations';
import {useStore} from '../app/store';
import {click} from '../audio/SoundEffects';
export const TOUR_MS = 16000;
const SHORTCUTS: [string, string][] = [['← / →', 'Previous / next chapter'], ['C', 'Open the chapter index'], ['P', 'Play or pause the guided story'], ['?', 'Show this help'], ['Esc', 'Close any open panel'], ['Drag · scroll', 'Orbit and zoom the 3D scene']];
export function Toolbar() {
  const {menu, tour, chapter, set, goTo} = useStore();
  return (<div className="hud toolbar">
    <button aria-expanded={menu} aria-haspopup="dialog" onClick={() => { click(); set({menu: true, tour: false}); }}>☰<span className="lbl"> Chapters</span></button>
    <button aria-pressed={tour} onClick={() => { click(); if (!tour && chapter >= CHAPTERS.length - 1) goTo(1); set({tour: !tour}); }}>{tour ? '❚❚' : '▶'}<span className="lbl">{tour ? ' Pause story' : ' Play story'}</span></button>
    <button aria-label="Keyboard shortcuts" onClick={() => { click(); set({help: true}); }}>?</button>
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
  const {menu, help, tour, chapter, started, set, goTo} = useStore();
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null, tag = t?.tagName?.toLowerCase() || '';
      if (t?.isContentEditable || ['input', 'textarea', 'select'].includes(tag) || e.ctrlKey || e.metaKey || e.altKey) return;
      const s = useStore.getState(); if (!s.started) return;
      if (e.key === 'Escape') { if (s.menu || s.help) set({menu: false, help: false}); return; }
      if (e.key === 'c' || e.key === 'C') set({menu: !s.menu, help: false, tour: false});
      else if (e.key === '?') set({help: !s.help, menu: false});
      else if (e.key === 'p' || e.key === 'P') { if (!s.tour && s.chapter >= CHAPTERS.length - 1) goTo(1); set({tour: !s.tour, menu: false, help: false}); }
    };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [set, goTo]);
  useEffect(() => {
    if (!started || !tour || menu || help) return;
    const t = window.setTimeout(() => { if (chapter >= CHAPTERS.length - 1) set({tour: false}); else goTo(chapter + 1); }, TOUR_MS);
    return () => window.clearTimeout(t);
  }, [tour, chapter, menu, help, started, set, goTo]);
  const acts: [string, number[]][] = [['Prologue', [0]], ['Act I · People & place', [1, 2, 3, 4, 5, 6]], ['Act II · Lives & livelihoods', [7, 8, 9, 10, 11]], ['Act III · Inclusion & the future', [12, 13, 14, 15]]];
  return (<>
    {tour && !menu && !help && <div className="tour-bar" key={chapter} style={{animationDuration: TOUR_MS + 'ms'}} aria-hidden="true" />}
    {menu && <Dialog label="Chapter index" onClose={() => set({menu: false})}>
      <header><div><span className="eyebrow">Chapter index</span><h2>Nepal’s demographic story</h2></div><button className="close" aria-label="Close chapter index" onClick={() => set({menu: false})}>×</button></header>
      <div className="menu-grid">{acts.map(([name, ids]) => <section key={name}><h3>{name}</h3>{ids.map((i) => <button key={i} className={'chap' + (i === chapter ? ' on' : '')} aria-current={i === chapter ? 'step' : undefined} onClick={() => { click(); goTo(i); set({menu: false}); }}><b>{i === 0 ? '·' : String(i).padStart(2, '0')}</b><span>{CHAPTERS[i].title}</span></button>)}</section>)}</div>
    </Dialog>}
    {help && <Dialog label="Keyboard shortcuts" onClose={() => set({help: false})}>
      <header><div><span className="eyebrow">Help</span><h2>Keyboard & mouse</h2></div><button className="close" aria-label="Close help" onClick={() => set({help: false})}>×</button></header>
      <dl className="keys">{SHORTCUTS.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      <p className="modal-note">In chapters 4–5 and 7–13, use the Chart and Quiz buttons at the bottom right. While a quiz is unanswered the data is blurred. Quiz answers are kept for this visit only.</p>
    </Dialog>}
  </>);
}
