import {describe, expect, it} from 'vitest';
import catalog from '../data/district-catalog.json';
import provinces from '../data/provinces.json';
import districts from '../data/districts.json';
import proj from '../data/projections.json';
import pop from '../data/population.json';

describe('census 2021 data integrity', () => {
  it('lists 77 unique districts with a population each', () => {
    expect(catalog).toHaveLength(77);
    expect(new Set(catalog.map((d) => d.name)).size).toBe(77);
    for (const d of catalog) { expect(Number.isInteger(d.population2021)).toBe(true); expect(d.population2021).toBeGreaterThan(0); }
  });
  it('sums district populations to each province total and to the national count', () => {
    for (const p of provinces) expect(catalog.filter((d) => d.province === p.name).reduce((s, d) => s + d.population2021, 0)).toBe(p.pop);
    expect(catalog.reduce((s, d) => s + d.population2021, 0)).toBe(pop.national2021.total);
    expect(provinces.reduce((s, p) => s + p.pop, 0)).toBe(pop.national2021.total);
  });
  it('has the official number of districts per province', () => {
    const n = (name: string) => catalog.filter((d) => d.province === name).length;
    expect([n('Koshi'), n('Madhesh'), n('Bagmati'), n('Gandaki'), n('Lumbini'), n('Karnali'), n('Sudurpashchim')]).toEqual([14, 8, 13, 11, 12, 10, 9]);
  });
  it('keeps sample district markers consistent with the catalog', () => {
    for (const s of districts) { const c = catalog.find((d) => d.name === s.name)!; expect(c).toBeDefined(); expect(s.pop).toBe(c.population2021); expect(s.province).toBe(c.province); }
  });
  it('uses UN WPP 2024 medium-variant projections and census belt shares that sum to 1', () => {
    expect(proj.unWpp2024MediumApproxMillion['2030']).toBeCloseTo(30.5, 1);
    expect(proj.unWpp2024MediumApproxMillion['2050']).toBeCloseTo(34.6, 1);
    expect(pop.belts.reduce((s, b) => s + b.share, 0)).toBeCloseTo(1, 2);
  });
});
