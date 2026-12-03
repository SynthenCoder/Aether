const tw = () => ({kill() {}});
const to = (o: any, vars: any) => { if (o && typeof o === 'object' && !(o instanceof Element)) { for (const k of Object.keys(vars)) if (typeof vars[k] === 'number' && k in o) o[k] = vars[k]; vars.onUpdate?.(); } return {kill() {}}; };
export default {fromTo: tw, to, delayedCall: (d: number, f: () => void) => { const t = setTimeout(f, d * 1000); return {kill: () => clearTimeout(t)}; }, core: {}};
