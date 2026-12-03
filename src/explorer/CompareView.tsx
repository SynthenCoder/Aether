import {useState} from 'react';
import {LineChart, Bar} from './Charts';
import {METRICS, NATIONAL, PROVINCE_COLORS, YEARS, districtUnits, provinceUnits, fmtM, Unit} from './metrics';
const PALETTE = ['#5ee1ff', '#ffb454', '#ff7ab6', '#7be0a8'];
const DEFAULTS = {province: ['P:Bagmati', 'P:Madhesh', 'P:Karnali'], district: ['D:Kathmandu', 'D:Kaski', 'D:Humla']};
/** Side-by-side comparison of up to four provinces or districts: indicators, plus population indexed to 1981 = 100. */
export default function CompareView() {
  const [kind, setKind] = useState<'province' | 'district'>('province'), [sel, setSel] = useState<string[]>(DEFAULTS.province);
  const pool = kind === 'province' ? provinceUnits : districtUnits, byKey = new Map(pool.map((u) => [u.key, u]));
  const units = sel.map((k) => byKey.get(k)).filter((u): u is Unit => !!u), free = pool.filter((u) => !sel.includes(u.key)).sort((a, b) => a.name.localeCompare(b.name));
  const switchKind = (k: 'province' | 'district') => { setKind(k); setSel(DEFAULTS[k]); };
  const colorOf = (i: number) => PALETTE[i % PALETTE.length];
  return <div className="view">
    <div className="controls">
      <div className="seg" role="group" aria-label="Compare">{(['province', 'district'] as const).map((k) => <button key={k} aria-pressed={kind === k} className={kind === k ? 'on' : ''} onClick={() => switchKind(k)}>{k === 'province' ? 'Provinces' : 'Districts'}</button>)}</div>
      <div className="chips">{units.map((u, i) => <span className="chip" key={u.key} style={{borderColor: colorOf(i)}}><i style={{background: colorOf(i)}} />{u.name}<button aria-label={'Remove ' + u.name} onClick={() => setSel(sel.filter((k) => k !== u.key))}>×</button></span>)}</div>
      {units.length < 4 && <select aria-label={'Add a ' + kind} value="" onChange={(e) => { if (e.target.value) setSel([...sel, e.target.value]); }}><option value="">+ Add {kind}…</option>{free.map((u) => <option key={u.key} value={u.key}>{u.name}</option>)}</select>}
    </div>
    {units.length === 0 ? <p className="empty">Pick at least one {kind} to compare.</p> : <>
      <div className="grid2">{METRICS.map((m) => { const vals = units.map((u) => m.get(u)), max = Math.max(...vals.map(Math.abs)); return <section className="xcard vw-s" key={m.id}><h4>{m.label}</h4>{units.map((u, i) => <Bar key={u.key} label={u.name} value={m.get(u)} max={max} text={m.fmt(m.get(u))} color={colorOf(i)} center={m.id === 'growth'} />)}</section>; })}</div>
      <section className="xcard"><h4>Population index (1981 = 100)</h4>
        <LineChart xs={YEARS} height={240} yLabel="Population, 1981 = 100" fmt={(v) => String(Math.round(v))} series={[...units.map((u, i) => ({name: u.name, color: colorOf(i), values: u.hist.map((v) => (v / u.hist[0]) * 100)})), {name: 'Nepal', color: '#9aa7b8', dashed: true, values: NATIONAL.map((v) => (v / NATIONAL[0]) * 100)}]} />
        <p className="note">Values are census totals for the current province and district boundaries (CBS/NSO). Nepal grew from {fmtM(NATIONAL[0])} to {fmtM(NATIONAL[4])}. Provinces are coloured on other tabs: {Object.keys(PROVINCE_COLORS).join(', ')}.</p></section>
    </>}
  </div>;
}
