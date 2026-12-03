import {useEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {Sparkles, ContactShadows} from '@react-three/drei';
import {ACCENTS} from '../animations/ChapterExtras';
import {useFrame, useThree} from '@react-three/fiber';
import {CameraController} from '../engine/CameraController';
import Lighting from '../engine/Lighting';
import Environment from '../engine/Environment';
import PostProcessing from '../engine/PostProcessing';
import {useStore} from './store';
import {useQuality} from './quality';
import Overview from '../scenes/01-Overview';
import Distribution from '../scenes/02-Distribution';
import AgeDTM from '../scenes/03-Age-DTM';
import Migration from '../scenes/04-Migration';
import Future from '../scenes/05-Future';
import Conclusion from '../scenes/06-Conclusion';
import {CultureScene,UrbanScene,HouseholdScene,EducationScene,LabourScene,FertilityScene,AgeingScene,InclusionScene,HistoryScene} from '../scenes/StoryScenes';
// Index 0 is the prologue; 1–15 are the numbered documentary chapters.
const SCENES = [Overview,Overview,Distribution,AgeDTM,CultureScene,UrbanScene,Migration,HouseholdScene,EducationScene,LabourScene,FertilityScene,AgeingScene,InclusionScene,HistoryScene,Future,Conclusion];
export default function SceneManager() {
  const ch = useStore((s) => s.chapter), quality = useQuality(), {camera, gl} = useThree(), ctl = useMemo(() => new CameraController(), []);
  useEffect(() => { ctl.flyTo(ch); }, [ch]);
  useEffect(() => {
    const el = gl.domElement; let lx = 0, ly = 0;
    const down = (e: PointerEvent) => { lx = e.clientX; ly = e.clientY; ctl.startDrag(); };
    const move = (e: PointerEvent) => { if (!ctl.dragging) return; ctl.drag(e.clientX - lx, e.clientY - ly); lx = e.clientX; ly = e.clientY; };
    const up = () => ctl.endDrag(), cancel = () => ctl.endDrag(), wheel = (e: WheelEvent) => ctl.wheel(e.deltaY);
    el.style.touchAction = 'none'; el.addEventListener('pointerdown', down); window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', cancel); el.addEventListener('pointercancel', cancel); el.addEventListener('wheel', wheel, {passive: true});
    return () => { el.style.touchAction = ''; el.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); el.removeEventListener('pointercancel', cancel); el.removeEventListener('wheel', wheel); };
  }, []);
  useFrame((_, dt) => ctl.update(camera, Math.min(dt, 0.05)));
  const rig = useRef<THREE.Group>(null), story = (ch >= 4 && ch <= 5) || (ch >= 7 && ch <= 13);
  // Gentle pointer parallax on the conceptual chapter scenes only.
  useFrame(({pointer}, dt) => { const g = rig.current; if (!g) return; const on = story && !window.matchMedia('(prefers-reduced-motion: reduce)').matches, k = Math.min(1, dt * 2.2); g.rotation.y += ((on ? pointer.x * 0.07 : 0) - g.rotation.y) * k; g.rotation.x += ((on ? -pointer.y * 0.035 : 0) - g.rotation.x) * k; });
  const Scene = SCENES[ch] ?? Conclusion;
  return (<><Environment /><Lighting /><group ref={rig}><Scene />{story && quality === 'high' && <><Sparkles key={ch} count={70} scale={[10, 5, 10]} size={2.4} speed={0.25} opacity={0.75} noise={0.6} color={ACCENTS[ch] ?? '#5ee1ff'} /><ContactShadows position={[0, -1.455, 0]} opacity={0.55} scale={12} blur={2.6} far={3.2} resolution={512} color="#000814" /></>}</group><PostProcessing /></>);
}
