import { describe, expect, it } from 'vitest';
import { formatBytes, formatDate, formatINR, formatLongDate, formatMonth, formatPaise, formatRelative } from './format';

describe('formatINR', () => {
  it('always shows two decimals, even for whole rupees', () => {
    expect(formatINR('2315')).toBe('₹2,315.00');
    expect(formatINR(0)).toBe('₹0.00');
    expect(formatINR('1250.5')).toBe('₹1,250.50');
    expect(formatINR('0.05')).toBe('₹0.05');
    expect(formatINR(1250.5)).toBe('₹1,250.50');
  });

  it('keeps the paise instead of rounding to whole rupees', () => {
    expect(formatINR('999.5')).toBe('₹999.50');
    expect(formatINR('999.99')).toBe('₹999.99');
    expect(formatINR('1500.01')).toBe('₹1,500.01');
  });

  it('uses Indian digit grouping (lakh and crore)', () => {
    expect(formatINR('100000')).toBe('₹1,00,000.00');
    expect(formatINR('1234567.89')).toBe('₹12,34,567.89');
    expect(formatINR('9999999999.99')).toBe('₹9,99,99,99,999.99');
  });

  it('puts the minus sign before the symbol (BUG-017)', () => {
    expect(formatINR('-2000')).toBe('-₹2,000.00');
    expect(formatINR('-0.5')).toBe('-₹0.50');
    expect(formatINR(-250.5)).toBe('-₹250.50');
  });

  it('survives float noise from summed amounts', () => {
    expect(formatINR(0.1 + 0.2)).toBe('₹0.30');
    expect(formatINR(2438.45 + 649)).toBe('₹3,087.45');
  });

  it('returns ₹0.00 for text that is not a number', () => {
    expect(formatINR('abc')).toBe('₹0.00');
  });
});

describe('formatPaise', () => {
  it('formats integer paise with two decimals', () => {
    expect(formatPaise(0)).toBe('₹0.00');
    expect(formatPaise(5)).toBe('₹0.05');
    expect(formatPaise(10000050)).toBe('₹1,00,000.50');
    expect(formatPaise(-25050)).toBe('-₹250.50');
  });
});

describe('dates and months', () => {
  it('format without shifting the day across timezones', () => {
    expect(formatDate('2026-03-01')).toBe('1 Mar');
    expect(formatLongDate('2026-12-31')).toBe('31 Dec 2026');
    expect(formatMonth('2026-12')).toBe('December 2026');
  });
});

describe('formatRelative', () => {
  const now = Date.parse('2026-11-30T10:00:00Z');

  it('says just now, minutes, hours and yesterday', () => {
    expect(formatRelative('2026-11-30T09:59:40Z', now)).toBe('just now');
    expect(formatRelative('2026-11-30T09:50:00Z', now)).toMatch(/10 minutes ago/);
    expect(formatRelative('2026-11-30T07:00:00Z', now)).toMatch(/3 hours ago/);
    expect(formatRelative('2026-11-29T09:00:00Z', now)).toMatch(/yesterday/);
  });
});

describe('formatBytes', () => {
  it('formats size boundaries', () => {
    expect(formatBytes(1023)).toBe('1023 B');
    expect(formatBytes(1024)).toBe('1 KB');
    expect(formatBytes(5 * 1024 * 1024)).toBe('5.0 MB');
  });
});
