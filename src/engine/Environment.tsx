import {useEffect, useMemo, useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {rng} from './ParticleEngine';
export default function Environment() {
  const geo = useMemo(() => {
    const r = rng(3), a: number[] = [];
    for (let i = 0; i < 1800; i++) { const v = new THREE.Vector3(r() - .5, r() - .5, r() - .5).normalize().multiplyScalar(90 + r() * 60); a.push(v.x, v.y, v.z); }
    return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(a, 3));
  }, []);
  const stars = useRef<THREE.Points>(null);
  useFrame((_, dt) => { if (stars.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) stars.current.rotation.y += dt * 0.004; });
  useEffect(() => () => geo.dispose(), [geo]);
  return (<><color attach="background" args={['#04070d']} /><fogExp2 attach="fog" args={['#04070d', 0.016]} /><points ref={stars} geometry={geo}><pointsMaterial size={0.55} color="#9bb8ff" fog={false} sizeAttenuation /></points></>);
}
