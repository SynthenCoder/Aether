import {EffectComposer, Bloom, Vignette, Noise} from '@react-three/postprocessing';
import {useQuality} from '../app/quality';
export default function PostProcessing() {
  if (useQuality() === 'low') return (<EffectComposer multisampling={0}><Vignette darkness={0.6} offset={0.3} /></EffectComposer>);
  return (<EffectComposer><Bloom intensity={1.05} luminanceThreshold={0.32} luminanceSmoothing={0.4} mipmapBlur /><Vignette darkness={0.65} offset={0.3} /><Noise opacity={0.025} /></EffectComposer>);
}
