import {useEffect, useMemo, useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {Html} from '@react-three/drei';
import * as THREE from 'three';
import age from '../data/age-structure.json';
import proj from '../data/projections.json';
export const GENDER_COLORS = {male: '#4d8dff', female: '#f36ba8'};
const norm = (a: number[]) => { const s = a.reduce((x, y) => x + y, 0); return a.map((v) => (v * 100) / s); };
export const pyramidFor = (year: number) => { const b = norm(age.schematic2021), t = norm(age.illustrative2050), k = (proj.blend as any)[year] ?? 0; return b.map((v, i) => v * (1 - k) + t[i] * k); };
export default function PopulationPyramid({year = 2021, show = true}: {year?: number; show?: boolean}) {
  const refs = useRef<THREE.Mesh[]>([]), mats = useRef<THREE.MeshStandardMaterial[]>([]);
  const geo = useMemo(() => new THREE.BoxGeometry(1, 0.34, 1.2).translate(0.5, 0, 0), []);
  const fem = 0.5, isProj = year > 2021;
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame((_, dt) => {
    const a = pyramidFor(year);
    refs.current.forEach((m, k) => { const i = k >> 1, f = k & 1, w = show ? a[i] * (f ? fem : 1 - fem) : 0.001; m.scale.x += (Math.max(0.001, w * 1.0) * (f ? 1 : -1) - m.scale.x) * Math.min(1, dt * 4); });
    mats.current.forEach((m) => { m.opacity += ((isProj ? 0.55 : 1) - m.opacity) * Math.min(1, dt * 4); m.wireframe = isProj; });
  });
  return (
    <group position={[0, -3.2, 0]}>
      {Array.from({length: 34}).map((_, k) => { const i = k >> 1, f = k & 1; return (
        <mesh key={k} ref={(el) => (refs.current[k] = el!)} geometry={geo} position={[f ? 0.05 : -0.05, i * 0.4, 0]} scale={[0.001, 1, 1]}>
          <meshStandardMaterial ref={(el) => (mats.current[k] = el!)} color={f ? GENDER_COLORS.female : GENDER_COLORS.male} emissive={f ? '#55203b' : '#172e61'} transparent side={THREE.DoubleSide} />
        </mesh>); })}
      {[0, 4, 8, 12, 16].map((i) => <Html zIndexRange={[4, 0]} key={i} position={[0, i * 0.4, 0.8]} center className="plabel">{age.labels[i]}</Html>)}
      <Html zIndexRange={[4, 0]} position={[-3, -0.6, 0]} center className="plabel">MALE</Html><Html zIndexRange={[4, 0]} position={[3, -0.6, 0]} center className="plabel">FEMALE</Html>
    </group>
  );
}
