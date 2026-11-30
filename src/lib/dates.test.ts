import { describe, expect, it } from 'vitest';
import { addDays, addMonths, currentMonthIST, earliestEntryDate } from './dates';

describe('web dates (must match the API)', () => {
  it('addMonths crosses year boundaries both ways', () => {
    expect(addMonths('2026-12', 1)).toBe('2027-01');
    expect(addMonths('2026-01', -1)).toBe('2025-12');
    expect(addMonths('2026-06', 25)).toBe('2028-07');
    expect(addMonths('2026-06', -30)).toBe('2023-12');
  });

  it('addDays crosses month and year ends', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
  });

  it('entries can go back to the 1st of last month', () => {
    expect(earliestEntryDate()).toBe(`${addMonths(currentMonthIST(), -1)}-01`);
  });
});
