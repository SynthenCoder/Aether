import {useEffect, useRef} from 'react';
import {CHAPTERS} from '../animations/ChapterAnimations';
import {reveal} from '../animations/Transitions';
import {useStore} from '../app/store';
export default function ChapterTitle() {
  const ch = useStore((s) => s.chapter), ref = useRef<HTMLDivElement>(null);
  useEffect(() => { reveal(ref.current); }, [ch]);
  return (<div className="hud title" ref={ref}><small>{CHAPTERS[ch].kicker}</small><h1>{CHAPTERS[ch].title}</h1></div>);
}
