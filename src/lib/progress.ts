/**
 * What a screen reader gets for a progress bar. aria-valuenow must stay within 0 to 100, so the bar
 * reports the clamped value, and aria-valuetext carries the true figure ("250%" for a quota that is
 * 2.5 times used).
 */
export function progressAria(value: number) {
  const rounded = Math.round(value);
  return { now: Math.min(100, Math.max(0, rounded)), text: `${rounded}%` };
}

/** "Investments 0% of 25% target", or "Investments target reached" once it is. */
export function targetProgressLabel(t: { categoryName: string; actualPercent: number; targetPercent: number; reached: boolean }) {
  return t.reached ? `${t.categoryName} target reached` : `${t.categoryName} ${t.actualPercent}% of ${t.targetPercent}% target`;
}
