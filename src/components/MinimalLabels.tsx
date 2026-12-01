import {CHAPTERS} from '../animations/ChapterAnimations';
import {useStore} from '../app/store';
import pop from '../data/population.json';
import projections from '../data/projections.json';
import DataCounter from './DataCounter';
export default function MinimalLabels() {
  const {chapter, mode, year} = useStore();
  let stats = CHAPTERS[chapter].stats;
  if (chapter === 2) {
    stats = /^[012]$/.test(mode)
      ? [{text: (pop.belts[+mode].share * 100).toFixed(1) + '%', label: pop.belts[+mode].name + ' belt'}, {text: pop.belts[+mode].label, label: 'People · approx.'}]
      : mode === 'prov' ? [{text: '7', label: 'Provinces · hover a column'}] : pop.belts.map((b) => ({text: (b.share * 100).toFixed(1) + '%', label: b.name + ' · ' + b.label}));
  }
  if (chapter === 14) {
    const total = year === 2021 ? '29.16M' : '≈' + (projections.unWpp2024MediumApproxMillion as any)[year] + 'M';
    stats = [{text: total, label: year > 2021 ? 'Approx. projected population' : 'Census 2021'}, {text: 'Illustrative', label: 'Age profile · not an official projection'}];
  }
  return <div className="hud stats" key={chapter + mode + year}>{stats.map((s) => <DataCounter key={s.label} {...s} />)}</div>;
}
