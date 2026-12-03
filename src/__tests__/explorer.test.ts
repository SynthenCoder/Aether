import {describe, expect, it} from 'vitest';
import history from '../data/history.json';
import age from '../data/age-structure.json';
import mig from '../data/migration-census.json';
import catalog from '../data/district-catalog.json';
import {treemap} from '../explorer/treemap';
import {YEARS, NATIONAL, districtUnits, provinceUnits, districtsCsv, growthRate, yearsBetween, pearson, niceTicks} from '../explorer/metrics';
import {wordStarts, wordIndexAt} from '../audio/Narrator';

describe('census history', () => {
  it('sums districts to provinces and provinces to the national total for every census year', () => {
    const d = history.districts as Record<string, number[]>, p = history.provinces as Record<string, number[]>;
    for (let i = 0; i < YEARS.length; i++) {
      expect(Object.values(p).reduce((s, v) => s + v[i], 0)).toBe(NATIONAL[i]);
      for (const name of Object.keys(p)) {
        const members = (catalog as any[]).filter((c) => c.province === name).map((c) => d[c.censusTableName ?? c.name][i]);
        expect(members.reduce((s, v) => s + v, 0)).toBe(p[name][i]);
      }
    }
  });
  it('reproduces published growth rates with the exact census-date formula', () => {
    expect(growthRate(NATIONAL[3], NATIONAL[4], yearsBetween(3, 4))).toBeCloseTo(0.92, 1);
    const by = (n: string) => districtUnits.find((u) => u.name === n)!;
    expect(by('Bhaktapur').growth).toBeCloseTo(3.35, 1); expect(by('Ramechhap').growth).toBeCloseTo(-1.67, 1); expect(by('Kathmandu').growth).toBeCloseTo(1.51, 1);
    expect(provinceUnits.find((u) => u.name === 'Lumbini')!.growth).toBeCloseTo(1.24, 1);
  });
  it('keeps district density consistent with published province areas (implied area within 1%)', () => {
    const area: Record<string, number> = {Koshi: 25905, Madhesh: 9661, Bagmati: 20300, Sudurpashchim: 19539};
    for (const [prov, a] of Object.entries(area)) expect(Math.abs(districtUnits.filter((u) => u.province === prov).reduce((s, u) => s + u.pop / u.density, 0) / a - 1)).toBeLessThan(0.01);
  });
  it('exports one CSV row per district', () => { const rows = districtsCsv().split('\n'); expect(rows).toHaveLength(78); for (const r of rows) expect(r.split(',').length).toBe(10); });
});

describe('age structure and migration data', () => {
  it('uses official ten-year totals that add to the census count and calibrated bars that match them', () => {
    const d = age.decades2021; expect(d.counts.reduce((s, v) => s + v, 0)).toBe(29164578);
    const bars = age.schematic2021, pct = (k: number) => (d.counts[k] / d.total) * 100;
    for (let k = 0; k < 8; k++) expect(bars[2 * k] + bars[2 * k + 1]).toBeCloseTo(pct(k), 1);
    expect(bars[16]).toBeCloseTo(pct(8), 1);
  });
  it('keeps migration figures internally consistent', () => {
    expect(mig.sex2021.male + mig.sex2021.female).toBe(mig.absentees['2021']);
    expect(mig.totalExcludingAbsentees + mig.absentees['2021']).toBe(mig.totalIncludingAbsentees);
    expect(Object.values(mig.destinations2021Pct).reduce((s, v) => s + v, 0)).toBeLessThan(100);
  });
});

describe('treemap and chart helpers', () => {
  it('tiles the rectangle with areas proportional to values and nothing outside it', () => {
    const items = [50, 30, 10, 5, 3, 2].map((v, i) => ({value: v, data: i})), W = 400, H = 250, r = treemap(items, 10, 20, W, H);
    expect(r).toHaveLength(6); expect(r.reduce((s, x) => s + x.w * x.h, 0)).toBeCloseTo(W * H, 4);
    for (const x of r) { expect(x.x).toBeGreaterThan(9.999); expect(x.y).toBeGreaterThan(19.999); expect(x.x + x.w).toBeLessThan(410.001); expect(x.y + x.h).toBeLessThan(270.001); }
    for (const x of r) expect((x.w * x.h) / (W * H)).toBeCloseTo(items[x.data].value / 100, 4);
  });
  it('handles empty and zero input', () => { expect(treemap([], 0, 0, 10, 10)).toHaveLength(0); expect(treemap([{value: 0, data: 1}], 0, 0, 10, 10)).toHaveLength(0); });
  it('computes correlation and tick marks', () => { expect(pearson([1, 2, 3, 4], [2, 4, 6, 8])).toBeCloseTo(1, 6); expect(pearson([1, 2, 3, 4], [8, 6, 4, 2])).toBeCloseTo(-1, 6); expect(niceTicks(0, 100, 5)).toEqual([0, 20, 40, 60, 80, 100]); });
  it('maps speech character positions to subtitle words', () => { const t = 'Nepal counted 29.16 million people', s = wordStarts(t); expect(s).toEqual([0, 6, 14, 20, 28]); expect(wordIndexAt(s, 0)).toBe(0); expect(wordIndexAt(s, 7)).toBe(1); expect(wordIndexAt(s, 21)).toBe(3); expect(wordIndexAt(s, 99)).toBe(4); });
});
