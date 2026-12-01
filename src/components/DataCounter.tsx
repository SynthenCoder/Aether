import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import type {Stat} from '../animations/ChapterAnimations';
export default function DataCounter({to = 0, dec = 0, suffix = '', text, label}: Stat) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (text || !ref.current) return;
    const o = {v: 0}, tw = gsap.to(o, {v: to, duration: 1.6, ease: 'power2.out', onUpdate: () => { if (ref.current) ref.current.textContent = o.v.toFixed(dec) + suffix; }});
    return () => { tw.kill(); };
  }, [to, dec, suffix, text]);
  return (<div className="stat"><b ref={ref as any}>{text ?? '0'}</b><span>{label}</span></div>);
}
