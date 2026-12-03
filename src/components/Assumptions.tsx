import {useState} from 'react';
import A from '../data/projection-assumptions.json';
import {LINKS} from '../data/links';
import {click} from '../audio/SoundEffects';
/** Chapter 14: click-to-open card explaining what the UN medium-variant scenario assumes. */
export default function Assumptions() {
  const [open, setOpen] = useState(false), a = A as any;
  return (<>
    <div className="hud dock high"><button aria-pressed={open} className={open ? 'on' : ''} onClick={() => { click(); setOpen(!open); }}>Assumptions</button></div>
    {open && <div className="hud cards high"><section className="card" aria-label="Projection assumptions">
      <span className="eyebrow">Projection assumptions</span>
      <p className="lead">{a.source}</p>
      <ul className="plain"><li>Population: <b>{a.totalsMillion['2030']}M</b> in 2030, <b>{a.totalsMillion['2050']}M</b> in 2050 (census 2021: 29.16M).</li><li>Fertility keeps falling gradually: <b>{a.tfr['2030']}</b> births per woman in 2030, <b>{a.tfr['2050']}</b> in 2050.</li><li>Aged 0–14: <b>{a.ageShare['2030']['0-14']}%</b> in 2030, about <b>{a.ageShare['2048']['0-14']}%</b> by 2048. Aged 65+: <b>{a.ageShare['2030']['65+']}%</b> rising to about <b>{a.ageShare['2048']['65+']}%</b>.</li></ul>
      <ul className="plain small">{a.caveats.map((c: string) => <li key={c}>{c}</li>)}</ul>
      <p className="src"><a href={LINKS.wpp.url} target="_blank" rel="noopener noreferrer">{LINKS.wpp.label} ↗</a> · <a href={LINKS.wpp2050.url} target="_blank" rel="noopener noreferrer">Nepal medium-variant tables ↗</a></p>
    </section></div>}
  </>);
}
