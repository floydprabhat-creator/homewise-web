import { describe, expect, it } from 'vitest';
import { checkAmount, checkSplit, normalizeAmount, type SplitDraft } from './schemas';

describe('checkAmount (monthly budget)', () => {
  it('accepts whole rupees, paise and Indian grouping', () => {
    expect(checkAmount('60000')).toBeUndefined();
    expect(checkAmount('1,00,000.50')).toBeUndefined();
    expect(checkAmount('0.50')).toBeUndefined();
  });

  it('asks for a value when empty and rejects zero', () => {
    expect(checkAmount('')).toBe('Enter your monthly budget');
    expect(checkAmount('   ')).toBe('Enter your monthly budget');
    expect(checkAmount('0')).toBe('Amount must be greater than zero');
  });

  it('rejects more than 2 decimals and more than 10 digits', () => {
    expect(checkAmount('10.999')).toBeDefined();
    expect(checkAmount('12345678901')).toBeDefined();
    expect(checkAmount('100000000000000000000')).toBeDefined();
  });

  // BUG-022: too many digits gets the "2 decimals" message. Remove `.fails` once it has its own wording.
  it.fails('explains that too many digits is the problem', () => {
    expect(checkAmount('12345678901')).not.toMatch(/decimals/i);
  });

  it('normalizeAmount strips commas and spaces', () => {
    expect(normalizeAmount(' 1,00,000.50 ')).toBe('100000.50');
  });
});

const draft = (e: string, l: string, s: string, targets: SplitDraft['targets'] = []): SplitDraft => ({
  allocations: { ESSENTIALS: e, LIFESTYLE: l, SAVINGS: s },
  targets,
});

describe('checkSplit', () => {
  it('is valid when the shares total exactly 100', () => {
    expect(checkSplit(draft('50', '30', '20')).valid).toBe(true);
    expect(checkSplit(draft('33.33', '33.33', '33.34')).valid).toBe(true);
  });

  it('is invalid when the total is not 100', () => {
    const check = checkSplit(draft('50', '30', '10'));
    expect(check.totalOk).toBe(false);
    expect(check.valid).toBe(false);
  });

  it('flags a share above 100 or with 3 decimals', () => {
    expect(checkSplit(draft('101', '0', '0')).errors.ESSENTIALS).toBeDefined();
    expect(checkSplit(draft('33.333', '33.333', '33.334')).valid).toBe(false);
  });

  it('flags savings targets that exceed the savings share', () => {
    const check = checkSplit(draft('50', '30', '20', [{ key: 'c1', name: 'Investments', percent: '15' }, { key: 'c2', name: 'Emergency fund', percent: '10' }]));
    expect(check.targetsError).toBeDefined();
    expect(check.valid).toBe(false);
  });

  it('accepts targets that fit inside the savings share', () => {
    expect(checkSplit(draft('50', '30', '20', [{ key: 'c1', name: 'Investments', percent: '10' }, { key: 'c2', name: 'Emergency fund', percent: '10' }])).valid).toBe(true);
  });
});
