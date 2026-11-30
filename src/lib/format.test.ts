import { describe, expect, it } from 'vitest';
import { formatBytes, formatDate, formatINR, formatLongDate, formatMonth, formatRelative, shareOf } from './format';

describe('formatINR', () => {
  it('drops decimals for whole rupees and shows paise otherwise', () => {
    expect(formatINR('2315')).toBe('₹2,315');
    expect(formatINR('1250.5')).toBe('₹1,250.50');
    expect(formatINR('999.5')).toBe('₹999.50');
    expect(formatINR('0.05')).toBe('₹0.05');
    expect(formatINR(0)).toBe('₹0');
  });

  it('uses Indian digit grouping (lakh and crore)', () => {
    expect(formatINR('100000')).toBe('₹1,00,000');
    expect(formatINR('1234567')).toBe('₹12,34,567');
    expect(formatINR('10000000')).toBe('₹1,00,00,000');
  });

  it('returns ₹0 for text that is not a number', () => {
    expect(formatINR('abc')).toBe('₹0');
  });

  // BUG-017: the sign lands after the symbol ("₹-2,000"). Remove `.fails` once fixed.
  it.fails('puts the minus sign before the symbol', () => {
    expect(formatINR('-2000')).toBe('-₹2,000');
    expect(formatINR('-0.5')).toBe('-₹0.50');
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

describe('formatBytes and shareOf', () => {
  it('formats size boundaries', () => {
    expect(formatBytes(1023)).toBe('1023 B');
    expect(formatBytes(1024)).toBe('1 KB');
    expect(formatBytes(5 * 1024 * 1024)).toBe('5.0 MB');
  });

  it('computes a rupee share of a total', () => {
    expect(shareOf(60000, 35)).toBe(21000);
    expect(shareOf('100', 33.33)).toBe(33.33);
  });
});
