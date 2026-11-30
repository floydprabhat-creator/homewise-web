'use client';

import { AffixInput } from '@/components/ui/affix-input';
import { FieldError } from '@/components/ui/field-error';
import { checkAmount, formatAmountInput, MAX_AMOUNT_DIGITS, normalizeAmount } from '../schemas';

type BudgetAmountFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  label?: string;
  /** Shown while the field is empty; onboarding shows an example, the budget page the saved amount. */
  placeholder?: string;
  autoFocus?: boolean;
};

/** The ₹ amount input used by onboarding and the budget page. */
export function BudgetAmountField({ value, onChange, error, label = 'Monthly budget', placeholder = '60,000', autoFocus }: BudgetAmountFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="budget-amount" className="text-caption font-semibold">
        {label}
      </label>
      <AffixInput
        id="budget-amount"
        prefix="₹"
        emphasis
        inputMode="decimal"
        placeholder={placeholder}
        autoFocus={autoFocus}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? 'budget-amount-error' : 'budget-amount-hint'}
        onChange={(e) => {
          const next = e.target.value;
          const integerDigits = next.replace(/,/g, '').split('.')[0]!.length;
          if (/^[\d,]*(\.\d{0,2})?$/.test(next) && integerDigits <= MAX_AMOUNT_DIGITS) onChange(next);
        }}
        // A valid amount is tidied into Indian grouping when the field loses focus.
        onBlur={() => {
          if (value.trim() && !checkAmount(value)) onChange(formatAmountInput(normalizeAmount(value)));
        }}
      />
      {error ? (
        <FieldError id="budget-amount-error" message={error} />
      ) : (
        <p id="budget-amount-hint" className="text-xs text-muted-foreground">
          Everything your household plans to spend and save in a month.
        </p>
      )}
    </div>
  );
}
