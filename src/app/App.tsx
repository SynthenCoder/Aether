import {useMemo} from 'react';
import {Canvas} from '@react-three/fiber';
import SceneManager from './SceneManager';
import Presentation from './Presentation';
import SceneErrorBoundary from '../components/SceneErrorBoundary';

export default function App() {
  const webglAvailable = useMemo(() => {
    try {
      const canvas = document.createElement('canvas');
      return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch { return false; }
  }, []);
  if (!webglAvailable) return <main className="scene-fallback" role="alert"><h1>WebGL is unavailable</h1><p>This interactive 3D experience needs browser hardware acceleration and WebGL. Enable hardware acceleration or try a supported desktop browser.</p></main>;
  return <>
    <SceneErrorBoundary>
      <Canvas dpr={[1, 1.5]} camera={{fov:50,near:0.1,far:300,position:[0,2,13]}} gl={{antialias:false,powerPreference:'high-performance'}}>
        <SceneManager />
      </Canvas>
    </SceneErrorBoundary>
    <Presentation />
  </>;
}
