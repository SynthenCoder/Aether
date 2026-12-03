import {useEffect, useMemo, useState} from 'react';
import {LineChart, Bar} from './Charts';
import {CENSUS_DATES, NATIONAL, PROVINCE_COLORS, YEARS, districtUnits, provinceUnits, fmtInt, fmtM, growthRate, yearsBetween} from './metrics';
import pop from '../data/population.json';
/** Step through the 1981–2021 censuses: national total, growth, and every province or the largest districts at that date. */
export default function TimeMachine() {
  const [i, setI] = useState(4), [playing, setPlaying] = useState(false), [view, setView] = useState<'province' | 'district'>('province');
  useEffect(() => { if (!playing) return; const t = window.setInterval(() => setI((p) => { if (p >= 4) { setPlaying(false); return 4; } return p + 1; }), 1700); return () => window.clearInterval(t); }, [playing]);
  const series = pop.census as [number, number][], xs = series.map(([y]) => y), vals = series.map(([, v]) => v);
  const rows = useMemo(() => { const src = view === 'province' ? provinceUnits : districtUnits; const sorted = src.slice().sort((a, b) => b.hist[i] - a.hist[i]); return (view === 'province' ? sorted : sorted.slice(0, 12)); }, [i, view]);
  const max = Math.max(...rows.map((u) => u.hist[i])), prev = i > 0 ? NATIONAL[i - 1] : null, g = i > 0 ? growthRate(NATIONAL[i - 1], NATIONAL[i], yearsBetween(i - 1, i)) : null;
  return <div className="view">
    <div className="timebar">
      <button className="play" aria-label={playing ? 'Pause' : 'Play through the censuses'} onClick={() => { if (!playing && i >= 4) setI(0); setPlaying(!playing); }}>{playing ? '❚❚' : '▶'}</button>
      <div className="slider"><input type="range" min={0} max={4} step={1} value={i} aria-label="Census year" aria-valuetext={String(YEARS[i])} onChange={(e: any) => { setPlaying(false); setI(+e.target.value); }} /><div className="slider-ticks">{YEARS.map((y, k) => <button key={y} className={k === i ? 'on' : ''} onClick={() => { setPlaying(false); setI(k); }}>{y}</button>)}</div></div>
    </div>
    <div className="bignum" aria-live="polite"><div><b>{fmtInt(NATIONAL[i])}</b><span>people · census of {CENSUS_DATES[i].slice(0, 4)}</span></div>
      {prev !== null && g !== null && <div className="delta"><b>+{fmtInt(NATIONAL[i] - prev)}</b><span>since the previous census · {g.toFixed(2)}% a year</span></div>}</div>
    <div className="controls"><div className="seg" role="group" aria-label="Show"><button aria-pressed={view === 'province'} className={view === 'province' ? 'on' : ''} onClick={() => setView('province')}>Provinces</button><button aria-pressed={view === 'district'} className={view === 'district' ? 'on' : ''} onClick={() => setView('district')}>12 largest districts</button></div></div>
    <section className="xcard vw-m">{rows.map((u) => <Bar key={u.key} label={u.name} value={u.hist[i]} max={max} color={PROVINCE_COLORS[u.province]} text={`${fmtM(u.hist[i])} · ${((u.hist[i] / NATIONAL[i]) * 100).toFixed(1)}%`} />)}
      <p className="note">Bars are census totals for today’s province and district boundaries; percentages are shares of the national total in {YEARS[i]}.</p></section>
    <section className="xcard"><h4>Nepal’s population since 1952/54 (millions)</h4><LineChart xs={xs} height={200} markX={YEARS[i]} fmt={(v) => (Number.isInteger(v) ? v.toFixed(0) : v.toFixed(2)) + 'M'} yLabel="Population (millions)" series={[{name: 'Nepal', color: '#5ee1ff', values: vals}]} />
      <p className="note">The marker follows the slider. 1952/54–1971 totals are national only; provincial history starts in 1981 in the data used here.</p></section>
  </div>;
}
