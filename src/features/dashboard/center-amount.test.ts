import { describe, expect, it } from 'vitest';
import { centerAmountFontSize } from './center-amount';

// Measured width of each amount at 20px in the app's bold font (Plus Jakarta Sans 800).
const WIDTH_AT_20PX: Record<string, number> = {
  '₹0.00': 63.9,
  '₹750.50': 85.3,
  '₹1,250.50': 102.4,
  '₹12,300.00': 118,
  '₹1,30,750.00': 137,
  '₹12,34,567.89': 142,
  '₹1,23,45,678.90': 165.1,
  '₹9,99,99,99,999.99': 193.7,
};
const HOLE_WIDTH_PX = 112; // chord of the ring's hole at the height of the amount

describe('centerAmountFontSize (donut centre)', () => {
  it('keeps short amounts at the normal 20px', () => {
    expect(centerAmountFontSize('₹0.00')).toBe(20);
    expect(centerAmountFontSize('₹750.50')).toBe(20);
  });

  it('shrinks longer amounts, and never grows past 20px or below 9px', () => {
    expect(centerAmountFontSize('₹1,30,750.00')).toBeLessThan(20);
    expect(centerAmountFontSize('₹1,30,750.00')).toBeGreaterThan(centerAmountFontSize('₹9,99,99,99,999.99') - 1);
    expect(centerAmountFontSize('₹9,99,99,99,999.99')).toBe(9);
  });

  it('always fits inside the hole of the ring (the reported overlap)', () => {
    for (const [text, widthAt20] of Object.entries(WIDTH_AT_20PX)) {
      const rendered = (widthAt20 * centerAmountFontSize(text)) / 20;
      expect(rendered, `${text} renders ${rendered.toFixed(1)}px`).toBeLessThanOrEqual(HOLE_WIDTH_PX - 8);
    }
  });
});
