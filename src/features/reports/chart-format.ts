import { formatINR } from '@/lib/format';

/** Axis tick: the full amount with two decimals (₹1,400.00), never shortened to ₹1.4k. */
export const axisLabel = (v: number) => formatINR(v);
