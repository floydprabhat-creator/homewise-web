import { describe, expect, it } from 'vitest';
import { axisLabel } from './chart-format';

describe('axisLabel', () => {
  it('shows small values in rupees and larger ones in thousands', () => {
    expect(axisLabel(0)).toBe('₹0');
    expect(axisLabel(350)).toBe('₹350');
    expect(axisLabel(1000)).toBe('₹1k');
    expect(axisLabel(15000)).toBe('₹15k');
  });

  it('gives neighbouring ticks different labels (BUG-025: both used to read ₹1k)', () => {
    const labels = [0, 350, 700, 1050, 1400].map(axisLabel);
    expect(new Set(labels).size).toBe(labels.length);
    expect(labels).toEqual(['₹0', '₹350', '₹700', '₹1.1k', '₹1.4k']);
  });
});
