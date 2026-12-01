import NepalMap from '../../geography/NepalMap';
import ProvinceMap from '../../geography/ProvinceMap';
import DistrictMap from '../../geography/DistrictMap';
import PopulationDensity from '../../visualizations/PopulationDensity';
import {useStore} from '../../app/store';
export default function Distribution() {
  const mode = useStore((s) => s.mode), sel = /^[012]$/.test(mode) ? +mode : -1;
  return (<NepalMap cityLabelStyle="grounded"><PopulationDensity selected={sel} /><ProvinceMap show={mode === 'prov'} /><DistrictMap show={mode === 'prov'} /></NepalMap>);
}
