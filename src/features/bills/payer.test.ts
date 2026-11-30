import { describe, expect, it } from 'vitest';
import { payerName } from './payer';

describe('payerName (BUG-037)', () => {
  it('is just the name for a current member', () => {
    expect(payerName({ name: 'Ravi', isFormerMember: false })).toBe('Ravi');
  });

  it('adds "(former member)" once they have left, matching spending', () => {
    expect(payerName({ name: 'Father', isFormerMember: true })).toBe('Father (former member)');
  });

  it('is plain "Former member" when there is no payer record', () => {
    expect(payerName(null)).toBe('Former member');
  });

  it('copes with an API that has not sent the flag yet', () => {
    expect(payerName({ name: 'Ravi' })).toBe('Ravi');
  });
});
