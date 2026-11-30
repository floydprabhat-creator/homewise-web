/**
 * Money as integer paise, so nothing is ever rounded to whole rupees or picks up float error. Kept in
 * step with the API's utils/money.ts: both sides must split and add amounts the same way.
 */

/**
 * Reads the digits exactly instead of multiplying a float: "1.005" would otherwise come out as 100.
 * Anything past the second decimal only matters for rounding half a paisa up. NaN for text that is
 * not an amount.
 */
export function toPaise(value: string | number): number {
  let text = typeof value === 'number' ? String(value) : value.trim();
  if (/e/i.test(text)) text = Number(text).toFixed(8); // 1e-7 style numbers
  const match = /^([+-])?(\d*)(?:\.(\d*))?$/.exec(text);
  if (!match || (!match[2] && !match[3])) return Number.NaN;
  const fraction = match[3] ?? '';
  const paise = Number(match[2] || '0') * 100 + Number((fraction + '00').slice(0, 2));
  const roundedUp = fraction.length > 2 && Number(fraction[2]) >= 5 ? 1 : 0;
  return (match[1] === '-' ? -1 : 1) * (paise + roundedUp);
}

/** Integer paise as an amount with two decimals and no grouping, e.g. 123450 becomes "1234.50". */
export function fromPaise(paise: number): string {
  const sign = paise < 0 ? '-' : '';
  const abs = Math.abs(paise);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, '0')}`;
}

/** An amount as text for a form field: always two decimals, so 1500 shows as "1500.00". */
export const moneyText = (value: string | number) => {
  const paise = toPaise(value);
  return Number.isFinite(paise) ? fromPaise(paise) : String(value);
};

const TEN_THOUSAND = BigInt(10000);

/** `hundredths` of a percent of `totalPaise` (35% is 3500), rounded to the nearest paisa, half up. */
export function sharePaise(totalPaise: number, hundredths: number): number {
  const exact = BigInt(totalPaise) * BigInt(hundredths);
  return Number((exact + BigInt(5000)) / TEN_THOUSAND);
}

/**
 * Splits `totalPaise` by percentages given as hundredths of a percent (50% is 5000), so the parts add
 * up to exactly the total. Each part is rounded down, then the leftover paise go one each to the parts
 * with the largest remainders (ties go to the earlier part). Rounding each part alone can leave the sum
 * a paisa over or under: 35% of 1,00,000.50 is 35,000.175.
 */
export function allocatePaise(totalPaise: number, hundredths: number[]): number[] {
  const total = BigInt(totalPaise);
  const exact = hundredths.map((h) => total * BigInt(h));
  const parts = exact.map((n) => n / TEN_THOUSAND);
  const remainders = exact.map((n) => n % TEN_THOUSAND);
  const target = (total * BigInt(hundredths.reduce((sum, h) => sum + h, 0))) / TEN_THOUSAND;
  let left = Number(target - parts.reduce((sum, p) => sum + p, BigInt(0)));

  const order = remainders.map((r, i) => ({ r, i })).sort((a, b) => (a.r === b.r ? a.i - b.i : a.r > b.r ? -1 : 1));
  const result = parts.map(Number);
  for (const { i } of order) {
    if (left <= 0) break;
    result[i]! += 1;
    left -= 1;
  }
  return result;
}
