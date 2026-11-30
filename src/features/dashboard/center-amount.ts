/**
 * Font size for the amount in the middle of the spending donut. The ring is 22px thick, so the hole
 * is about 118px across, and the amount sits a little above its centre where the hole is narrower.
 * Amounts now always carry two decimals (₹1,30,750.00), which at the usual 20px is wider than the hole
 * and ran over the ring. The size shrinks with the text so it always fits, down to a floor for
 * amounts of crores.
 */
const MAX_WIDTH_PX = 100;
const MAX_SIZE_PX = 20;
const MIN_SIZE_PX = 9;
/** Widest measured width of one character of the bold amount, in em: short strings run wider per character. */
const EM_PER_CHAR = 0.62;

export function centerAmountFontSize(text: string): number {
  const size = MAX_WIDTH_PX / (text.length * EM_PER_CHAR);
  return Math.round(Math.min(MAX_SIZE_PX, Math.max(MIN_SIZE_PX, size)) * 10) / 10;
}
