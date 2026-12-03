import {useEffect, useRef, useState} from 'react';
import {useStore} from '../app/store';
const ACT_STARTS: Record<number, [string, string]> = {1: ['Act I', 'People & place'], 7: ['Act II', 'Lives & livelihoods'], 12: ['Act III', 'Inclusion & the future']};
/** Between chapters: an accent light-sweep and chapter numeral; a full act title card when a new act begins. */
export default function Transitions() {
  const {chapter, started, director} = useStore(), prev = useRef(chapter), [card, setCard] = useState<{k: number; act: [string, string] | null} | null>(null);
  useEffect(() => {
    if (!started || prev.current === chapter) { prev.current = chapter; return; }
    prev.current = chapter; const act = ACT_STARTS[chapter] ?? null;
    setCard({k: chapter, act}); const t = window.setTimeout(() => setCard(null), act ? (director ? 3600 : 2600) : 1300);
    return () => window.clearTimeout(t);
  }, [chapter, started, director]);
  if (!card) return null;
  return (<div className="hud wipe-wrap" key={card.k} aria-hidden="true"><div className="wipe" />
    {card.act && <div className="act-card"><span>{card.act[0]}</span><b>{card.act[1]}</b></div>}
    <div className="num">{String(card.k).padStart(2, '0')}</div></div>);
}
