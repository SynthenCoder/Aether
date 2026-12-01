import {useEffect, useRef, useState} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {atmosphereVert, atmosphereFrag} from '../engine/ShaderLibrary';

type Topology = {
  arcs: number[][][];
  transform: {scale: [number, number]; translate: [number, number]};
  objects: {countries: {geometries: {id?: string; type: string; arcs: any}[]}};
};

const toSphere = (lon: number, lat: number, radius = 3.975): [number, number, number] => {
  const la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
  return [Math.cos(la) * Math.cos(lo) * radius, Math.sin(la) * radius, -Math.cos(la) * Math.sin(lo) * radius];
};

const arcIndexes = (refs: any, result: Set<number>) => {
  if (typeof refs === 'number') result.add(refs < 0 ? ~refs : refs);
  else if (Array.isArray(refs)) refs.forEach(ref => arcIndexes(ref, result));
};

/** Build accurate spherical linework directly from the shared Natural Earth TopoJSON arcs. */
const geometryFromArcs = (topology: Topology, indexes: Set<number>, radius: number) => {
  const positions: number[] = [];
  for (const index of indexes) {
    const arc = topology.arcs[index];
    let x = 0, y = 0;
    const points = arc.map(([dx, dy]) => {
      x += dx; y += dy;
      return [x * topology.transform.scale[0] + topology.transform.translate[0], y * topology.transform.scale[1] + topology.transform.translate[1]] as [number, number];
    });
    for (let i = 1; i < points.length; i++) {
      positions.push(...toSphere(points[i - 1][0], points[i - 1][1], radius), ...toSphere(points[i][0], points[i][1], radius));
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geometry;
};

const buildBoundaryLayers = (topology: Topology) => {
  const useCounts = new Map<number, number>();
  const nepalArcs = new Set<number>();
  const allArcs = new Set<number>();
  for (const country of topology.objects.countries.geometries) {
    const refs = new Set<number>();
    arcIndexes(country.arcs, refs);
    refs.forEach(index => {
      allArcs.add(index);
      useCounts.set(index, (useCounts.get(index) ?? 0) + 1);
      if (country.id === '524') nepalArcs.add(index);
    });
  }

  // Shared arcs are international borders. Single-use arcs are the coastlines / outer land edges.
  const countryArcs = new Set([...allArcs].filter(index => !nepalArcs.has(index)));
  const coastArcs = new Set([...allArcs].filter(index => useCounts.get(index) === 1));
  return {
    countries: geometryFromArcs(topology, countryArcs, 3.985),
    coasts: geometryFromArcs(topology, coastArcs, 3.995),
    nepal: geometryFromArcs(topology, nepalArcs, 4.008)
  };
};

export default function Earth({visible = true}: {visible?: boolean}) {
  const g = useRef<THREE.Group>(null!);
  const [borders, setBorders] = useState<{countries: THREE.BufferGeometry; coasts: THREE.BufferGeometry; nepal: THREE.BufferGeometry} | null>(null);

  useEffect(() => {
    let active = true;
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json')
      .then(response => { if (!response.ok) throw new Error('Could not load country boundaries'); return response.json(); })
      .then((topology: Topology) => {
        if (!active) return;
        setBorders(buildBoundaryLayers(topology));
      })
      .catch(error => console.warn('World outlines unavailable:', error));
    return () => { active = false; };
  }, []);

  useEffect(() => () => {
    borders?.countries.dispose();
    borders?.coasts.dispose();
    borders?.nepal.dispose();
  }, [borders]);

  useFrame((_, dt) => {
    const s = THREE.MathUtils.lerp(g.current.scale.x, visible ? 1 : 0.001, Math.min(1, dt * 3));
    g.current.scale.setScalar(s);
    g.current.visible = s > 0.01;
    g.current.rotation.y += dt * 0.12;
  });

  return (
    <group ref={g}>
      <mesh>
        <sphereGeometry args={[3.95, 96, 64]} />
        <meshBasicMaterial color="#061428" />
      </mesh>
      {borders && <>
        {/* Blue national borders, with a soft halo and a crisp core. */}
        <lineSegments geometry={borders.countries}>
          <lineBasicMaterial color="#087bff" transparent opacity={0.28} depthWrite={false} />
        </lineSegments>
        <lineSegments geometry={borders.countries}>
          <lineBasicMaterial color="#168cff" transparent opacity={0.95} depthWrite={false} />
        </lineSegments>

        {/* Green outer coastlines / continental silhouettes. */}
        <lineSegments geometry={borders.coasts}>
          <lineBasicMaterial color="#00ff78" transparent opacity={0.32} depthWrite={false} />
        </lineSegments>
        <lineSegments geometry={borders.coasts}>
          <lineBasicMaterial color="#20ff8b" transparent opacity={1} depthWrite={false} />
        </lineSegments>

        {/* Nepal is excluded from the blue layer and drawn separately in red. */}
        <lineSegments geometry={borders.nepal}>
          <lineBasicMaterial color="#ff1744" transparent opacity={0.42} depthWrite={false} />
        </lineSegments>
        <lineSegments geometry={borders.nepal}>
          <lineBasicMaterial color="#ff244f" transparent opacity={1} depthWrite={false} />
        </lineSegments>
      </>}
      <mesh scale={1.12}>
        <sphereGeometry args={[4, 64, 48]} />
        <shaderMaterial vertexShader={atmosphereVert} fragmentShader={atmosphereFrag} side={THREE.BackSide} blending={THREE.AdditiveBlending} transparent />
      </mesh>
    </group>
  );
}
