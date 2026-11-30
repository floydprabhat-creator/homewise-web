import { describe, expect, it, vi } from 'vitest';
import type { ChangeEvent } from 'react';
import { amountField, cleanAmountInput } from './amount-input';

describe('cleanAmountInput (BUG-021)', () => {
  it('drops letters and symbols', () => {
    expect(cleanAmountInput('abc')).toBe('');
    expect(cleanAmountInput('12a3')).toBe('123');
    expect(cleanAmountInput('-500')).toBe('500');
    expect(cleanAmountInput('₹ 1,250')).toBe('1250');
  });

  it('keeps one decimal point and at most two decimals', () => {
    expect(cleanAmountInput('1250.505')).toBe('1250.50');
    expect(cleanAmountInput('1.2.3')).toBe('1.23');
    expect(cleanAmountInput('12.')).toBe('12.');
    expect(cleanAmountInput('.5')).toBe('.5');
    expect(cleanAmountInput('12.3')).toBe('12.3');
  });

  it('stops at 10 digits before the point', () => {
    expect(cleanAmountInput('12345678901')).toBe('1234567890');
    expect(cleanAmountInput('100000000000000000000')).toBe('1000000000');
    expect(cleanAmountInput('9999999999.99')).toBe('9999999999.99');
  });

  it('leaves a valid amount and an empty field alone', () => {
    expect(cleanAmountInput('1500.50')).toBe('1500.50');
    expect(cleanAmountInput('')).toBe('');
  });
});

describe('amountField', () => {
  it('cleans the input before react-hook-form reads it', () => {
    const onChange = vi.fn();
    const event = { target: { value: 'ab1,2.345' } } as ChangeEvent<HTMLInputElement>;
    amountField({ onChange, name: 'amount' }).onChange(event);
    expect(event.target.value).toBe('12.34');
    expect(onChange).toHaveBeenCalledWith(event);
  });

  it('keeps the other props of register()', () => {
    expect(amountField({ onChange: vi.fn(), name: 'amount' }).name).toBe('amount');
  });
});
