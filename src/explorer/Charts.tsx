import {useState} from 'react';
import {niceTicks} from './metrics';
export type Series = {name: string; color: string; values: number[]; dashed?: boolean};
/** Responsive SVG line chart with a hover read-out. `xs` may be unevenly spaced (years). */
export function LineChart({xs, series, height = 230, fmt = (v: number) => String(Math.round(v)), yLabel, markX}: {xs: number[]; series: Series[]; height?: number; fmt?: (v: number) => string; yLabel?: string; markX?: number}) {
  const [hover, setHover] = useState(-1);
  const W = 640, H = height, L = 54, R = 16, T = 14, B = 28, all = series.flatMap((s) => s.values), lo = Math.min(...all), hi = Math.max(...all);
  const pad = (hi - lo || 1) * 0.08, y0 = lo >= 0 ? Math.max(0, lo - pad) : lo - pad, y1 = hi + pad, x0 = xs[0], x1 = xs[xs.length - 1];
  const sx = (x: number) => L + ((x - x0) / (x1 - x0 || 1)) * (W - L - R), sy = (v: number) => T + (1 - (v - y0) / (y1 - y0 || 1)) * (H - T - B);
  const ticks = niceTicks(y0, y1, 4);
  const move = (e: React.MouseEvent<SVGSVGElement>) => { const r = e.currentTarget.getBoundingClientRect(), px = ((e.clientX - r.left) / r.width) * W; let best = 0, bd = 1e9; xs.forEach((x, i) => { const d = Math.abs(sx(x) - px); if (d < bd) { bd = d; best = i; } }); setHover(best); };
  return <div className="chart">
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={yLabel ?? 'Line chart'} onMouseMove={move} onMouseLeave={() => setHover(-1)}>
      {ticks.map((t) => <g key={t}><line x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} className="grid" /><text x={L - 8} y={sy(t) + 4} className="tick" textAnchor="end">{fmt(t)}</text></g>)}
      {xs.map((x) => <text key={x} x={sx(x)} y={H - 8} className="tick" textAnchor="middle">{x}</text>)}
      {markX !== undefined && <line x1={sx(markX)} x2={sx(markX)} y1={T} y2={H - B} className="mark" />}
      {series.map((s) => <g key={s.name}><polyline fill="none" stroke={s.color} strokeWidth={2.2} strokeDasharray={s.dashed ? '5 5' : undefined} points={s.values.map((v, i) => `${sx(xs[i])},${sy(v)}`).join(' ')} />{s.values.map((v, i) => <circle key={i} cx={sx(xs[i])} cy={sy(v)} r={hover === i ? 4.5 : 2.6} fill={s.color} />)}</g>)}
      {hover >= 0 && <line x1={sx(xs[hover])} x2={sx(xs[hover])} y1={T} y2={H - B} className="cross" />}
    </svg>
    <div className="chart-read" aria-live="polite">{hover >= 0 ? <><b>{xs[hover]}</b>{series.map((s) => <span key={s.name}><i style={{background: s.color}} />{s.name}: {fmt(s.values[hover])}</span>)}</> : <span className="dim">Hover the chart to read values{yLabel ? ' · ' + yLabel : ''}</span>}</div>
  </div>;
}
export function Bar({label, value, max, text, color, center}: {label: string; value: number; max: number; text: string; color?: string; center?: boolean}) {
  const pct = Math.min(100, (Math.abs(value) / (max || 1)) * (center ? 50 : 100));
  return <div className="xbar"><span className="xl">{label}</span><div className={'xt' + (center ? ' centered' : '')}><i style={{width: pct + '%', background: color, ...(center ? (value < 0 ? {right: '50%'} : {left: '50%'}) : {})}} /></div><span className="xv">{text}</span></div>;
}
