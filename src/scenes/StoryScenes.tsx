import {useMemo, useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import pop from '../data/population.json';
import {useStore} from '../app/store';
import {ACCENTS} from '../animations/ChapterExtras';

/* Conceptual, procedural chapter scenes. Geometry and object counts are visual metaphors, not statistics,
   except HistoryScene, whose bar heights follow the census totals in population.json. */

const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function M({color, metal = 0.2, emissive, glow = 0}: {color: string; metal?: number; emissive?: string; glow?: number}) {
  return <meshStandardMaterial color={color} roughness={0.4} metalness={metal} emissive={emissive ?? color} emissiveIntensity={glow} />;
}
/** Rotates its children slowly (skipped under prefers-reduced-motion). */
function Spin({speed = 0.1, axis = 'y', children, ...rest}: {speed?: number; axis?: 'y' | 'z'; children: React.ReactNode} & Record<string, any>) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (ref.current && !reduced()) ref.current.rotation[axis] += dt * speed; });
  return <group ref={ref} {...rest}>{children}</group>;
}
/** Vertical bobbing / pulsing wrapper. */
function Bob({amp = 0.08, speed = 1, phase = 0, scalePulse = 0, children, ...rest}: {amp?: number; speed?: number; phase?: number; scalePulse?: number; children: React.ReactNode} & Record<string, any>) {
  const ref = useRef<THREE.Group>(null), y0 = (rest.position?.[1] as number) ?? 0;
  useFrame(({clock}) => {
    const g = ref.current; if (!g || reduced()) return;
    const t = clock.elapsedTime * speed + phase;
    g.position.y = y0 + Math.sin(t) * amp;
    if (scalePulse) g.scale.setScalar(1 + Math.sin(t) * scalePulse);
  });
  return <group ref={ref} {...rest}>{children}</group>;
}
function Floor({r = 4.8, color = '#16283a', y = -1.55}: {r?: number; color?: string; y?: number}) {
  const a = ACCENTS[useStore((s) => s.chapter)] ?? '#5ee1ff';
  return <group>
    <mesh position={[0, y, 0]}><cylinderGeometry args={[r, r, 0.18, 96]} /><M color={color} metal={0.5} /></mesh>
    <mesh position={[0, y + 0.09, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[r, 0.035, 8, 128]} /><M color={a} glow={1.2} /></mesh>
    {[0.62, 0.36].map((k) => <mesh key={k} position={[0, y + 0.095, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[r * k, r * k + 0.012, 128]} /><meshBasicMaterial color={a} transparent opacity={0.3} side={THREE.DoubleSide} /></mesh>)}
  </group>;
}
function Figure({color = '#e0b88d', s = 1, ...rest}: {color?: string; s?: number} & Record<string, any>) {
  return <group scale={s} {...rest}><mesh position={[0, 0.3, 0]}><capsuleGeometry args={[0.13, 0.32, 6, 12]} /><M color={color} /></mesh><mesh position={[0, 0.72, 0]}><sphereGeometry args={[0.12, 16, 16]} /><M color="#e3c4a0" /></mesh></group>;
}
function Orbiting({count = 8, radius = 3, color = '#58d9e8', height = 0, speed = 0.25}: {count?: number; radius?: number; color?: string; height?: number; speed?: number}) {
  const pts = useMemo(() => Array.from({length: count}, (_, i) => ({a: i / count * Math.PI * 2, r: radius * (0.78 + (i % 3) * 0.1), y: height + Math.sin(i * 1.7) * 0.4, s: 0.1 + (i % 3) * 0.03})), [count, radius, height]);
  return <Spin speed={speed}>{pts.map((p, i) => <mesh key={i} position={[Math.cos(p.a) * p.r, p.y, Math.sin(p.a) * p.r]}><sphereGeometry args={[p.s, 14, 14]} /><M color={color} glow={0.5} /></mesh>)}</Spin>;
}

export function CultureScene() {
  const flags = useMemo(() => Array.from({length: 14}, (_, i) => ({a: i / 14 * Math.PI * 2, c: ['#4f8fe6', '#f2f2f2', '#e5534b', '#4fb36b', '#f2c94c'][i % 5]})), []);
  return <group>
    <Floor />
    <Bob amp={0.03} speed={0.8}><group position={[0, -1.2, 0]}>
      <mesh><cylinderGeometry args={[1.35, 1.55, 0.3, 40]} /><M color="#d9d2c3" /></mesh>
      <mesh position={[0, 0.55, 0]}><sphereGeometry args={[0.95, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} /><M color="#f1ead9" /></mesh>
      <mesh position={[0, 1.15, 0]}><boxGeometry args={[0.5, 0.42, 0.5]} /><M color="#e6b66a" metal={0.5} /></mesh>
      <mesh position={[0, 1.85, 0]}><coneGeometry args={[0.3, 1, 24]} /><M color="#e6b66a" metal={0.6} /></mesh>
    </group></Bob>
    {[1.9, 2.6, 3.3, 4].map((r, i) => <Spin key={r} axis="z" speed={(i % 2 ? -1 : 1) * (0.08 + i * 0.03)} rotation={[Math.PI / 2 + (i - 1.5) * 0.07, 0, 0]}><mesh><torusGeometry args={[r, 0.028, 8, 120]} /><M color={['#e6b66a', '#65c6bd', '#bd8fe8', '#f08d79'][i]} glow={0.6} /></mesh></Spin>)}
    <Spin speed={-0.05}>{flags.map((f, i) => <mesh key={i} position={[Math.cos(f.a) * 2.3, 0.85 + Math.sin(i * 1.3) * 0.18, Math.sin(f.a) * 2.3]} rotation={[0, -f.a, 0]}><planeGeometry args={[0.34, 0.24]} /><meshStandardMaterial color={f.c} side={THREE.DoubleSide} roughness={0.7} /></mesh>)}</Spin>
    <Orbiting count={18} radius={3.4} color="#e6b66a" height={-0.4} speed={0.18} />
  </group>;
}

export function UrbanScene() {
  const blocks = useMemo(() => Array.from({length: 49}, (_, i) => {
    const gx = i % 7 - 3, gz = Math.floor(i / 7) - 3, d = Math.hypot(gx, gz);
    const h = d < 1.6 ? 1.6 + ((i * 13) % 7) * 0.32 : d < 2.8 ? 0.8 + ((i * 7) % 5) * 0.2 : 0.3 + ((i * 3) % 3) * 0.1;
    return {x: gx * 0.9, z: gz * 0.9, h, d, c: d < 1.6 ? '#5aa5c4' : d < 2.8 ? '#4e8da5' : '#d28e62'};
  }), []);
  return <group>
    <Floor r={4.9} color="#142637" />
    {blocks.map((b, i) => <Bob key={i} amp={reduced() ? 0 : 0.02} speed={1.2} phase={i * 0.4} scalePulse={0}><mesh position={[b.x, -1.45 + b.h / 2, b.z]}><boxGeometry args={[0.6, b.h, 0.6]} /><M color={b.c} glow={b.d < 1.6 ? 0.25 : 0.05} metal={0.35} /></mesh></Bob>)}
    {blocks.filter((b) => b.d < 2.8).flatMap((b, i) => Array.from({length: Math.floor(b.h / 0.34)}, (_, k) => <mesh key={i + '-' + k} position={[b.x, -1.4 + 0.2 + k * 0.34, b.z]}><boxGeometry args={[0.62, 0.05, 0.62]} /><meshStandardMaterial color="#ffe7a8" emissive="#ffd479" emissiveIntensity={0.9} /></mesh>))}
    <Spin speed={0.2}><mesh position={[0, -1.4, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[2.2, 0.03, 8, 100]} /><M color="#f2c94c" glow={0.9} /></mesh></Spin>
    <Spin speed={-0.3}><mesh position={[0, -1.4, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[3.2, 0.025, 8, 100]} /><M color="#7fd1e0" glow={0.7} /></mesh></Spin>
    <Orbiting count={12} radius={3.6} color="#f2c94c" height={0.6} speed={0.35} />
  </group>;
}

export function HouseholdScene() {
  const homes = [{x: -2.6, w: 1.1, n: 2, c: '#d9a76b'}, {x: 0, w: 1.5, n: 4, c: '#75b7a3'}, {x: 2.7, w: 1.9, n: 6, c: '#a88ed6'}];
  return <group>
    <Floor />
    {homes.map((h, k) => <group key={k} position={[h.x, -1.4, 0]}>
      <mesh position={[0, 0.5, 0]}><boxGeometry args={[h.w, 1, 1.2]} /><M color="#c39468" /></mesh>
      <mesh position={[0, 1.3, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[h.w * 0.85, 0.75, 4]} /><M color={h.c} /></mesh>
      <mesh position={[0, 0.35, 0.62]}><boxGeometry args={[0.3, 0.6, 0.05]} /><M color="#273e50" /></mesh>
      <mesh position={[h.w * 0.28, 1.65, 0]}><boxGeometry args={[0.16, 0.4, 0.16]} /><M color="#8a6a50" /></mesh>
      <Bob amp={0.18} speed={0.9} phase={k} position={[h.w * 0.28, 2.1, 0]}><mesh><sphereGeometry args={[0.13, 12, 12]} /><meshStandardMaterial color="#cfd8e3" transparent opacity={0.55} /></mesh></Bob>
      {Array.from({length: h.n}, (_, i) => <Bob key={i} amp={0.04} speed={1.6} phase={i} position={[(i - (h.n - 1) / 2) * 0.3, 0, 1.4]}><Figure color={['#5b9bd5', '#e07b6a', '#f2c94c', '#6bbf8a'][i % 4]} s={i > 3 ? 0.75 : 1} /></Bob>)}
    </group>)}
    <Orbiting count={10} radius={3.8} color="#e6c77b" height={1.4} speed={0.12} />
  </group>;
}

export function EducationScene() {
  return <group>
    <Floor />
    {[0, 1, 2].map((r) => Array.from({length: 5}, (_, c) => <group key={r + '-' + c} position={[(c - 2) * 1.0, -1.3, r * 0.95 - 0.2]}>
      <mesh position={[0, 0.35, 0]}><boxGeometry args={[0.75, 0.07, 0.5]} /><M color={['#dcae6b', '#5d9da9', '#b47a83'][(r + c) % 3]} /></mesh>
      <mesh position={[0, 0.17, 0]}><boxGeometry args={[0.06, 0.34, 0.06]} /><M color="#7a8794" /></mesh>
    </group>))}
    <mesh position={[0, -0.1, -2.1]}><boxGeometry args={[5.4, 1.5, 0.1]} /><M color="#1f4a3f" /></mesh>
    <mesh position={[0, -0.1, -2.04]}><boxGeometry args={[5.5, 1.6, 0.04]} /><M color="#8a6a50" /></mesh>
    <Bob amp={0.15} speed={1} position={[0, 1.0, 0.2]}><Spin speed={0.5}>
      <mesh position={[-0.33, 0, 0]} rotation={[0, 0, 0.35]}><boxGeometry args={[0.6, 0.05, 0.8]} /><M color="#f0e4c4" /></mesh>
      <mesh position={[0.33, 0, 0]} rotation={[0, 0, -0.35]}><boxGeometry args={[0.6, 0.05, 0.8]} /><M color="#f0e4c4" /></mesh>
    </Spin></Bob>
    <Orbiting count={9} radius={2.7} height={1.6} color="#e7c77b" speed={0.22} />
  </group>;
}

export function LabourScene() {
  const gear = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => { if (gear.current && !reduced()) gear.current.rotation.z += dt * 0.6; });
  return <group>
    <Floor r={5} />
    <group position={[-2.8, -1.4, 0]}>
      {[0, 1, 2].map((i) => <mesh key={i} position={[0, 0.1 + i * 0.28, 0]}><cylinderGeometry args={[1.25 - i * 0.28, 1.35 - i * 0.28, 0.22, 36]} /><M color={['#4d8f68', '#5ba578', '#74bb8c'][i]} /></mesh>)}
      {[-0.5, 0.2, 0.7].map((x, i) => <Figure key={i} color="#6bbf8a" s={0.8} position={[x, 0.95 - Math.abs(x) * 0.3, 0.2]} />)}
    </group>
    <group position={[0, -1.4, 0]}>
      <mesh position={[0, 0.5, 0]}><boxGeometry args={[1.8, 1, 1.2]} /><M color="#b88356" /></mesh>
      <mesh position={[0.5, 1.4, 0]}><cylinderGeometry args={[0.14, 0.18, 0.9, 16]} /><M color="#7d5b3d" /></mesh>
      <Bob amp={0.2} speed={1} position={[0.5, 2.1, 0]}><mesh><sphereGeometry args={[0.2, 12, 12]} /><meshStandardMaterial color="#cfd8e3" transparent opacity={0.5} /></mesh></Bob>
      <mesh ref={gear} position={[-0.4, 1.35, 0.1]}><torusGeometry args={[0.38, 0.1, 8, 10]} /><M color="#d4b16d" metal={0.7} glow={0.3} /></mesh>
      <Figure color="#c38b58" s={0.8} position={[0, 0, 0.9]} />
    </group>
    <group position={[2.8, -1.4, 0]}>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 0.3 + i * 0.5, 0]}><boxGeometry args={[1.3 - i * 0.12, 0.42, 1.1 - i * 0.1]} /><meshStandardMaterial color="#5d8fb6" roughness={0.2} metalness={0.5} transparent opacity={0.75} /></mesh>)}
      <Figure color="#5d8fb6" s={0.8} position={[0.4, 0, 0.9]} />
    </group>
    <Orbiting count={12} radius={3.9} height={0.6} color="#d4b16d" speed={0.15} />
  </group>;
}

export function FertilityScene() {
  const cols = ['#d98ba7', '#d6a06d', '#6eabc2', '#9e8dc9', '#68b9a3'];
  return <group>
    <Floor r={4} color="#1a2a3c" />
    {cols.map((c, i) => <Bob key={i} amp={0.06} speed={0.9} phase={i * 0.7} scalePulse={0.025} position={[0, -1 + i * 0.5, 0]}>
      <Spin speed={(i % 2 ? -1 : 1) * 0.12}><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.1 + i * 0.4, 0.06, 12, 96]} /><M color={c} glow={0.35} /></mesh>
        <mesh position={[1.1 + i * 0.4, 0, 0]}><sphereGeometry args={[0.13, 14, 14]} /><M color={c} glow={0.8} /></mesh></Spin>
    </Bob>)}
    <Bob amp={0.05} speed={1.4} scalePulse={0.08}><mesh position={[0, 0.2, 0]}><sphereGeometry args={[0.42, 32, 32]} /><M color="#f2d5aa" glow={0.6} /></mesh></Bob>
    <Orbiting count={10} radius={3.2} height={0.2} color="#f2d5aa" speed={0.3} />
  </group>;
}

