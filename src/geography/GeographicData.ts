import provinces from '../data/provinces.json';
export {provinces};
export const S = 1.5;
export const proj = (lo: number, la: number, y = 0): [number, number, number] => [(lo - 84) * 0.88 * S, y, -(la - 28) * S];
export const POLY: [number, number][] = [[80.06,28.83],[80.25,29.2],[80.55,29.3],[80.9,29.75],[81.3,30.1],[81.9,30.35],[82.2,30.05],[82.7,29.7],[83.3,29.4],[83.9,29.3],[84.2,28.95],[84.6,28.65],[85.1,28.3],[85.7,28.25],[86.0,27.95],[86.6,28.1],[87.0,27.9],[87.5,27.8],[88.15,27.9],[88.1,27.4],[88.0,26.9],[87.3,26.4],[86.5,26.5],[85.7,26.6],[85.0,26.75],[84.3,27.1],[83.5,27.4],[82.7,27.55],[82.0,27.8],[81.4,28.15],[80.5,28.6]];
export const inPoly = (x: number, y: number) => {
  let c = false;
  for (let i = 0, j = POLY.length - 1; i < POLY.length; j = i++) {
    const [a, b] = POLY[i], [d, e] = POLY[j];
    if ((b > y) !== (e > y) && x < ((d - a) * (y - b)) / (e - b) + a) c = !c;
  }
  return c;
};
/** Demographic belt classification retained for the population data visualisation. */
export const belt = (lo: number, la: number) => {
  const south = 28.75 - 0.3 * (lo - 80), north = 30.4 - 0.3 * (lo - 80.5);
  return la < south + 0.35 ? 2 : la > north - 0.55 ? 0 : 1;
};
export const BELT_NAMES = ['Mountain', 'Hill', 'Terai'];
export const BELT_COLORS = [[0.8, 0.92, 1], [0.35, 0.9, 0.6], [1, 0.7, 0.25]];

/** Return the north/south polygon intersections at a longitude. */
export const latitudeBoundsAtLongitude = (lo: number): [number, number] => {
  const hits: number[] = [];
  const epsilon = 1e-6;
  for (let i = 0; i < POLY.length; i++) {
    const [x1, y1] = POLY[i], [x2, y2] = POLY[(i + 1) % POLY.length];
    if (Math.abs(lo - x1) < epsilon) hits.push(y1);
    if (Math.abs(lo - x2) < epsilon) hits.push(y2);
    if (Math.abs(x1 - x2) < epsilon || lo <= Math.min(x1, x2) || lo >= Math.max(x1, x2)) continue;
    const t = (lo - x1) / (x2 - x1);
    hits.push(y1 + (y2 - y1) * t);
  }
  const unique = [...new Set(hits.map((value) => Number(value.toFixed(6))))];
  if (unique.length < 2) return [28.6 - 0.285 * (lo - 80.1), 30.2 - 0.28 * (lo - 80.1)];
  return [Math.min(...unique), Math.max(...unique)];
};

/**
 * A regionally-informed, stylised elevation model for the 3D presentation.
 * It is not a measured DEM: the five physiographic belts and north-to-south
 * elevation gradient are represented from published Government of Nepal
 * descriptions, with deterministic ridges and valleys for visual continuity.
 */
export const physiographicZone = (lo: number, la: number) => {
  const [southEdge, northEdge] = latitudeBoundsAtLongitude(lo);
  const t = Math.max(0, Math.min(1, (la - southEdge) / Math.max(0.5, northEdge - southEdge)));
  if (t < 0.38) return 0; // Terai
  if (t < 0.49) return 1; // Siwalik / Churia
  if (t < 0.70) return 2; // Middle Mountains and hills
  if (t < 0.86) return 3; // High Mountains
  return 4; // High Himalaya
};

export const terrainElevation = (lo: number, la: number) => {
  const [southEdge, northEdge] = latitudeBoundsAtLongitude(lo);
  const t = Math.max(0, Math.min(1, (la - southEdge) / Math.max(0.5, northEdge - southEdge)));
  const ridgeA = 0.5 + 0.5 * Math.sin((lo - 80.1) * 3.1 + t * 12.5);
  const ridgeB = 0.5 + 0.5 * Math.sin((lo - 79.4) * 6.2 - t * 19.0);
  const fine = Math.sin(lo * 11.7 + la * 7.3) * 0.025 + Math.sin(lo * 24.3 - la * 18.1) * 0.012;
  const crags = Math.pow(Math.abs(Math.sin(lo * 5.3 + la * 3.8) * Math.cos(lo * 8.1 - la * 5.2)), 1.5) * Math.max(0, t - 0.35) * 0.1;
  const mainHimalaya = Math.exp(-Math.pow((t - (0.91 + 0.025 * Math.sin((lo - 80) * 1.2))) / 0.065, 2));
  const highMountainRidge = Math.exp(-Math.pow((t - (0.77 + 0.035 * Math.sin((lo - 80) * 1.65))) / 0.085, 2));
  const middleRidges = Math.pow(Math.max(0, Math.sin((lo - 80) * 2.2 + t * 17)), 2);
  let h: number;
  if (t < 0.38) h = 0.035 + 0.035 * ridgeA + fine;
  else if (t < 0.49) h = 0.12 + 0.12 * ridgeA + 0.055 * ridgeB + fine;
  else if (t < 0.70) h = 0.2 + 0.16 * middleRidges + 0.1 * ridgeB + fine;
  else if (t < 0.86) h = 0.36 + 0.35 * highMountainRidge + 0.13 * ridgeA + fine;
  else h = 0.48 + 0.92 * mainHimalaya + 0.16 * ridgeB + fine;
  // Carve broad valleys between the ridges so the surface is not a solid wall.
  const valley = Math.exp(-Math.pow((t - (0.57 + 0.045 * Math.sin((lo - 80) * 1.4))) / 0.035, 2));
  return Math.max(0.025, h + crags - valley * 0.11);
};

export const surfaceProj = (lo: number, la: number, offset = 0.035): [number, number, number] =>
  proj(lo, la, 0.16 + terrainElevation(lo, la) + offset);

// City coordinates use GeoNames' published city coordinate listing.
export const CITIES: [string, number, number][] = [
  ['Kathmandu', 85.321, 27.702],
  ['Pokhara', 83.969, 28.267],
  ['Biratnagar', 87.270, 26.455],
  ['Bharatpur', 84.436, 27.680],
  ['Butwal', 83.453, 27.691],
];
