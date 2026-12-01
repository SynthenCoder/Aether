import {useStore} from '../app/store';
import {ACCENTS} from '../animations/ChapterExtras';
export default function Lighting() {
  const ch = useStore((s) => s.chapter);
  return (<><ambientLight intensity={0.5} color="#6688aa" /><hemisphereLight args={['#a9ccff', '#1b2536', 0.55]} /><directionalLight position={[6, 9, 6]} intensity={1.15} color="#ffe3bd" /><pointLight position={[0, 12, 6]} intensity={180} color="#88ccff" /><pointLight position={[-10, 4, -8]} intensity={60} color="#ff9966" /><pointLight position={[6, 3, 8]} intensity={35} color={ACCENTS[ch] ?? '#5ee1ff'} /></>);
}
