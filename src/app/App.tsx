import {useEffect, useMemo, useState} from 'react';
import {Canvas} from '@react-three/fiber';
import SceneManager from './SceneManager';
import Presentation from './Presentation';
import SceneErrorBoundary from '../components/SceneErrorBoundary';
import {useStore} from './store';
import {useQuality} from './quality';
import {CHAPTERS} from '../animations/ChapterAnimations';
import {NARRATION} from '../animations/Narration';

/** True while the tab is hidden, so the render loop can stop and save battery. */
function usePageHidden() {
  const [hidden, setHidden] = useState(typeof document !== 'undefined' && document.hidden);
  useEffect(() => { const f = () => setHidden(document.hidden); document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);
  return hidden;
}
export default function App() {
  const quality = useQuality(), hidden = usePageHidden(), chapter = useStore((s) => s.chapter);
  const webglAvailable = useMemo(() => {
    try {
      const canvas = document.createElement('canvas');
      return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch { return false; }
  }, []);
  if (!webglAvailable) return <main className="scene-fallback" role="alert"><h1>WebGL is unavailable</h1><p>This interactive 3D experience needs browser hardware acceleration and WebGL. Enable hardware acceleration or try a supported desktop browser.</p></main>;
  const c = CHAPTERS[chapter];
  return <>
    <a className="skip" href="#explore-data" onClick={(e: any) => { e.preventDefault(); useStore.getState().set({explorer: true}); }}>Skip the 3D scene: open the data explorer</a>
    <SceneErrorBoundary>
      <div className="scene-wrap" role="img" aria-label={`Interactive 3D scene: ${c.title}. ${c.kicker}.`}>
        <Canvas frameloop={hidden ? 'never' : 'always'} dpr={quality === 'low' ? [1, 1] : [1, 1.5]} camera={{fov: 50, near: 0.1, far: 300, position: [0, 2, 13]}} gl={{antialias: false, powerPreference: quality === 'low' ? 'default' : 'high-performance'}}>
          <SceneManager />
        </Canvas>
      </div>
    </SceneErrorBoundary>
    <div className="sr-only" aria-live="polite" role="status">{`${c.kicker}: ${c.title}. ${NARRATION[chapter] ?? ''}`}</div>
    <Presentation />
  </>;
}
