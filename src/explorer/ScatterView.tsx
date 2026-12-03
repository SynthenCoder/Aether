import {useMemo, useState} from 'react';
import {METRICS, MetricId, PROVINCE_COLORS, districtUnits, metricById, niceTicks, pearson, fmtInt} from './metrics';
const W = 640, H = 400, L = 58, R = 18, T = 14, B = 44;
/** Advanced explorer: plot any two indicators for the 77 districts, colour by province, isolate provinces, read the correlation. */
export default function ScatterView() {
  const [xId, setX] = useState<MetricId>('density'), [yId, setY] = useState<MetricId>('growth'), [only, setOnly] = useState<string | null>(null), [hot, setHot] = useState<string | null>(null), [pin, setPin] = useState<string | null>(null);
  const mx = metricById(xId), my = metricById(yId);
  const tx = (v: number, m: typeof mx) => (m.log ? Math.log10(v) : v);
  const pts = useMemo(() => districtUnits.map((u) => ({u, x: tx(mx.get(u), mx), y: tx(my.get(u), my)})), [xId, yId]);
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y), padX = (Math.max(...xs) - Math.min(...xs)) * 0.05, padY = (Math.max(...ys) - Math.min(...ys)) * 0.08;
  const x0 = Math.min(...xs) - padX, x1 = Math.max(...xs) + padX, y0 = Math.min(...ys) - padY, y1 = Math.max(...ys) + padY;
  const sx = (v: number) => L + ((v - x0) / (x1 - x0)) * (W - L - R), sy = (v: number) => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
  const axisTicks = (lo: number, hi: number, m: typeof mx) => (m.log ? Array.from({length: Math.floor(hi) - Math.ceil(lo) + 1}, (_, k) => Math.ceil(lo) + k) : niceTicks(lo, hi, 5));
  const label = (v: number, m: typeof mx) => (m.log ? fmtInt(10 ** v) : m.id === 'growth' ? v.toFixed(1) + '%' : v.toFixed(0));
  const r = pearson(xs, ys), maxPop = Math.max(...districtUnits.map((u) => u.pop)), radius = (pop: number) => 3 + 9 * Math.sqrt(pop / maxPop);
  const shown = hot ?? pin, active = pts.find((p) => p.u.key === shown)?.u;
  const strength = Math.abs(r) > 0.7 ? 'strong' : Math.abs(r) > 0.4 ? 'moderate' : Math.abs(r) > 0.2 ? 'weak' : 'little or no';
  const sel = (l: string, value: MetricId, onChange: (v: MetricId) => void) => <label className="sel">{l}<select value={value} onChange={(e: any) => onChange(e.target.value as MetricId)}>{METRICS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}</select></label>;
  return <div className="view">
    <div className="controls">{sel('X axis', xId, setX)}{sel('Y axis', yId, setY)}</div>
    <svg className="scatter" viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`Scatter plot of ${my.short} against ${mx.short} for 77 districts`}>
      {axisTicks(y0, y1, my).map((t) => <g key={'y' + t}><line x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} className="grid" /><text x={L - 8} y={sy(t) + 4} className="tick" textAnchor="end">{label(t, my)}</text></g>)}
      {axisTicks(x0, x1, mx).map((t) => <g key={'x' + t}><line y1={T} y2={H - B} x1={sx(t)} x2={sx(t)} className="grid" /><text x={sx(t)} y={H - B + 16} className="tick" textAnchor="middle">{label(t, mx)}</text></g>)}
      {my.center !== undefined && !my.log && my.center > y0 && my.center < y1 && <line x1={L} x2={W - R} y1={sy(my.center)} y2={sy(my.center)} className="mark" />}
      <text x={(L + W - R) / 2} y={H - 6} className="axis" textAnchor="middle">{mx.label}{mx.log ? ' · log scale' : ''}</text>
      <text transform={`translate(14 ${(T + H - B) / 2}) rotate(-90)`} className="axis" textAnchor="middle">{my.short}{my.log ? ' · log' : ''}</text>
      {pts.map((p) => { const dim = only && p.u.province !== only; return <circle key={p.u.key} cx={sx(p.x)} cy={sy(p.y)} r={radius(p.u.pop)} fill={PROVINCE_COLORS[p.u.province]} fillOpacity={dim ? 0.08 : 0.72} stroke={p.u.key === shown ? '#fff' : 'rgba(4,7,13,.6)'} strokeWidth={p.u.key === shown ? 2.5 : 1} tabIndex={dim ? -1 : 0} role="button" aria-label={`${p.u.name}: ${mx.short} ${mx.fmt(mx.get(p.u))}, ${my.short} ${my.fmt(my.get(p.u))}`} onMouseEnter={() => setHot(p.u.key)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(p.u.key)} onBlur={() => setHot(null)} onClick={() => setPin(p.u.key)} onKeyDown={(e: any) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPin(p.u.key); } }} />; })}
    </svg>
    <div className="chips legendchips" role="group" aria-label="Filter by province">{Object.entries(PROVINCE_COLORS).map(([n, c]) => <button key={n} className={'chip' + (only === n ? ' on' : '')} aria-pressed={only === n} style={{borderColor: c}} onClick={() => setOnly(only === n ? null : n)}><i style={{background: c}} />{n}</button>)}</div>
    <div className="readout" aria-live="polite">{active ? <><b>{active.name}</b> · {active.province} · {mx.short} {mx.fmt(mx.get(active))} · {my.short} {my.fmt(my.get(active))} · {fmtInt(active.pop)} people</> : <span className="dim">Hover, focus or click a district. Bubble size = 2021 population.</span>}</div>
    <p className="note">Correlation across the 77 districts{(mx.log || my.log) ? ' (log-transformed axes)' : ''}: <b>r = {r.toFixed(2)}</b>, {strength} linear association. Correlation describes the pattern, not the cause; districts differ in size, geography and migration.</p>
  </div>;
}
