import {useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {useStore} from '../app/store';
import {ACCENTS} from '../animations/ChapterExtras';
/** A key light that drifts slowly so terrain relief and scene models catch changing light. */
function Sun() {
  const ref = useRef<THREE.DirectionalLight>(null);
  useFrame(({clock}) => { const l = ref.current; if (!l || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const a = 0.85 + Math.sin(clock.elapsedTime * 0.1) * 0.45; l.position.set(Math.sin(a) * 8, 9, Math.cos(a) * 8); });
  return <directionalLight ref={ref} position={[6, 9, 6]} intensity={1.15} color="#ffe3bd" />;
}
export default function Lighting() {
  const ch = useStore((s) => s.chapter);
  return (<><ambientLight intensity={0.5} color="#6688aa" /><hemisphereLight args={['#a9ccff', '#1b2536', 0.55]} /><Sun /><pointLight position={[0, 12, 6]} intensity={180} color="#88ccff" /><pointLight position={[-10, 4, -8]} intensity={60} color="#ff9966" /><pointLight position={[6, 3, 8]} intensity={35} color={ACCENTS[ch] ?? '#5ee1ff'} /></>);
}
