import { describe, expect, it } from 'vitest';
import { axisLabel } from './chart-format';

describe('axisLabel', () => {
  it('shows the full amount with two decimals, never shortened to k', () => {
    expect(axisLabel(0)).toBe('₹0.00');
    expect(axisLabel(350)).toBe('₹350.00');
    expect(axisLabel(1000)).toBe('₹1,000.00');
    expect(axisLabel(15000)).toBe('₹15,000.00');
  });

  it('gives neighbouring ticks different labels (BUG-025: they used to both read ₹1k)', () => {
    const labels = [0, 350, 700, 1050, 1400].map(axisLabel);
    expect(new Set(labels).size).toBe(labels.length);
    expect(labels).toEqual(['₹0.00', '₹350.00', '₹700.00', '₹1,050.00', '₹1,400.00']);
  });
});
