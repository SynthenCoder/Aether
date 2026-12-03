import {lazy, Suspense, useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {CHAPTERS} from '../animations/ChapterAnimations';
import {flash} from '../animations/Transitions';
import {useStore} from './store';
import {audio} from '../audio/AudioManager';
import {click, pulse, whoosh} from '../audio/SoundEffects';
import ChapterTitle from '../components/ChapterTitle';
import MinimalLabels from '../components/MinimalLabels';
import InteractiveLegend from '../components/InteractiveLegend';
import Navigation from '../components/Navigation';
import DTMCurve from '../scenes/03-Age-DTM/DTMCurve';
import sources from '../data/sources.json';
import DistrictExplorer from '../components/DistrictExplorer';
import ChapterPanel from '../components/ChapterPanel';
import Overlays, {Toolbar} from '../components/Overlays';
import Captions from '../components/Captions';
import Intro from '../components/Intro';
import Transitions from '../components/Transitions';
import Assumptions from '../components/Assumptions';
import Refs from '../components/Refs';
const Explorer = lazy(() => import('../explorer/Explorer'));
import {ACCENTS} from '../animations/ChapterExtras';
export default function Presentation() {
  const {chapter, mode, year, started, refs, explorer, set, goTo} = useStore(), fl = useRef<HTMLDivElement>(null), first = useRef(true);
  const [districtsOpen,setDistrictsOpen] = useState(false);
  const introTween = useRef<gsap.core.Tween | null>(null);
  useEffect(() => { if (first.current) { first.current = false; return; } flash(fl.current); whoosh(); const timer = window.setTimeout(pulse, 900); return () => window.clearTimeout(timer); }, [chapter]);
  useEffect(() => { setDistrictsOpen(false); }, [chapter]);
  useEffect(() => { document.documentElement.style.setProperty('--a', ACCENTS[chapter] ?? '#5ee1ff'); audio.setScene(chapter); }, [chapter]);
  useEffect(() => { const k = (e: KeyboardEvent) => { const target = e.target as HTMLElement | null; const tag = target?.tagName?.toLowerCase(); if (target?.isContentEditable || ['input','textarea','select','button'].includes(tag || '')) return; if (districtsOpen || useStore.getState().refs || useStore.getState().menu || useStore.getState().help || useStore.getState().explorer) { if (e.key === 'Escape') { setDistrictsOpen(false); set({refs:false,menu:false,help:false}); } return; } if (!useStore.getState().started) return; const c = useStore.getState().chapter; if (e.key === 'ArrowRight') { e.preventDefault(); goTo(c + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(c - 1); } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [districtsOpen, set, goTo]);
  useEffect(() => () => { introTween.current?.kill(); }, []);
  const enter = () => { audio.init(); set({started: true}); introTween.current?.kill(); introTween.current = gsap.delayedCall(2.6, () => { if (useStore.getState().chapter === 0) goTo(1); }); };
  const c = CHAPTERS[chapter];
  if (!started) return <Intro onEnter={enter} />;
  const cur = c.control ? String(c.control.key === 'mode' ? mode : year) : '';
  return (<>
    <div className="grain" aria-hidden="true" /><div className="progress" aria-hidden="true" style={{width: chapter / (CHAPTERS.length - 1) * 100 + '%'}} /><div className="flash" ref={fl} /><ChapterTitle /><Toolbar /><Overlays /><Captions /><Transitions /><MinimalLabels /><InteractiveLegend /><Navigation />
    {chapter === 2 && <div className="hud district-launch"><button onClick={() => setDistrictsOpen(true)}>Explore all 77 districts ↗</button></div>}
    {districtsOpen && <DistrictExplorer onClose={() => setDistrictsOpen(false)} />}
    {c.control && <div className="hud ctl">{c.control.options.map(([k, l]) => <button key={k} className={String(k) === cur ? 'on' : ''} onClick={() => { click(); set(c.control!.key === 'mode' ? {mode: String(k)} : {year: +k}); }}>{l}</button>)}</div>}
    {chapter === 3 && <><DTMCurve /><div className="hud gender-legend" aria-label="Population pyramid gender colours"><span><i className="female" />Female</span><span><i className="male" />Male</span></div></>}
    {chapter === 14 && year > 2021 && <div className="hud badge">SCENARIO · ILLUSTRATIVE</div>}
    {c.message && <div className="hud msg">{c.message}</div>}<ChapterPanel />
    {chapter === 15 && <div className="hud end-credits"><small>Directed by</small><b>Bhattarai Sarthak</b><small>Assisted by</small><span>Luliia · Noha · Nikita · Aashish</span></div>}
    {chapter === 15 && <div className="hud ctl source-launch"><button onClick={() => set({refs: true})}>Sources & data notes</button></div>}
    {chapter === 14 && <Assumptions />}
    {refs && <Refs onClose={() => set({refs: false})} />}
    {explorer && <Suspense fallback={<div className="hud loading">Loading explorer…</div>}><Explorer /></Suspense>}
  </>);
}
