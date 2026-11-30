import { describe, expect, it } from 'vitest';
import type { Occurrence } from '@/types/api';
import { billsSummary } from './summary';

const occ = (over: Partial<Occurrence>) => ({ status: 'UNPAID', amountDue: '0', dueDate: '2026-11-20', displayStatus: 'UPCOMING', ...over }) as Occurrence;

describe('billsSummary', () => {
  it('adds up what is still due this month', () => {
    const items = [occ({ amountDue: '1500.50' }), occ({ amountDue: '2699.50', dueDate: '2026-11-28' })];
    expect(billsSummary(items, '2026-11')).toBe('₹4,200.00 still due this month');
  });

  it('ignores paid bills', () => {
    expect(billsSummary([occ({ status: 'PAID', amountDue: '999' })], '2026-11')).toBe('Nothing left to pay this month');
  });

  it('mentions a bill due soon next month instead of contradicting the list (BUG-036)', () => {
    const maid = occ({ amountDue: '3000', dueDate: '2026-12-01', displayStatus: 'DUE_SOON' });
    expect(billsSummary([maid], '2026-11')).toBe('Nothing left to pay this month · 1 bill due soon');
    expect(billsSummary([maid, { ...maid, dueDate: '2026-12-02' }], '2026-11')).toBe('Nothing left to pay this month · 2 bills due soon');
  });

  it('does not count far-off bills as due soon', () => {
    expect(billsSummary([occ({ dueDate: '2026-12-20', displayStatus: 'UPCOMING' })], '2026-11')).toBe('Nothing left to pay this month');
  });

  it('adds the overdue count last', () => {
    const items = [occ({ amountDue: '100' }), occ({ dueDate: '2026-10-05', displayStatus: 'OVERDUE' }), occ({ dueDate: '2026-12-01', displayStatus: 'DUE_SOON' })];
    expect(billsSummary(items, '2026-11')).toBe('₹100.00 still due this month · 1 bill due soon · 1 overdue');
  });
});
