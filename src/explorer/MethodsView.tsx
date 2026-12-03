import {LINKS} from '../data/links';
import assumptions from '../data/projection-assumptions.json';
import {districtsCsv} from './metrics';
import history from '../data/history.json';
const download = (name: string, text: string, type: string) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; document.body.appendChild(a); a.click(); a.remove(); window.setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
const TYPES: [string, string, string][] = [['Census', 'Complete counts from the 2021 (and earlier) censuses. Used for population, districts, age groups, literacy, households, disability.', '#5ee1ff'], ['Survey', 'Sample estimates (NDHS 2022 fertility, NLFS 2017/18 labour). Not census counts; carry sampling error and use different definitions.', '#ffb454'], ['Projection', 'UN World Population Prospects 2024, medium variant. A scenario that depends on assumptions, not a forecast.', '#b6a4ff'], ['Illustrative', '3D scenes, routes, pyramid shapes inside a ten-year group, and the 2030/2050 blend. They carry no data of their own.', '#7a8aa3']];
/** Methodology, projection assumptions, source links and data downloads. */
export default function MethodsView() {
  const A = assumptions as any;
  return <div className="view methods">
    <section className="xcard"><h4>What kind of number is it?</h4><div className="typegrid">{TYPES.map(([t, d, c]) => <div key={t}><b style={{color: c}}>{t}</b><p>{d}</p></div>)}</div></section>
    <section className="xcard"><h4>How indicators are calculated</h4><ul className="plain">
      <li><b>Annual growth</b> = ln(P₂₀₂₁ ÷ P₂₀₁₁) ÷ years × 100, using the exact census dates (22 Jun 2011 to 25 Nov 2021 = 10.43 years). It reproduces NSO’s published rates, e.g. 0.92% nationally and 3.35% for Bhaktapur.</li>
      <li><b>History</b> (1981–2021) uses CBS/NSO totals for today’s boundaries. Every year’s district values sum to their province total and the national count.</li>
      <li><b>Density and sex ratio</b> are NSO’s published 2021 values. District areas implied by density agree with province areas to within 0.2%.</li>
      <li><b>Age pyramid</b>: the census gives ten-year groups. Each is split into two five-year bars using an assumed shape, so decade totals are exact but the split inside a decade is estimated. The male/female split by age is not shown.</li>
      <li><b>Population</b> excludes 2,190,592 people absent abroad; including them gives 31,355,170.</li>
      <li><b>Treemap</b> area is proportional to population; it is a cartogram-style chart, not a boundary map.</li></ul></section>
    <section className="xcard"><h4>Projection assumptions</h4>
      <p className="note">{A.source}.</p>
      <table className="tbl"><thead><tr><th>Indicator</th><th>2030</th><th>2035</th><th>2050</th></tr></thead><tbody>
        <tr><td>Total population (millions)</td><td>{A.totalsMillion['2030']}</td><td>{A.totalsMillion['2035']}</td><td>{A.totalsMillion['2050']}</td></tr>
        <tr><td>Total fertility rate</td><td>{A.tfr['2030']}</td><td>{A.tfr['2035']}</td><td>{A.tfr['2050']}</td></tr>
        <tr><td>Aged 0–14 (%)</td><td>{A.ageShare['2030']['0-14']}</td><td>–</td><td>≈{A.ageShare['2048']['0-14']} (2048)</td></tr>
        <tr><td>Aged 65+ (%)</td><td>{A.ageShare['2030']['65+']}</td><td>–</td><td>≈{A.ageShare['2048']['65+']} (2048)</td></tr></tbody></table>
      <ul className="plain">{A.caveats.map((c: string) => <li key={c}>{c}</li>)}</ul></section>
    <section className="xcard"><h4>Sources</h4><ul className="plain links">{Object.values(LINKS).map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a></li>)}</ul>
      <p className="note">Several figures were gathered through web search and cross-checked against totals (see DATA_AUDIT.md). Confirm against the NSO publications before formal citation.</p></section>
    <section className="xcard"><h4>Download the data</h4><div className="controls">
      <button onClick={() => download('nepal-districts-1981-2021.csv', districtsCsv(), 'text/csv')}>Districts (CSV)</button>
      <button onClick={() => download('nepal-history-1981-2021.json', JSON.stringify(history, null, 1), 'application/json')}>History (JSON)</button>
      <button onClick={() => download('nepal-projection-assumptions.json', JSON.stringify(assumptions, null, 1), 'application/json')}>Projection assumptions (JSON)</button></div></section>
  </div>;
}
