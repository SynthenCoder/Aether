import {EffectComposer, Bloom, Vignette, Noise} from '@react-three/postprocessing';
export default function PostProcessing() {
  return (<EffectComposer><Bloom intensity={1.05} luminanceThreshold={0.32} luminanceSmoothing={0.4} mipmapBlur /><Vignette darkness={0.65} offset={0.3} /><Noise opacity={0.025} /></EffectComposer>);
}
