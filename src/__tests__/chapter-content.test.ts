import {describe, expect, it} from 'vitest';
import {CHAPTERS} from '../animations/ChapterAnimations';
import {ACCENTS, EXTRAS} from '../animations/ChapterExtras';
import {NARRATION} from '../animations/Narration';

const withFacts = CHAPTERS.map((c, i) => [c, i] as const).filter(([c]) => c.facts);

describe('chapter content integrity', () => {
  it('gives every fact a reference year, and every factual chapter a source and scene note', () => {
    expect(withFacts.length).toBe(9);
    for (const [c] of withFacts) {
      expect(c.facts!.length).toBe(3);
      for (const f of c.facts!) { expect(f.year.length).toBeGreaterThan(0); expect(f.text.length).toBeGreaterThan(20); }
      expect(c.source).toBeTruthy(); expect(c.scene).toBeTruthy();
    }
  });
  it('has one accent colour per chapter', () => {
    expect(ACCENTS).toHaveLength(CHAPTERS.length);
    for (const a of ACCENTS) expect(a).toMatch(/^#[0-9a-f]{6}$/i);
  });
  it('keeps chart bars within their scale and gives each chapter exactly one well-formed quiz question', () => {
    for (const [, i] of withFacts) {
      const e = EXTRAS[i]; expect(e).toBeDefined();
      for (const b of e.bars) { expect(b.value).toBeGreaterThan(0); expect(b.value).toBeLessThanOrEqual(b.max); }
      expect(typeof e.quiz.q).toBe('string');
      expect(new Set(e.quiz.options).size).toBe(e.quiz.options.length);
      expect(e.quiz.answer).toBeGreaterThanOrEqual(0); expect(e.quiz.answer).toBeLessThan(e.quiz.options.length);
    }
  });
  it('keeps quiz answers consistent with the chapter facts', () => {
    const correct = (i: number) => EXTRAS[i].quiz.options[EXTRAS[i].quiz.answer];
    const text = (i: number) => CHAPTERS[i].facts!.map((f) => f.text).join(' ');
    expect(text(4)).toContain(correct(4)); expect(text(10)).toContain(correct(10));
    expect(text(8)).toContain(correct(8).replace('%', '')); expect(text(11)).toContain('10.21');
  });
  it('has one short narration line per chapter', () => {
    expect(NARRATION).toHaveLength(CHAPTERS.length);
    for (const n of NARRATION) { expect(n.length).toBeGreaterThan(40); expect(n.split(/\s+/).length).toBeLessThanOrEqual(45); }
  });
});
