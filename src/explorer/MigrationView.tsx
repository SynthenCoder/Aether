import {useState} from 'react';
import mig from '../data/migration-census.json';
import {NATIONAL, fmtInt, fmtM} from './metrics';
import {Bar} from './Charts';
const DEST_COLORS: Record<string, string> = {'Middle East': '#ffb454', India: '#5ee1ff', 'ASEAN incl. Malaysia': '#ff7ab6', 'Other Asian countries': '#b6a4ff', 'Other / unspecified': '#7a8aa3'};
/** Interactive migration view from census data: absentee trend, a flow diagram to destination regions, and lifetime internal migration. */
export default function MigrationView() {
  const total = mig.absentees['2021'], entries = Object.entries(mig.destinations2021Pct as Record<string, number>), known = entries.reduce((s, [, v]) => s + v, 0);
  const dests = [...entries, ['Other / unspecified', +(100 - known).toFixed(1)] as [string, number]].sort((a, b) => b[1] - a[1]);
  const [hot, setHot] = useState<string | null>(null), [incl, setIncl] = useState(false);
  const SW = 800, SH = 300, x0 = 170, x1 = 470, gap = 8, avail = SH - gap * (dests.length - 1) - 20;
  let yl = 10, yr = 10;
  const flows = dests.map(([name, pct]) => { const h = (pct / 100) * avail, a = {y0: yl, y1: yl + (pct / 100) * (SH - 20)}, b = {y0: yr, y1: yr + h}; yl = a.y1; yr = b.y1 + gap; return {name, pct, a, b, h}; });
  const act = flows.find((f) => f.name === hot);
  const pob = Object.entries(mig.placeOfBirth2021 as Record<string, number>), pobTotal = pob.reduce((s, [, v]) => s + v, 0);
  const abs = [['2001', mig.absentees['2001'], NATIONAL[2]], ['2011', mig.absentees['2011'], NATIONAL[3]], ['2021', mig.absentees['2021'], NATIONAL[4]]] as [string, number, number][];
  return <div className="view">
    <section className="xcard"><h4>Where absent household members were, 2021</h4>
      <svg className="sankey" viewBox={`0 0 ${SW} ${SH}`} role="group" aria-label="Flow from absent population to destination regions">
        <rect x={x0 - 14} y={10} width={14} height={SH - 20} rx={3} fill="#5ee1ff" />
        <text x={x0 - 22} y={SH / 2 - 4} textAnchor="end" className="slabel"><tspan x={x0 - 22} dy="0">{fmtM(total)}</tspan><tspan x={x0 - 22} dy="16" className="dim">absent abroad</tspan></text>
        {flows.map((f) => { const c = DEST_COLORS[f.name], mid = (x0 + x1) / 2, on = hot === f.name; return <g key={f.name} tabIndex={0} role="button" aria-label={`${f.name}: ${f.pct}% of absentees, about ${fmtInt(Math.round((f.pct / 100) * total / 1000) * 1000)} people`} onMouseEnter={() => setHot(f.name)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(f.name)} onBlur={() => setHot(null)}>
          <path d={`M${x0},${f.a.y0} C${mid},${f.a.y0} ${mid},${f.b.y0} ${x1},${f.b.y0} L${x1},${f.b.y1} C${mid},${f.b.y1} ${mid},${f.a.y1} ${x0},${f.a.y1} Z`} fill={c} fillOpacity={hot ? (on ? 0.85 : 0.18) : 0.5} />
          <rect x={x1} y={f.b.y0} width={12} height={Math.max(2, f.h)} fill={c} rx={2} />
          <text x={x1 + 20} y={f.b.y0 + f.h / 2 + 4} className="slabel" fill={on ? '#fff' : undefined}>{f.name} · {f.pct}%</text></g>; })}
      </svg>
      <div className="readout" aria-live="polite">{act ? <><b>{act.name}</b>: about {fmtInt(Math.round((act.pct / 100) * total / 1000) * 1000)} people ({act.pct}%)</> : <span className="dim">Hover or focus a flow. Counts are shares applied to 2,190,592 absentees, rounded.</span>}</div>
      <p className="note">{mig.destinationsNote}</p></section>
    <section className="xcard vw-l"><h4>Absent population has grown since 2001</h4>
      {abs.map(([y, v, n]) => <Bar key={y} label={y} value={v} max={abs[2][1]} color="#ffb454" text={`${fmtInt(v)} · ${((v / n) * 100).toFixed(1)}% of count`} />)}
      <p className="note">Percent is relative to that census’s enumerated population. The male share of absentees was {mig.sex2011.malePct}% in 2011 and {((mig.sex2021.male / total) * 100).toFixed(1)}% in 2021 ({fmtInt(mig.sex2021.male)} men, {fmtInt(mig.sex2021.female)} women).</p>
      <label className="toggle"><input type="checkbox" checked={incl} onChange={(e: any) => setIncl(e.target.checked)} /> Add absentees to the headline population</label>
      <p className="bigline" aria-live="polite">{incl ? <><b>{fmtInt(mig.totalIncludingAbsentees)}</b> people including those abroad</> : <><b>{fmtInt(mig.totalExcludingAbsentees)}</b> people counted in Nepal</>}</p></section>
    <section className="xcard"><h4>Where people were born (lifetime movement), 2021</h4>
      <div className="stack" role="img" aria-label="Place of birth shares">{pob.map(([k, v], idx) => <span key={k} title={`${k}: ${fmtInt(v)}`} style={{width: (v / pobTotal) * 100 + '%', background: ['#5ee1ff', '#7be0a8', '#ffb454', '#ff7ab6'][idx]}} />)}</div>
      <div className="stacklegend">{pob.map(([k, v], idx) => <span key={k}><i style={{background: ['#5ee1ff', '#7be0a8', '#ffb454', '#ff7ab6'][idx]}} />{k}: {((v / pobTotal) * 100).toFixed(1)}% ({fmtInt(v)})</span>)}</div>
      <p className="note">Shares are of people with a stated place of birth. About one in five Nepalis was born in a different district from where they were counted.</p></section>
  </div>;
}
