import PopulationPyramid from './PopulationPyramid';
import {useStore} from '../app/store';
/** Pyramid in projection style (wireframe + translucent) whenever year > 2021 */
export default function FutureProjection() { const year = useStore((s) => s.year); return <PopulationPyramid year={year} />; }
