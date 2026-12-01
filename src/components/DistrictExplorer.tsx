import {useEffect, useMemo, useRef, useState} from 'react';
import catalog from '../data/district-catalog.json';
import provinces from '../data/provinces.json';
type District = {name:string; province:string; population2021:null; geometry:string};
export default function DistrictExplorer({onClose}:{onClose:()=>void}) {
  const [query,setQuery]=useState(''); const [province,setProvince]=useState('All provinces');
  const panel = useRef<HTMLElement>(null);
  const closeRef = useRef(onClose); closeRef.current = onClose;
  useEffect(() => { const el=panel.current; const first=el?.querySelector<HTMLElement>('button,input,select'); first?.focus(); const key=(e:KeyboardEvent)=>{ if(e.key==='Escape'){e.stopPropagation();closeRef.current();return;} if(e.key!=='Tab'||!el)return; const list=el.querySelectorAll<HTMLElement>('button,input,select,[tabindex]:not([tabindex="-1"])'); const nodes:HTMLElement[]=[]; list.forEach(n=>{if(!n.hasAttribute('disabled'))nodes.push(n);}); if(!nodes.length)return; const a=nodes[0],z=nodes[nodes.length-1]; if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();} else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();} }; document.addEventListener('keydown',key); return()=>document.removeEventListener('keydown',key); },[]);
  const rows=useMemo(()=> (catalog as District[]).filter(d => (province==='All provinces'||d.province===province) && (d.name.toLowerCase().includes(query.toLowerCase())||d.province.toLowerCase().includes(query.toLowerCase()))),[query,province]);
  return <section ref={panel} className="district-panel" role="dialog" aria-modal="true" aria-label="District explorer">
    <header><div><span className="eyebrow">GEOGRAPHIC INDEX</span><h2>Explore Nepal’s districts</h2><p>Browse districts by province. Population values and exact boundaries are intentionally not fabricated.</p></div><button className="close" onClick={onClose} aria-label="Close district explorer">×</button></header>
    <div className="district-tools"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search district or province…" aria-label="Search districts"/><select value={province} onChange={e=>setProvince(e.target.value)} aria-label="Filter by province"><option>All provinces</option>{provinces.map(p=><option key={p.name}>{p.name}</option>)}</select></div>
    <div className="district-count">{rows.length} of {catalog.length} districts</div><div className="district-list">{rows.length === 0 ? <p className="district-empty">No districts match that search. Try another name or province.</p> : rows.map(d=><article key={d.name}><b>{d.name}</b><span>{d.province}</span><small>2021 population: awaiting verified district table</small></article>)}</div>
    <footer>District names are provided as an index only. This is not a boundary-accurate district map.</footer>
  </section>;
}
