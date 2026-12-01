import {useState} from 'react';
import {Html} from '@react-three/drei';
import districts from '../data/districts.json';
import {surfaceProj} from './GeographicData';
import {hover} from '../audio/SoundEffects';
export default function DistrictMap({show = true}: {show?: boolean}) {
  const [h, setH] = useState(-1);
  if (!show) return null;
  return (<group>{districts.map((d, i) => (
    <group key={d.name} position={surfaceProj(d.lon, d.lat, 0.035)}>
      <mesh onPointerOver={(e) => { e.stopPropagation(); setH(i); hover(); }} onPointerOut={() => setH(-1)}><sphereGeometry args={[0.06, 10, 10]} /><meshBasicMaterial color="#ff5c8a" toneMapped={false} /></mesh>
      {h === i && <Html zIndexRange={[4, 0]} position={[0, 0.3, 0]} center className="tip"><b>{d.name}</b> · {d.province}<br />{d.pop ? d.pop.toLocaleString() : 'see NSO 2021 table'}</Html>}
    </group>))}</group>);
}
