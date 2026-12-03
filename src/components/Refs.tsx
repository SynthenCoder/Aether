import sources from '../data/sources.json';
import {LINKS} from '../data/links';
/** Sources and data notes overlay (chapter 15), with working links. */
export default function Refs({onClose}: {onClose: () => void}) {
  return (<div className="refs" role="dialog" aria-modal="true" aria-label="Sources and data notes"><button onClick={onClose} autoFocus>Close</button>
    <p className="refs-credit">Directed by <b>Bhattarai Sarthak</b> · Assisted by Luliia, Noha, Nikita and Aashish</p>
    <p><b>Source links</b></p>{Object.values(LINKS).map((l) => <div key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a></div>)}
    <p><b>References</b></p>{sources.map((s) => <div key={s}>{s}</div>)}
    <p>Approximate figures are marked ≈. Decade totals in the age pyramid are census counts; the split inside each decade and the 2030/2050 shapes are illustrative. Migration routes are qualitative; destination shares come from the census via published summaries. Labour figures are 2017/18 survey estimates and fertility figures are NDHS 2022 survey estimates, not census counts. See the Data & methods tab in the explorer (key E) and METHODOLOGY.md.</p></div>);
}
