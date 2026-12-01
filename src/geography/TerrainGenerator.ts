import * as THREE from 'three';
import {inPoly, proj, terrainElevation, physiographicZone} from './GeographicData';

const zoneColors = ['#86a96a', '#718d5b', '#4f8064', '#77877e', '#aebbc2'];
const snow = new THREE.Color('#e9f0f2');

/** Build a continuous, smoothly shaded terrain surface clipped to Nepal's simplified outline. */
export function createNepalTerrain(step = 0.03) {
  const minLon = 80.05, maxLon = 88.18, minLat = 26.35, maxLat = 30.38;
  const cols = Math.ceil((maxLon - minLon) / step), rows = Math.ceil((maxLat - minLat) / step);
  const positions: number[] = [], colors: number[] = [], indices: number[] = [];
  const vertexIds = new Map<string, number>();
  const color = new THREE.Color();

  const gridLon = (col: number) => Math.min(maxLon, minLon + col * step);
  const gridLat = (row: number) => Math.min(maxLat, minLat + row * step);
  const vertex = (col: number, row: number) => {
    const key = `${col}:${row}`;
    const found = vertexIds.get(key);
    if (found !== undefined) return found;
    const lo = gridLon(col), la = gridLat(row);
    const p = proj(lo, la, 0.16 + terrainElevation(lo, la));
    const id = positions.length / 3;
    positions.push(p[0], p[1], p[2]);
    const zone = physiographicZone(lo, la), elevation = terrainElevation(lo, la);
    color.set(zoneColors[zone]);
    if (zone === 4) color.lerp(snow, THREE.MathUtils.smoothstep(elevation, 0.98, 1.42) * 0.92);
    if (zone === 3) color.lerp(snow, THREE.MathUtils.smoothstep(elevation, 0.88, 1.18) * 0.22);
    colors.push(color.r, color.g, color.b);
    vertexIds.set(key, id);
    return id;
  };

  for (let row = 0; row < rows; row++) {
    const lat0 = gridLat(row), lat1 = gridLat(row + 1);
    for (let col = 0; col < cols; col++) {
      const lon0 = gridLon(col), lon1 = gridLon(col + 1);
      if (![inPoly(lon0, lat0), inPoly(lon1, lat0), inPoly(lon1, lat1), inPoly(lon0, lat1)].every(Boolean)) continue;
      const a = vertex(col, row), b = vertex(col + 1, row), c = vertex(col + 1, row + 1), d = vertex(col, row + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
