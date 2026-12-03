import {useState} from 'react';
import {audio} from '../audio/AudioManager';
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** The Nepal peaks mark: two mountains, a sun and a horizon line. */
export function Logo({size = 72}: {size?: number}) {
  return <svg className="logo" width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Nepal atlas logo">
    <circle cx="47" cy="15" r="5.5" fill="none" stroke="var(--a)" strokeWidth="1.6" className="l-sun" />
    <polyline points="5,50 24,17 34,35 42,25 59,50" fill="none" stroke="#e2b95f" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" className="l-peak" />
    <line x1="5" y1="55" x2="59" y2="55" stroke="rgba(255,255,255,.5)" strokeWidth="1.2" className="l-base" />
  </svg>;
}
/** Cinematic title sequence. Clicking Enter starts audio, then the curtain lifts into the story. */
export default function Intro({onEnter}: {onEnter: () => void}) {
  const [leaving, setLeaving] = useState(false);
  const go = () => { if (leaving) return; audio.init(); setLeaving(true); window.setTimeout(onEnter, reduced() ? 0 : 1100); };
  return (<div className={'intro cine' + (leaving ? ' leaving' : '')}>
    <div className="intro-stars" aria-hidden="true" /><div className="intro-beam" aria-hidden="true" /><div className="bar top" aria-hidden="true" /><div className="bar bottom" aria-hidden="true" />
    <Logo />
    <p className="intro-kicker">An interactive atlas</p>
    <h1 aria-label="Nepal">{'NEPAL'.split('').map((c, i) => <span key={i} aria-hidden="true" style={{animationDelay: 0.7 + i * 0.13 + 's'}}>{c}</span>)}</h1>
    <p className="intro-sub">Population · Distribution · Future</p>
    <button className="enter" autoFocus onClick={go}>Enter · sound on</button>
    <p className="intro-meta">15 chapters · 3 acts · 77 districts · Census 2021</p>
    <p className="intro-keys">← → navigate · C chapters · E explore · D director · ? help</p>
    <div className="credits" aria-label="Credits"><span className="c-label">Directed by</span><b className="c-name">Bhattarai Sarthak</b><span className="c-rule" aria-hidden="true" /><span className="c-label">Assisted by</span><div className="c-team">{['Luliia', 'Noha', 'Nikita', 'Aashish'].map((n) => <span key={n}>{n}</span>)}</div></div>
  </div>);
}
