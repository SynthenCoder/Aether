import {useMemo, useState} from 'react';
import {treemap} from './treemap';
import {LineChart} from './Charts';
import {METRICS, MetricId, Metric, PROVINCE_COLORS, YEARS, districtUnits, provinceUnits, metricById, fmtInt, Unit} from './metrics';
const wide = () => typeof window === 'undefined' || window.innerWidth >= 700;
/** Shorten a label to fit a box of the given width (about 6.2 px per character at this font size). */
const fit = (s: string, w: number) => { const n = Math.floor((w - 10) / 6.2); return s.length <= n ? s : s.slice(0, Math.max(1, n - 1)) + '…'; };
const mix = (a: number[], b: number[], t: number) => a.map((x, i) => Math.round(x + (b[i] - x) * Math.max(0, Math.min(1, t))));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;
/** Colour for a value on the chosen metric: sequential for population/density (log), diverging for growth and sex ratio. */
function scale(m: Metric, v: number): string {
  if (m.id === 'growth') return rgb(v < 0 ? mix([40, 52, 76], [255, 92, 138], Math.min(1, -v / 2)) : mix([40, 52, 76], [94, 225, 200], Math.min(1, v / 3)));
  if (m.id === 'sex') return rgb(v < 100 ? mix([40, 52, 76], [255, 180, 84], (100 - v) / 20) : mix([40, 52, 76], [94, 160, 255], (v - 100) / 25));
  const d = districtUnits.map((u) => m.get(u)), lo = Math.log10(Math.min(...d)), hi = Math.log10(Math.max(...d));
  return rgb(mix([22, 44, 84], [94, 225, 255], (Math.log10(v) - lo) / (hi - lo)));
}
const legend = (m: Metric) => m.id === 'growth' ? ['−2%', '0', '+3%'] : m.id === 'sex' ? ['80', '100', '125'] : [fmtInt(Math.min(...districtUnits.map((u) => m.get(u)))), '', fmtInt(Math.max(...districtUnits.map((u) => m.get(u))))];
/** Population treemap of all 77 districts grouped by province. Area = 2021 population; colour = the chosen indicator. */
export default function TreemapView() {
  const [metric, setMetric] = useState<MetricId>('growth'), [sel, setSel] = useState<string | null>('D:Kathmandu'), [hover, setHover] = useState<string | null>(null);
  const m = metricById(metric), isWide = wide(), W = isWide ? 1000 : 400, H = isWide ? 560 : 720;
  const layout = useMemo(() => {
    const provs = treemap(provinceUnits.map((p) => ({value: p.pop, data: p})), 0, 0, W, H);
    return provs.map((pr) => ({prov: pr, kids: treemap(districtUnits.filter((d) => d.province === pr.data.name).map((d) => ({value: d.pop, data: d})), pr.x + 2, pr.y + 18, pr.w - 4, pr.h - 20)}));
  }, [W, H]);
  const active: Unit | undefined = [...districtUnits, ...provinceUnits].find((u) => u.key === (hover ?? sel));
  const rank = active ? districtUnits.slice().sort((a, b) => b.pop - a.pop).findIndex((u) => u.key === active.key) + 1 : 0;
  const lg = legend(m);
  return <div className="view">
    <div className="controls"><div className="seg" role="group" aria-label="Colour by">{METRICS.filter((x) => x.id !== 'pop').map((x) => <button key={x.id} aria-pressed={metric === x.id} className={metric === x.id ? 'on' : ''} onClick={() => setMetric(x.id)}>{x.short}</button>)}</div><span className="dim">Area = 2021 population · colour = {m.label}</span></div>
    <svg className={"treemap" + (isWide ? "" : " portrait")} viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Population treemap of Nepal's 77 districts">
      {layout.map(({prov, kids}) => <g key={prov.data.key}>
        <rect x={prov.x} y={prov.y} width={prov.w} height={prov.h} fill="none" stroke={PROVINCE_COLORS[prov.data.name]} strokeWidth={1.5} rx={4} />
        <text x={prov.x + 8} y={prov.y + 13} className="tplabel" fill={PROVINCE_COLORS[prov.data.name]}>{prov.data.name.toUpperCase()}</text>
        {kids.map((k) => { const u = k.data, on = u.key === sel; return <g key={u.key} tabIndex={0} role="button" aria-label={`${u.name}, ${fmtInt(u.pop)} people, ${m.short} ${m.fmt(m.get(u))}`} aria-pressed={on} onMouseEnter={() => setHover(u.key)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(u.key)} onBlur={() => setHover(null)} onClick={() => setSel(u.key)} onKeyDown={(e: any) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(u.key); } }}>
          <rect x={k.x} y={k.y} width={Math.max(0, k.w - 1)} height={Math.max(0, k.h - 1)} fill={scale(m, m.get(u))} stroke={on ? '#fff' : 'rgba(4,7,13,.8)'} strokeWidth={on ? 2.5 : 1} rx={2} />
          {k.w > 62 && k.h > 24 && <text x={k.x + 5} y={k.y + 14} className="dlabel">{fit(u.name, k.w)}</text>}
          {k.w > 62 && k.h > 40 && <text x={k.x + 5} y={k.y + 28} className="dval">{m.fmt(m.get(u))}</text>}
        </g>; })}
      </g>)}
    </svg>
    <div className="scale"><span>{lg[0]}</span><i style={{background: `linear-gradient(90deg, ${[0, 0.25, 0.5, 0.75, 1].map((t) => { const probe = m.id === 'growth' ? -2 + t * 5 : m.id === 'sex' ? 80 + t * 45 : Math.pow(10, Math.log10(Math.min(...districtUnits.map((u) => m.get(u)))) + t * (Math.log10(Math.max(...districtUnits.map((u) => m.get(u)))) - Math.log10(Math.min(...districtUnits.map((u) => m.get(u)))))); return scale(m, probe); }).join(',')})`}} /><span>{lg[1]}</span><span>{lg[2]}</span></div>
    {active && <section className="xcard detail" aria-live="polite"><h4>{active.name}{active.kind === 'district' && <small> · {active.province} Province</small>}</h4>
      <div className="facts"><span><b>{fmtInt(active.pop)}</b>people (2021){rank ? ` · rank ${rank} of 77` : ''}</span><span><b>{fmtInt(active.density)}</b>per km²</span><span><b>{metricById('growth').fmt(active.growth)}</b>a year, 2011–21</span><span><b>{active.sexRatio.toFixed(1)}</b>males per 100 females</span></div>
      <LineChart xs={YEARS} height={170} fmt={(v) => (v >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : Math.round(v / 1000) + 'k')} yLabel={active.name + ' population'} series={[{name: active.name, color: PROVINCE_COLORS[active.province], values: active.hist}]} /></section>}
    <p className="note">A treemap shows relative size and a chosen indicator without drawing boundaries; it is not a geographic map. Click or press Enter on a district to pin it.</p>
  </div>;
}