export function AgeingScene() {
  const steps = [0, 1, 2, 3, 4, 5];
  return <group>
    <Floor />
    {steps.map((i) => <group key={i} position={[-2.6 + i * 0.75, -1.4 + i * 0.22, 0]}>
      <mesh position={[0, 0.1, 0]}><boxGeometry args={[0.7, 0.2 + i * 0.22, 1.1]} /><M color={i % 2 ? '#8ea6bd' : '#c9ab86'} /></mesh>
      <Bob amp={0.02} speed={1.3} phase={i}><Figure color={['#6bbf8a', '#5b9bd5', '#9e8dc9', '#c9ab86', '#a9b4c2', '#cfd6df'][i]} s={0.7 + i * 0.07} position={[0, 0.2 + i * 0.22, 0]} /></Bob>
    </group>)}
    <Spin speed={0.4} position={[2.2, 0.3, 0]}>
      <mesh position={[0, 0.45, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.55, 0.9, 24]} /><M color="#7ecbd0" glow={0.3} /></mesh>
      <mesh position={[0, -0.45, 0]}><coneGeometry args={[0.55, 0.9, 24]} /><M color="#7ecbd0" glow={0.3} /></mesh>
    </Spin>
    <Spin axis="z" speed={-0.15} rotation={[Math.PI / 2.4, 0, 0]}><mesh><torusGeometry args={[3.1, 0.035, 8, 120]} /><M color="#7ecbd0" glow={0.7} /></mesh></Spin>
  </group>;
}

