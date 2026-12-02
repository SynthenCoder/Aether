import {useEffect, useRef, useState} from 'react';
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
import {ACCENTS} from '../animations/ChapterExtras';
export default function Presentation() {
  const {chapter, mode, year, started, refs, set, goTo} = useStore(), fl = useRef<HTMLDivElement>(null), first = useRef(true);
  const [districtsOpen,setDistrictsOpen] = useState(false);
  const introTween = useRef<gsap.core.Tween | null>(null);
  useEffect(() => { if (first.current) { first.current = false; return; } flash(fl.current); whoosh(); const timer = window.setTimeout(pulse, 900); return () => window.clearTimeout(timer); }, [chapter]);
  useEffect(() => { setDistrictsOpen(false); }, [chapter]);
  useEffect(() => { document.documentElement.style.setProperty('--a', ACCENTS[chapter] ?? '#5ee1ff'); }, [chapter]);
  useEffect(() => { const k = (e: KeyboardEvent) => { const target = e.target as HTMLElement | null; const tag = target?.tagName?.toLowerCase(); if (target?.isContentEditable || ['input','textarea','select','button'].includes(tag || '')) return; if (districtsOpen || useStore.getState().refs || useStore.getState().menu || useStore.getState().help) { if (e.key === 'Escape') { setDistrictsOpen(false); set({refs:false,menu:false,help:false}); } return; } if (!useStore.getState().started) return; const c = useStore.getState().chapter; if (e.key === 'ArrowRight') { e.preventDefault(); goTo(c + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(c - 1); } }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [districtsOpen, set, goTo]);
  useEffect(() => () => { introTween.current?.kill(); }, []);
  const enter = () => { audio.init(); set({started: true}); introTween.current?.kill(); introTween.current = gsap.delayedCall(2.6, () => { if (useStore.getState().chapter === 0) goTo(1); }); };
  const c = CHAPTERS[chapter];
  if (!started) return (<div className="intro"><div className="intro-stars" aria-hidden="true" /><p>An interactive atlas</p><h1>NEPAL</h1><p>Population · Distribution · Future</p><button className="enter" onClick={enter}>Enter · sound on</button><p className="intro-meta">15 chapters · 3 acts · 77 districts</p><p className="intro-keys">← → navigate · C chapters · P play story · ? help</p>
    <div className="credits" aria-label="Credits"><span className="c-label">Directed by</span><b className="c-name">Bhattarai Sarthak</b><span className="c-rule" aria-hidden="true" /><span className="c-label">Assisted by</span><div className="c-team">{['Lulia','Noha','Nikita','Aashish'].map((n) => <span key={n}>{n}</span>)}</div></div></div>);
  const cur = c.control ? String(c.control.key === 'mode' ? mode : year) : '';
  return (<>
    <div className="grain" aria-hidden="true" /><div className="progress" aria-hidden="true" style={{width: chapter / (CHAPTERS.length - 1) * 100 + '%'}} /><div className="flash" ref={fl} /><ChapterTitle /><Toolbar /><Overlays /><Captions /><MinimalLabels /><InteractiveLegend /><Navigation />
    {chapter === 2 && <div className="hud district-launch"><button onClick={() => setDistrictsOpen(true)}>Explore all 77 districts ↗</button></div>}
    {districtsOpen && <DistrictExplorer onClose={() => setDistrictsOpen(false)} />}
    {c.control && <div className="hud ctl">{c.control.options.map(([k, l]) => <button key={k} className={String(k) === cur ? 'on' : ''} onClick={() => { click(); set(c.control!.key === 'mode' ? {mode: String(k)} : {year: +k}); }}>{l}</button>)}</div>}
    {chapter === 3 && <><DTMCurve /><div className="hud gender-legend" aria-label="Population pyramid gender colours"><span><i className="female" />Female</span><span><i className="male" />Male</span></div></>}
    {chapter === 14 && year > 2021 && <div className="hud badge">SCENARIO · ILLUSTRATIVE</div>}
    {c.message && <div className="hud msg">{c.message}</div>}<ChapterPanel />
    {chapter === 15 && <div className="hud end-credits"><small>Directed by</small><b>Bhattarai Sarthak</b><small>Assisted by</small><span>Lulia · Noha · Nikita · Aashish</span></div>}
    {chapter === 15 && <div className="hud ctl source-launch"><button onClick={() => set({refs: true})}>Sources & data notes</button></div>}
    {refs && <div className="refs"><button onClick={() => set({refs: false})}>Close</button><p className="refs-credit">Directed by <b>Bhattarai Sarthak</b> · Assisted by Lulia, Noha, Nikita and Aashish</p><p><b>References</b></p>{sources.map((s) => <div key={s}>{s}</div>)}<p>Approximate figures are marked ≈. The age pyramid is schematic; 2030/2050 values in the supplied data are approximate; migration flows are qualitative. Chapter facts cite their reference year and source; the 3D scenes are conceptual (the Nepal Through Time bars follow the census series). Labour figures are 2017/18 survey estimates and fertility figures are NDHS 2022 survey estimates, not census counts.</p></div>}
  </>);
}
