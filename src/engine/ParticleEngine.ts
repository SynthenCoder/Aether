import * as THREE from 'three';
import {inPoly, belt, BELT_COLORS, surfaceProj} from '../geography/GeographicData';
export const rng = (s = 1) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** Points inside Nepal, counts per belt proportional to population share. Cached because the input is deterministic. */
const beltSampleCache = new Map<string, {pos: Float32Array; col: Float32Array; belt: Float32Array}>();
export function sampleBelts(n: number, shares: number[]) {
  const key = `${n}:${shares.join(',')}`;
  const cached = beltSampleCache.get(key);
  if (cached) return cached;
  const r = rng(11), pos = new Float32Array(n * 3), col = new Float32Array(n * 3), b = new Float32Array(n);
  let k = 0;
  for (let s = 0; s < 3; s++) {
    const c = Math.round(n * shares[s]);
    for (let i = 0; i < c && k < n;) {
      const lo = 80 + r() * 8.2, la = 26.3 + r() * 4.1;
      if (!inPoly(lo, la) || belt(lo, la) !== s) continue;
      const p = surfaceProj(lo, la, 0.035 + r() * 0.035);
      pos.set(p, k * 3); col.set(BELT_COLORS[s], k * 3); b[k] = s; k++; i++;
    }
  }
  const result = {pos, col, belt: b};
  beltSampleCache.set(key, result);
  return result;
}
export type Route = {a: THREE.Vector3; b: THREE.Vector3; h: number; n: number; col: number[]};
/** Particles travelling along quadratic bezier routes. */
export class FlowSystem {
  geo = new THREE.BufferGeometry(); pos: Float32Array; ph: Float32Array; sp: Float32Array; ri: Uint16Array; ctl: THREE.Vector3[]; N: number;
  constructor(public routes: Route[]) {
    this.N = routes.reduce((a, r) => a + r.n, 0);
    this.pos = new Float32Array(this.N * 3); this.ph = new Float32Array(this.N); this.sp = new Float32Array(this.N); this.ri = new Uint16Array(this.N);
    this.ctl = routes.map(r => r.a.clone().lerp(r.b, 0.5).add(new THREE.Vector3(0, r.h, 0)));
    const col = new Float32Array(this.N * 3), r = rng(5); let k = 0;
    routes.forEach((rt, j) => { for (let i = 0; i < rt.n; i++) { this.ph[k] = r(); this.sp[k] = 0.08 + r() * 0.08; this.ri[k] = j; col.set(rt.col, k * 3); k++; } });
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3)); this.geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  dispose() { this.geo.dispose(); }
  update(t: number) {
    for (let k = 0; k < this.N; k++) {
      const r = this.routes[this.ri[k]], c = this.ctl[this.ri[k]], u = (this.ph[k] + t * this.sp[k]) % 1, w = 1 - u;
      this.pos[k * 3] = w * w * r.a.x + 2 * w * u * c.x + u * u * r.b.x;
      this.pos[k * 3 + 1] = w * w * r.a.y + 2 * w * u * c.y + u * u * r.b.y;
      this.pos[k * 3 + 2] = w * w * r.a.z + 2 * w * u * c.z + u * u * r.b.z;
    }
    this.geo.attributes.position.needsUpdate = true;
  }
}
