import {useMemo} from 'react';
import {useStore, Quality} from './store';
const KEY = 'nepal-atlas-quality';
/** Picks 'low' for small/slow/low-memory/data-saver devices; otherwise 'high'. */
export function detectQuality(): 'high' | 'low' {
  try {
    const nav = navigator as any, cores = nav.hardwareConcurrency || 8, mem = nav.deviceMemory || 8;
    const coarse = window.matchMedia('(pointer: coarse)').matches, small = Math.min(window.innerWidth, window.innerHeight) < 700;
    return cores <= 4 || mem <= 4 || (coarse && small) || !!nav.connection?.saveData ? 'low' : 'high';
  } catch { return 'high'; }
}
export function loadQuality(): Quality { try { const v = localStorage.getItem(KEY); if (v === 'high' || v === 'low' || v === 'auto') return v; } catch { /* storage blocked */ } return 'auto'; }
export function setQuality(q: Quality) { useStore.getState().set({quality: q}); try { localStorage.setItem(KEY, q); } catch { /* storage blocked */ } }
export const resolveQuality = (q: Quality): 'high' | 'low' => (q === 'auto' ? detectQuality() : q);
export const currentQuality = () => resolveQuality(useStore.getState().quality);
export function useQuality(): 'high' | 'low' { const q = useStore((s) => s.quality); return useMemo(() => resolveQuality(q), [q]); }
