import { describe, expect, it } from 'vitest';
import { progressAria, targetProgressLabel } from './progress';

describe('progressAria', () => {
  it('keeps aria-valuenow inside 0 to 100 and reports the real figure as text', () => {
    expect(progressAria(42.4)).toEqual({ now: 42, text: '42%' });
    expect(progressAria(250)).toEqual({ now: 100, text: '250%' });
    expect(progressAria(-5)).toEqual({ now: 0, text: '-5%' });
    expect(progressAria(0)).toEqual({ now: 0, text: '0%' });
  });
});

describe('targetProgressLabel (BUG-027)', () => {
  const target = { categoryName: 'Investments', actualPercent: 0, targetPercent: 25, reached: false };

  it('describes progress while the target is not met', () => {
    expect(targetProgressLabel(target)).toBe('Investments 0% of 25% target');
    expect(targetProgressLabel({ ...target, categoryName: 'Emergency fund', actualPercent: 6.3, targetPercent: 10 })).toBe('Emergency fund 6.3% of 10% target');
  });

  it('says reached only once it is', () => {
    expect(targetProgressLabel({ ...target, actualPercent: 25, reached: true })).toBe('Investments target reached');
  });
});
