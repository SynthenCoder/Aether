import {useSyncExternalStore} from 'react';
export function create<S>(init: (set: (p: any) => void, get: () => S) => S) {
  let state: S; const ls = new Set<() => void>();
  const set = (p: any) => { const n = typeof p === 'function' ? p(state) : p; state = {...state, ...n}; ls.forEach((l) => l()); };
  const get = () => state; state = init(set, get);
  const hook: any = (sel: (s: S) => any = (s) => s) => useSyncExternalStore((cb) => { ls.add(cb); return () => ls.delete(cb); }, () => sel(state));
  hook.getState = get; hook.setState = set; return hook;
}
