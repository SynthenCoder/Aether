import {useEffect, useMemo, useRef, useState} from 'react';
import catalog from '../data/district-catalog.json';
import provinces from '../data/provinces.json';
type District = {name: string; province: string; population2021: number; geometry: string; censusTableName?: string};
type Sort = 'name' | 'high' | 'low';
const all = catalog as District[], maxPop = Math.max(...all.map((d) => d.population2021));
const rank = new Map(all.slice().sort((a, b) => b.population2021 - a.population2021).map((d, i) => [d.name, i + 1]));
const provPop = new Map(provinces.map((p) => [p.name, p.pop]));
export default function DistrictExplorer({onClose}: {onClose: () => void}) {
  const [query, setQuery] = useState(''), [province, setProvince] = useState('All provinces'), [sort, setSort] = useState<Sort>('name');
  const panel = useRef<HTMLElement>(null), closeRef = useRef(onClose); closeRef.current = onClose;
  useEffect(() => { const el = panel.current; const first = el?.querySelector<HTMLElement>('button,input,select'); first?.focus(); const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); closeRef.current(); return; } if (e.key !== 'Tab' || !el) return; const list = el.querySelectorAll<HTMLElement>('button,input,select,[tabindex]:not([tabindex="-1"])'); const nodes: HTMLElement[] = []; list.forEach((n) => { if (!n.hasAttribute('disabled')) nodes.push(n); }); if (!nodes.length) return; const a = nodes[0], z = nodes[nodes.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }; document.addEventListener('keydown', key); return () => document.removeEventListener('keydown', key); }, []);
  const rows = useMemo(() => {
    const q = query.toLowerCase(), r = all.filter((d) => (province === 'All provinces' || d.province === province) && (d.name.toLowerCase().includes(q) || d.province.toLowerCase().includes(q)));
    return r.sort((a, b) => sort === 'high' ? b.population2021 - a.population2021 : sort === 'low' ? a.population2021 - b.population2021 : a.name.localeCompare(b.name));
  }, [query, province, sort]);
  const shown = rows.reduce((s, d) => s + d.population2021, 0);
  return <section ref={panel} className="district-panel" role="dialog" aria-modal="true" aria-label="District explorer">
    <header><div><span className="eyebrow">GEOGRAPHIC INDEX · CENSUS 2021</span><h2>Explore Nepal’s districts</h2><p>All 77 districts with their 2021 census population. Bars compare each district with the largest (Kathmandu). Boundaries are not drawn.</p></div><button className="close" onClick={onClose} aria-label="Close district explorer">×</button></header>
    <div className="district-tools"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search district or province…" aria-label="Search districts" /><select value={province} onChange={(e) => setProvince(e.target.value)} aria-label="Filter by province"><option>All provinces</option>{provinces.map((p) => <option key={p.name}>{p.name}</option>)}</select><select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort districts"><option value="name">A–Z</option><option value="high">Most populous</option><option value="low">Least populous</option></select></div>
    <div className="district-count">{rows.length} of {all.length} districts · {shown.toLocaleString()} people</div>
    <div className="district-list">{rows.length === 0 ? <p className="district-empty">No districts match that search. Try another name or province.</p> : rows.map((d) => <article key={d.name}><b>{d.name}</b><span>{d.province} · rank {rank.get(d.name)} of 77</span><strong>{d.population2021.toLocaleString()}</strong><div className="dbar" aria-hidden="true"><i style={{width: Math.max(1.5, d.population2021 / maxPop * 100) + '%'}} /></div><small>{(d.population2021 / (provPop.get(d.province) as number) * 100).toFixed(1)}% of {d.province}{d.censusTableName ? ' · census table name: ' + d.censusTableName : ''}</small></article>)}</div>
    <footer>Source: NSO National Population and Housing Census 2021 district table. District totals sum to the national count of 29,164,578 and match each province total. Not a boundary-accurate map.</footer>
  </section>;
}
