import {useMemo, useRef, useState} from 'react';
import {useFrame} from '@react-three/fiber';
import {Html} from '@react-three/drei';
import * as THREE from 'three';
import {provinces, surfaceProj} from './GeographicData';
import {hover} from '../audio/SoundEffects';
const TOTAL = 29164578;
export default function ProvinceMap({show = true}: {show?: boolean}) {
  const refs = useRef<THREE.Mesh[]>([]), [h, setH] = useState(-1);
  // drei Html labels render through a portal and may ignore parent group visibility.
  // Don't mount province labels or geometry until the Provinces mode is selected.
  if (!show) return null;
  const geo = useMemo(() => new THREE.CylinderGeometry(0.24, 0.24, 1, 20).translate(0, 0.5, 0), []);
  useFrame((_, dt) => refs.current.forEach((m, i) => { const t = (provinces[i].pop / 1e6) * 0.9; m.scale.y += (t - m.scale.y) * Math.min(1, dt * 3); }));
  return (
    <group>
      {provinces.map((p, i) => { const h_ = (p.pop / 1e6) * 0.9; return (
        <group key={p.name} position={surfaceProj(p.lon, p.lat, 0.035)}>
          <mesh ref={(el) => (refs.current[i] = el!)} geometry={geo} onPointerOver={(e) => { e.stopPropagation(); setH(i); hover(); }} onPointerOut={() => setH(-1)}>
            <meshStandardMaterial color={new THREE.Color().setHSL(0.55 - p.pop / 1.6e7, 0.9, 0.55)} emissive="#113355" />
          </mesh>
          <Html zIndexRange={[4, 0]} position={[0, h_ + 0.35, 0]} center className="plabel">{p.name}</Html>
          {h === i && <Html zIndexRange={[4, 0]} position={[0, h_ + 0.9, 0]} center className="tip"><b>{p.name}</b><br />{p.pop.toLocaleString()} · {((p.pop / TOTAL) * 100).toFixed(1)}%</Html>}
        </group>); })}
    </group>
  );
}
