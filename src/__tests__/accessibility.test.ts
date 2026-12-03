import {describe, expect, it} from 'vitest';
import {ACCENTS} from '../animations/ChapterExtras';
/** WCAG 2.x relative luminance and contrast ratio. */
const lum = (hex: string) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const BG = '#04070d', PANEL = '#0a1424';
describe('colour contrast (WCAG AA, 4.5:1 for text)', () => {
  it('meets AA for body, secondary and accent text on the page and panel backgrounds', () => {
    for (const [name, c] of [['fg', '#e8f1ff'], ['dim', '#8aa0c0'], ['gold', '#e2b95f'], ['goldSoft', '#f1d58b'], ['amber', '#ffb454'], ['highContrastDim', '#c3d2e8']]) for (const bg of [BG, PANEL]) expect(contrast(c, bg)).toBeGreaterThan(4.5);
  });
  it('meets AA for every chapter accent colour used as text', () => { for (const a of ACCENTS) { expect(contrast(a, BG)).toBeGreaterThan(4.5); expect(contrast(a, PANEL)).toBeGreaterThan(4.5); } });
  it('meets AA for quiz answer states', () => { expect(contrast('#e8f1ff', '#0a1424')).toBeGreaterThan(7); });
});
