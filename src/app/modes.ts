import {useStore} from './store';
import {CHAPTERS} from '../animations/ChapterAnimations';
import {narrator} from '../audio/Narrator';
const enterFs = () => { try { document.documentElement.requestFullscreen?.().catch(() => undefined); } catch { /* not allowed */ } };
export const leaveFs = () => { try { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => undefined); } catch { /* ignore */ } };
export function togglePresenter() { const s = useStore.getState(), on = !s.presenter; s.set({presenter: on, menu: false, help: false}); if (on) enterFs(); else leaveFs(); }
export function toggleTour() { const s = useStore.getState(); if (!s.tour && s.chapter >= CHAPTERS.length - 1) s.goTo(1); s.set({tour: !s.tour, menu: false, help: false, ...(!s.tour ? {captions: true} : {})}); }
/** Director's Mode: a hands-free documentary. Full screen, letterboxed, narrated, word-synced subtitles, auto-advancing when each narration ends. */
export function startDirector() { const s = useStore.getState(); s.set({director: true, presenter: true, captions: true, narrate: true, tour: false, menu: false, help: false, explorer: false, refs: false}); if (s.chapter !== 1) s.goTo(1); enterFs(); }
export function stopDirector() { useStore.getState().set({director: false, presenter: false, wordIndex: -1}); narrator.stop(); leaveFs(); }
