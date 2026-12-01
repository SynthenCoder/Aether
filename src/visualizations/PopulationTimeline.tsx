import {useRef, useState} from 'react';
import {useFrame} from '@react-three/fiber';
import {Html} from '@react-three/drei';
import * as THREE from 'three';
import pop from '../data/population.json';
import {hover} from '../audio/SoundEffects';
/** Census totals 1952–2021 (historical only). Bars grow in sequence. */
export default function PopulationTimeline() {
  const refs = useRef<THREE.Mesh[]>([]), t = useRef(0), [h, setH] = useState(-1);
  useFrame((_, dt) => { t.current += dt; refs.current.forEach((m, i) => { const tg = t.current > 0.8 + i * 0.6 ? pop.census[i][1] * 0.14 : 0.001; m.scale.y += (tg - m.scale.y) * Math.min(1, dt * 4); }); });
  return (
    <group>
      {pop.census.map(([y, v], i) => (
        <group key={y} position={[-5.4 + i * 1.55, 0, 4.2]}>
          <mesh ref={(el) => (refs.current[i] = el!)} scale={[1, 0.001, 1]} onPointerOver={() => { setH(i); hover(); }} onPointerOut={() => setH(-1)}>
            <boxGeometry args={[0.7, 1, 0.7]} />
            <meshStandardMaterial color="#ffb454" emissive="#553300" />
          </mesh>
          <Html zIndexRange={[4, 0]} position={[0, -0.3, 0]} center className="plabel">{y}</Html>
          {h === i && <Html zIndexRange={[4, 0]} position={[0, v * 0.14 + 0.5, 0]} center className="tip">{y}: {v}M</Html>}
        </group>))}
    </group>
  );
}
