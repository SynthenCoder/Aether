import {create} from 'zustand';
import {CHAPTERS} from '../animations/ChapterAnimations';
type S = {chapter: number; mode: string; year: number; refs: boolean; started: boolean; focus: number | null; menu: boolean; help: boolean; tour: boolean; presenter: boolean; captions: boolean; narrate: boolean; answers: Record<number, boolean>; set: (p: Partial<S>) => void; goTo: (i: number) => void; answer: (c: number, ok: boolean) => void};
export const useStore = create<S>((set) => ({
  chapter: 0, mode: 'all', year: 2021, refs: false, started: false, focus: null, menu: false, help: false, tour: false, presenter: false, captions: false, narrate: false, answers: {},
  set: (p) => set(p as any),
  goTo: (i) => set((state) => { const next = Math.max(0, Math.min(CHAPTERS.length - 1, i)); return next === state.chapter ? {} : {chapter: next, mode: 'all', year: next === 14 ? 2030 : 2021, refs: false, focus: null, menu: false}; }),
  answer: (c, ok) => set((state) => ({answers: {...state.answers, [c]: ok}})),
}));
