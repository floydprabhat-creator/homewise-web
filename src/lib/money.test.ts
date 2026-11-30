import { describe, expect, it } from 'vitest';
import { allocatePaise, fromPaise, moneyText, sharePaise, toPaise } from './money';

describe('toPaise', () => {
  it('reads digits exactly, so a half paisa rounds up', () => {
    expect(toPaise('1.005')).toBe(101);
    expect(toPaise('1.004')).toBe(100);
    expect(toPaise('0.30')).toBe(30);
    expect(toPaise('19.99')).toBe(1999);
  });

  it('handles numbers, signs, spaces, whole numbers and exponent notation', () => {
    expect(toPaise(1250.5)).toBe(125050);
    expect(toPaise('-2.50')).toBe(-250);
    expect(toPaise('  1500 ')).toBe(150000);
    expect(toPaise('1e3')).toBe(100000);
    expect(toPaise('9999999999.99')).toBe(999999999999);
  });

  it('is NaN for text that is not money', () => {
    expect(toPaise('abc')).toBeNaN();
    expect(toPaise('')).toBeNaN();
  });

  it('copes with float noise from summed amounts', () => {
    expect(toPaise(0.1 + 0.2)).toBe(30);
    expect(toPaise(2438.45 + 649)).toBe(308745);
  });
});

describe('fromPaise and moneyText', () => {
  it('format two decimals exactly', () => {
    expect(fromPaise(123450)).toBe('1234.50');
    expect(fromPaise(5)).toBe('0.05');
    expect(fromPaise(-250)).toBe('-2.50');
    expect(fromPaise(999999999999)).toBe('9999999999.99');
  });

  it('moneyText gives a form field an amount with two decimals', () => {
    expect(moneyText('1500')).toBe('1500.00');
    expect(moneyText('1500.5')).toBe('1500.50');
    expect(moneyText('1300.00')).toBe('1300.00');
    expect(moneyText('oops')).toBe('oops');
  });
});

describe('sharePaise', () => {
  it('takes a percentage of an amount, rounded to the nearest paisa', () => {
    expect(sharePaise(6000000, 3500)).toBe(2100000); // 35% of ₹60,000.00
    expect(sharePaise(10000050, 3500)).toBe(3500018); // 35,000.175 rounds up
    expect(sharePaise(10000050, 1500)).toBe(1500008); // 15,000.075 rounds up
  });
});

describe('allocatePaise (must match the API)', () => {
  const sum = (a: number[]) => a.reduce((t, x) => t + x, 0);

  it('adds up to the total when parts do not divide into whole paise (BUG-016, BUG-032)', () => {
    const parts = allocatePaise(10000050, [5000, 3500, 1500]);
    expect(parts).toEqual([5000025, 3500018, 1500007]);
    expect(sum(parts)).toBe(10000050);
  });

  it('gives the leftover paisa to the largest remainder, earlier part first on a tie', () => {
    expect(allocatePaise(100, [3333, 3333, 3334])).toEqual([33, 33, 34]);
    expect(allocatePaise(1, [5000, 5000])).toEqual([1, 0]);
  });

  it('always adds up to the total, whatever the amount and split', () => {
    for (const total of [1, 7, 99, 10001, 12345678, 999999999999]) {
      for (const split of [[3333, 3333, 3334], [5000, 3500, 1500], [10000, 0, 0], [3333, 3334, 3333], [1, 1, 9998]]) {
        expect(sum(allocatePaise(total, split)), `${total} ${split}`).toBe(total);
      }
    }
  });
});
