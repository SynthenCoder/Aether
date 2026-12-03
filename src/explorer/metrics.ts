import catalog from '../data/district-catalog.json';
import provinces from '../data/provinces.json';
import pm from '../data/province-metrics.json';
import history from '../data/history.json';

export const CENSUS_DATES = ['1981-06-22', '1991-06-22', '2001-05-28', '2011-06-22', '2021-11-25'];
export const YEARS = history.years as number[];
export const NATIONAL = history.national as number[];
export const yearsBetween = (i: number, j: number) => (Date.parse(CENSUS_DATES[j]) - Date.parse(CENSUS_DATES[i])) / (365.25 * 864e5);
/** Annual exponential growth rate in percent, as used by the census. */
export const growthRate = (a: number, b: number, years: number) => (Math.log(b / a) / years) * 100;
export type Unit = {key: string; kind: 'province' | 'district'; name: string; province: string; hist: number[]; pop: number; density: number; sexRatio: number; growth: number};
const hd = history.districts as Record<string, number[]>, hp = history.provinces as Record<string, number[]>;
const g1121 = (h: number[]) => growthRate(h[3], h[4], yearsBetween(3, 4));
export const provinceUnits: Unit[] = provinces.map((p) => { const m = pm.provinces.find((x) => x.name === p.name)!, h = hp[p.name]; return {key: 'P:' + p.name, kind: 'province' as const, name: p.name, province: p.name, hist: h, pop: p.pop, density: m.density, sexRatio: m.sexRatio, growth: g1121(h)}; });
export const districtUnits: Unit[] = (catalog as any[]).map((d) => { const h = hd[d.censusTableName ?? d.name]; return {key: 'D:' + d.name, kind: 'district' as const, name: d.name as string, province: d.province as string, hist: h, pop: d.population2021 as number, density: d.density as number, sexRatio: d.sexRatio as number, growth: g1121(h)}; });
export const PROVINCE_COLORS: Record<string, string> = {Koshi: '#5ee1ff', Madhesh: '#ffb454', Bagmati: '#ff7ab6', Gandaki: '#7be0a8', Lumbini: '#b6a4ff', Karnali: '#ff9f5a', Sudurpashchim: '#8fd6ff'};
export const fmtInt = (v: number) => Math.round(v).toLocaleString('en-US');
export const fmtM = (v: number) => (v / 1e6).toFixed(2) + 'M';
export type MetricId = 'pop' | 'density' | 'growth' | 'sex';
export type Metric = {id: MetricId; label: string; short: string; get: (u: Unit) => number; fmt: (v: number) => string; log: boolean; center?: number};
export const METRICS: Metric[] = [
  {id: 'pop', label: 'Population, 2021', short: 'Population', get: (u) => u.pop, fmt: fmtInt, log: true},
  {id: 'density', label: 'Density (people per km²), 2021', short: 'Density', get: (u) => u.density, fmt: fmtInt, log: true},
  {id: 'growth', label: 'Annual growth, 2011–21 (%)', short: 'Growth', get: (u) => u.growth, fmt: (v) => (v > 0 ? '+' : '') + v.toFixed(2) + '%', log: false, center: 0},
  {id: 'sex', label: 'Sex ratio (males per 100 females), 2021', short: 'Sex ratio', get: (u) => u.sexRatio, fmt: (v) => v.toFixed(1), log: false, center: 100},
];
export const metricById = (id: MetricId) => METRICS.find((m) => m.id === id)!;
/** Pearson correlation of two equal-length arrays. */
export function pearson(a: number[], b: number[]) {
  const n = a.length, ma = a.reduce((s, v) => s + v, 0) / n, mb = b.reduce((s, v) => s + v, 0) / n; let sab = 0, saa = 0, sbb = 0;
  for (let i = 0; i < n; i++) { sab += (a[i] - ma) * (b[i] - mb); saa += (a[i] - ma) ** 2; sbb += (b[i] - mb) ** 2; }
  return sab / Math.sqrt(saa * sbb);
}
/** Round tick values for a linear axis. */
export function niceTicks(min: number, max: number, count = 5) {
  const span = max - min || 1, raw = span / count, mag = 10 ** Math.floor(Math.log10(raw)), norm = raw / mag, step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag, out: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max + step * 1e-6; v += step) out.push(+v.toFixed(10));
  return out;
}
export function districtsCsv() {
  const rows = ['district,province,pop1981,pop1991,pop2001,pop2011,pop2021,density_per_km2_2021,sex_ratio_2021,annual_growth_pct_2011_21'];
  for (const u of districtUnits) rows.push([`"${u.name}"`, u.province, ...u.hist, u.density, u.sexRatio, u.growth.toFixed(2)].join(','));
  return rows.join('\n');
}
