import {BELT_COLORS, BELT_NAMES} from '../geography/GeographicData';
import {useStore} from '../app/store';
import {click} from '../audio/SoundEffects';
export default function InteractiveLegend() {
  const {chapter, mode, set} = useStore();
  if (chapter !== 2) return null;
  return (<div className="hud legend">{BELT_NAMES.map((n, i) => (
    <div key={n} style={{cursor: 'pointer', opacity: mode === String(i) || mode === 'all' ? 1 : 0.5}} onClick={() => { click(); if (chapter === 2) set({mode: mode === String(i) ? 'all' : String(i)}); }}>
      <i style={{background: `rgb(${BELT_COLORS[i].map((c) => Math.round(c * 255)).join(',')})`}} />{n}</div>))}</div>);
}
