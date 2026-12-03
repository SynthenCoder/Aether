import {useQuality} from '../app/quality';
import {ReactNode, useLayoutEffect, useMemo, useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import {Html, Line} from '@react-three/drei';
import * as THREE from 'three';
import {POLY, proj, CITIES, surfaceProj} from './GeographicData';
import {createNepalTerrain} from './TerrainGenerator';

type CityLabelStyle = 'floating' | 'grounded';
type Props = {show?: boolean; children?: ReactNode; showCities?: boolean; showCountryLabel?: boolean; cityLabelStyle?: CityLabelStyle};

export default function NepalMap({show = true, children, showCities = true, showCountryLabel = false, cityLabelStyle = 'floating'}: Props) {
  const g = useRef<THREE.Group>(null!), terrainMaterial = useMemo(() => new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.94, metalness: 0.02, side: THREE.DoubleSide}), []);
  const geo = useMemo(() => {
    const s = new THREE.Shape(POLY.map(([lo, la]) => { const p = proj(lo, la); return new THREE.Vector2(p[0], -p[2]); }));
    const e = new THREE.ExtrudeGeometry(s, {depth: 0.16, bevelEnabled: false}); e.rotateX(-Math.PI / 2); return e;
  }, []);
  const outline = useMemo(() => [...POLY, POLY[0]].map(([lo, la]) => new THREE.Vector3(...surfaceProj(lo, la, 0.045))), []);
  const quality = useQuality(), terrain = useMemo(() => createNepalTerrain(quality === 'low' ? 0.05 : 0.03), [quality]);
  const countryLabel = surfaceProj(84.1, 28.35, 0.07);

  useLayoutEffect(() => () => { geo.dispose(); terrain.dispose(); terrainMaterial.dispose(); }, [geo, terrain, terrainMaterial]);
  useFrame((_, dt) => {
    const s = THREE.MathUtils.lerp(g.current.scale.x, show ? 1 : 0.001, Math.min(1, dt * 3));
    g.current.scale.setScalar(s); g.current.visible = s > 0.01;
  });

  return (
    <group ref={g} scale={0.001}>
      <mesh geometry={geo}><meshStandardMaterial color="#10243a" emissive="#071525" roughness={0.88} /></mesh>
      <mesh geometry={terrain} material={terrainMaterial} receiveShadow castShadow />
      <Line points={outline} color="#ff1744" lineWidth={5} transparent opacity={0.28} toneMapped={false} />
      <Line points={outline} color="#ff244f" lineWidth={2.5} toneMapped={false} />
      {showCountryLabel && <Html position={countryLabel} center className="country-label" zIndexRange={[4, 0]}>NEPAL</Html>}
      {show && showCities && CITIES.map(([name, lon, lat]) => {
        const p = surfaceProj(lon, lat, 0.06);
        const grounded = cityLabelStyle === 'grounded';
        return (
          <group key={name} position={p}>
            <mesh><sphereGeometry args={[0.055, 12, 12]} /><meshBasicMaterial color="#fff" toneMapped={false} /></mesh>
            <Html position={grounded ? [0.08, -0.02, 0] : [0, 0.28, 0]} center className={grounded ? 'clabel grounded' : 'clabel'} zIndexRange={[4, 0]}>
              {name}
            </Html>
          </group>
        );
      })}
      {children}
    </group>
  );
}
