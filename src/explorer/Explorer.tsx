import {useEffect, useRef, useState} from 'react';
import {useStore} from '../app/store';
import {click} from '../audio/SoundEffects';
import CompareView from './CompareView';
import TreemapView from './TreemapView';
import TimeMachine from './TimeMachine';
import ScatterView from './ScatterView';
import MigrationView from './MigrationView';
import MethodsView from './MethodsView';
const TABS = [['compare', 'Compare'], ['map', 'Population map'], ['time', 'Time machine'], ['scatter', 'Explorer'], ['migration', 'Migration'], ['methods', 'Data & methods']] as const;
type Tab = (typeof TABS)[number][0];
/** Full-screen data explorer (loaded on demand). */
export default function Explorer() {
  const set = useStore((s) => s.set), [tab, setTab] = useState<Tab>('compare'), ref = useRef<HTMLDivElement>(null), body = useRef<HTMLDivElement>(null);
  const close = () => set({explorer: false});
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null, el = ref.current!;
    el.querySelector<HTMLElement>('.close')?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); set({explorer: false}); return; }
      if (e.key !== 'Tab') return;
      const f = Array.from(el.querySelectorAll<HTMLElement>('button,input,select,[tabindex="0"],a[href]')).filter((n) => !n.hasAttribute('disabled') && n.tabIndex >= 0); if (!f.length) return;
      const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', key, true); return () => { document.removeEventListener('keydown', key, true); prev?.focus?.(); };
  }, [set]);
  useEffect(() => { body.current?.scrollTo?.(0, 0); }, [tab]);
  return <div className="modal-wrap" onMouseDown={(e: any) => { if (e.target === e.currentTarget) close(); }}>
    <div className="modal wide explorer" role="dialog" aria-modal="true" aria-label="Data explorer" ref={ref}>
      <header><div><span className="eyebrow">Data explorer · Census 2021 and history</span><h2>Explore Nepal’s population</h2></div><button className="close" aria-label="Close data explorer" onClick={close}>×</button></header>
      <div className="tabs" role="tablist" aria-label="Explorer views">{TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} className={'tab' + (tab === k ? ' on' : '')} onClick={() => { click(); setTab(k); }}>{l}</button>)}</div>
      <div className="explorer-body" ref={body}>
        {tab === 'compare' && <CompareView />}{tab === 'map' && <TreemapView />}{tab === 'time' && <TimeMachine />}{tab === 'scatter' && <ScatterView />}{tab === 'migration' && <MigrationView />}{tab === 'methods' && <MethodsView />}
      </div>
    </div>
  </div>;
}
