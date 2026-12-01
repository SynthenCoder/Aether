import {describe, expect, it} from 'vitest';
import {pyramidFor} from '../visualizations/PopulationPyramid';
import {sampleBelts} from '../engine/ParticleEngine';
import {CITIES, inPoly, terrainElevation, physiographicZone} from '../geography/GeographicData';

describe('demographic visualization helpers', () => {
  it('returns a normalized 17-band illustrative age profile', () => {
    const profile = pyramidFor(2021);
    expect(profile).toHaveLength(17);
    expect(profile.reduce((sum, value) => sum + value, 0)).toBeCloseTo(100, 5);
  });

  it('returns deterministic population-belt particles for the same inputs', () => {
    const a = sampleBelts(300, [0.2, 0.4, 0.4]);
    const b = sampleBelts(300, [0.2, 0.4, 0.4]);
    expect(a.pos).toEqual(b.pos);
    expect(a.col).toEqual(b.col);
    expect(a.belt).toEqual(b.belt);
    expect(a.pos).toHaveLength(900);
  });
});


describe('Nepal geography helpers', () => {
  it('keeps every displayed city point inside the simplified Nepal outline', () => {
    for (const [, longitude, latitude] of CITIES) expect(inPoly(longitude, latitude)).toBe(true);
  });

  it('returns finite relief heights and the expected broad city-region categories', () => {
    for (const [, longitude, latitude] of CITIES) expect(Number.isFinite(terrainElevation(longitude, latitude))).toBe(true);
    const zones = Object.fromEntries(CITIES.map(([name, longitude, latitude]) => [name, physiographicZone(longitude, latitude)]));
    expect(zones.Kathmandu).toBe(2);
    expect(zones.Pokhara).toBe(2);
    expect(zones.Biratnagar).toBe(0);
    expect(zones.Bharatpur).toBe(0);
  });
});
