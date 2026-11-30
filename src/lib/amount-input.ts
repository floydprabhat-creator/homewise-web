import type { ChangeEvent } from 'react';

/** The API takes up to 10 digits before the decimal point and 2 after. */
const MAX_INTEGER_DIGITS = 10;
const MAX_DECIMALS = 2;

/**
 * Cleans text typed or pasted into a rupee field so it can only ever be a valid amount: digits and one
 * decimal point, at most 2 decimals and 10 digits before the point. Everything else (letters, ₹, commas,
 * spaces, a minus sign, a third decimal) is dropped, so "₹1,250.505" becomes "1250.50".
 */
export function cleanAmountInput(value: string): string {
  const [whole = '', ...rest] = value.replace(/[^\d.]/g, '').split('.');
  const integer = whole.slice(0, MAX_INTEGER_DIGITS);
  if (rest.length === 0) return integer;
  return `${integer}.${rest.join('').slice(0, MAX_DECIMALS)}`;
}

/**
 * For react-hook-form: wraps what register() returns so the field is cleaned before the form reads it.
 * Use it as {...amountField(register('amount'))}.
 */
export function amountField<T extends { onChange: (event: ChangeEvent<HTMLInputElement>) => unknown }>(registered: T): T {
  return {
    ...registered,
    onChange: (event: ChangeEvent<HTMLInputElement>) => {
      event.target.value = cleanAmountInput(event.target.value);
      return registered.onChange(event);
    },
  };
}