export function InclusionScene() {
  const n = 9;
  return <group>
    <Floor r={4.2} color="#1c3042" />
    <mesh position={[-1.2, -1.2, 1.6]} rotation={[0, 0, 0.28]}><boxGeometry args={[2.2, 0.1, 0.9]} /><M color="#d9ae70" /></mesh>
    <Spin speed={0.12}>{Array.from({length: n}, (_, i) => {
      const a = i / n * Math.PI * 2;
      return <group key={i} position={[Math.cos(a) * 2.3, -1.4, Math.sin(a) * 2.3]}>
        <Bob amp={0.04} speed={1.4} phase={i}><Figure color={['#70bdb2', '#d9ae70', '#b28fd6', '#e0807a', '#6aa3d8'][i % 5]} /></Bob>
        {i === 3 && <mesh position={[0, 0.2, 0.15]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.22, 0.03, 8, 24]} /><M color="#c0c8d2" /></mesh>}
      </group>;
    })}</Spin>
    <Bob amp={0.1} speed={1} scalePulse={0.04} position={[0, 0.4, 0]}><Spin speed={0.5}><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.85, 0.12, 12, 64]} /><M color="#6ebbd0" glow={0.6} /></mesh></Spin></Bob>
  </group>;
}

export function HistoryScene() {
  const series = pop.census as [number, number][];
  const max = Math.max(...series.map((s) => s[1]));
  return <group>
    <Floor r={5} />
    {series.map(([year, total], i) => {
      const h = (total / max) * 3.2, x = -3.15 + i * 0.9;
      return <Bob key={year} amp={0.015} speed={1} phase={i} position={[x, 0, 0]}><mesh position={[0, -1.46 + h / 2, 0]}><boxGeometry args={[0.55, h, 0.55]} /><M color={i === series.length - 1 ? '#7fd8e6' : '#b88c61'} glow={i === series.length - 1 ? 0.45 : 0.08} /></mesh></Bob>;
    })}
    <mesh position={[0, -1.5, 0.45]}><boxGeometry args={[7.4, 0.04, 0.04]} /><M color="#d9c28c" glow={0.4} /></mesh>
    <Orbiting count={9} radius={3.6} height={1.8} color="#7fc5d1" speed={0.14} />
  </group>;
}
