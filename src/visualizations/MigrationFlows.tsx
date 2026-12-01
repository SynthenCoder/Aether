import {useEffect, useMemo} from 'react';
import {useFrame} from '@react-three/fiber';
import {Html} from '@react-three/drei';
import * as THREE from 'three';
import mig from '../data/migration.json';
import {surfaceProj} from '../geography/GeographicData';
import {FlowSystem, Route} from '../engine/ParticleEngine';
const V = (a: number[]) => new THREE.Vector3(a[0], a[1], a[2]);
export default function MigrationFlows() {
  const KTM = V(surfaceProj(85.321, 27.702, 0.045)), PKR = V(surfaceProj(83.969, 28.267, 0.045));
  const fs = useMemo(() => {
    const r: Route[] = [];
    mig.internal.forEach(([lo, la, d]: any) => r.push({a: V(surfaceProj(lo, la, 0.045)), b: d === 'KTM' ? KTM : PKR, h: 0.8, n: 110, col: [0.35, 0.9, 1]}));
    mig.destinations.forEach((d, i) => r.push({a: KTM.clone(), b: V(d.pos), h: 3 + i * 0.7, n: i === 0 ? 150 : 130, col: [1, 0.36, 0.55]}));
    return new FlowSystem(r);
  }, []);
  useEffect(() => () => fs.dispose(), [fs]);
  useFrame(({clock}) => fs.update(clock.elapsedTime));
  return (
    <group>
      <points geometry={fs.geo}><pointsMaterial size={0.13} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points>
      {mig.destinations.map((d) => <Html zIndexRange={[4, 0]} key={d.name} position={[d.pos[0], d.pos[1] + 0.7, d.pos[2]]} center className="plabel" style={{color: '#ff9ab8'}}>{d.name}</Html>)}
    </group>
  );
}
