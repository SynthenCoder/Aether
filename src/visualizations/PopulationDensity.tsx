import {useEffect, useMemo} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import pop from '../data/population.json';
import {sampleBelts} from '../engine/ParticleEngine';
import {particleVert, particleFrag} from '../engine/ShaderLibrary';
/** 7,000 particles; counts per belt follow population share. selected: -1 all, 0 Mountain, 1 Hill, 2 Terai */
export default function PopulationDensity({selected = -1}: {selected?: number}) {
  const {geo, mat} = useMemo(() => {
    const d = sampleBelts(7000, pop.belts.map((b) => b.share)), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(d.pos, 3)); g.setAttribute('aColor', new THREE.BufferAttribute(d.col, 3)); g.setAttribute('aBelt', new THREE.BufferAttribute(d.belt, 1));
    const m = new THREE.ShaderMaterial({vertexShader: particleVert, fragmentShader: particleFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: {uTime: {value: 0}, uSel: {value: -1}, uSize: {value: 0.6}}});
    return {geo: g, mat: m};
  }, []);
  useEffect(() => () => { geo.dispose(); mat.dispose(); }, [geo, mat]);
  useFrame(({clock}) => { mat.uniforms.uTime.value = clock.elapsedTime; mat.uniforms.uSel.value = selected; });
  return <points geometry={geo} material={mat} />;
}
