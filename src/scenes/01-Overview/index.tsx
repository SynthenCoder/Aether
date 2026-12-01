import Earth from '../../geography/Earth';
import NepalMap from '../../geography/NepalMap';
import PopulationDensity from '../../visualizations/PopulationDensity';
import {useStore} from '../../app/store';
export default function Overview() {
  const ch = useStore((s) => s.chapter);
  return (<><Earth visible={ch === 0} /><NepalMap show={ch >= 1} showCities={ch !== 1} showCountryLabel={ch === 1}><PopulationDensity /></NepalMap></>);
}
