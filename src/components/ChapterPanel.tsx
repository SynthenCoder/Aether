import {useEffect, useState} from 'react';
import {CHAPTERS} from '../animations/ChapterAnimations';
import {EXTRAS} from '../animations/ChapterExtras';
import {useStore} from '../app/store';
import {click, pulse} from '../audio/SoundEffects';
import {ACCENTS} from '../animations/ChapterExtras';
import {shareScore} from './ShareScore';
import {CHAPTER_LINKS, LINKS} from '../data/links';
const fmt = (v: number, dec = 1, unit = '') => v.toFixed(dec) + (unit === 'M' ? 'M' : unit === '%' ? '%' : unit ? ' ' + unit : '');
/** Two click-to-open cards per chapter: a chart and a one-question quiz. While the quiz is unanswered, the chart and headline data are blurred. */
export default function ChapterPanel() {
  const {chapter: ch, answers, set, goTo, answer} = useStore(), c = CHAPTERS[ch], ex = EXTRAS[ch];
  const [showChart, setShowChart] = useState(false), [showQuiz, setShowQuiz] = useState(false), [pick, setPick] = useState<number | null>(null), [grown, setGrown] = useState(false), [shared, setShared] = useState('');
  useEffect(() => { setShowChart(false); setShowQuiz(false); setPick(null); setShared(''); }, [ch]);
  useEffect(() => { setGrown(false); if (!showChart) return; const t = window.setTimeout(() => setGrown(true), 80); return () => window.clearTimeout(t); }, [showChart, ch]);
  const blur = showQuiz && pick === null;
  const open = showChart || showQuiz;
  useEffect(() => { document.body.classList.toggle('cards-open', open); return () => document.body.classList.remove('cards-open'); }, [open]);
  useEffect(() => { document.body.classList.toggle('quiz-blur', blur); return () => document.body.classList.remove('quiz-blur'); }, [blur]);
  if (!ex) return null;
  const score = Object.values(answers).filter(Boolean).length, total = Object.keys(EXTRAS).length, q = ex.quiz;
  const stopTour = () => { if (useStore.getState().tour) set({tour: false}); };
  return (<>
    <div className="hud dock" onPointerDown={stopTour}>
      <button aria-pressed={showChart} className={showChart ? 'on' : ''} onClick={() => { click(); setShowChart(!showChart); }}>Chart</button>
      <button aria-pressed={showQuiz} className={showQuiz ? 'on' : ''} onClick={() => { click(); setShowQuiz(!showQuiz); }}>Quiz</button>
    </div>
    {(showChart || showQuiz) && <div className="hud cards" onPointerDown={stopTour}>
      {showChart && <section className={'card' + (blur ? ' blurred' : '')} aria-label="Chart">
        <div className="card-body" aria-hidden={blur}>
          <p className="chart-title">{ex.barsTitle}</p>
          <div className="bars">{ex.bars.map((b) => <div className="bar" key={b.label}><span className="bl">{b.label}</span><div className="track"><i style={{width: grown ? Math.min(100, b.value / b.max * 100) + '%' : '0%'}} /></div><span className="bv">{fmt(b.value, b.dec, b.unit)}</span></div>)}</div>
          <p className="src">{ex.barsNote}{c.source ? ' · ' + c.source : ''}</p>
          {CHAPTER_LINKS[ch] && <p className="src links"><b>Source links</b> {CHAPTER_LINKS[ch].map((k) => <a key={k} href={LINKS[k].url} target="_blank" rel="noopener noreferrer">{LINKS[k].label} ↗</a>)}</p>}
        </div>
        {blur && <p className="veil">Answer the quiz to reveal the data</p>}
      </section>}
      {showQuiz && <section className="card" aria-label="Quiz">
        <span className="eyebrow">Quick question</span>
        <p className="lead">{q.q}</p>
        <div className="opts">{q.options.map((o, i) => { const done = pick !== null, state = done ? (i === q.answer ? ' right' : i === pick ? ' wrong' : ' dim') : ''; return <button key={o} className={'opt' + state} disabled={done} onClick={() => { setPick(i); answer(ch, i === q.answer); i === q.answer ? pulse() : click(); }}>{o}</button>; })}</div>
        {pick !== null && <p className="explain" role="status"><b>{pick === q.answer ? 'Correct.' : 'Not quite.'}</b> {q.explain}</p>}
        <div className="quiz-foot"><span>Quiz score {score} / {total}</span>{pick !== null && <button onClick={async () => { click(); setShared('…'); const r = await shareScore(score, total, ACCENTS[ch] ?? '#5ee1ff'); setShared(r === 'shared' ? 'Shared ✓' : r === 'saved' ? 'Image saved ✓' : 'Could not share'); }}>{shared || 'Share score'}</button>}{pick !== null && ch < CHAPTERS.length - 1 && <button onClick={() => { click(); goTo(ch + 1); }}>Next chapter ›</button>}</div>
      </section>}
    </div>}
  </>);
}
