/** ₹350, ₹1.1k, ₹1.4k: one decimal below ₹10k so neighbouring ticks never read the same. */
export const axisLabel = (v: number) => (v >= 1000 ? `₹${+(v / 1000).toFixed(v < 10_000 ? 1 : 0)}k` : `₹${v}`);
