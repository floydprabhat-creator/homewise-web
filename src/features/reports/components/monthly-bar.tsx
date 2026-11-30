'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatINR, formatMonth } from '@/lib/format';
import type { SpendingReport } from '@/types/api';
import { BUCKET_INFO, BUCKETS } from '@/types/constants';

const COLOR = { ESSENTIALS: 'var(--bucket-essentials)', LIFESTYLE: 'var(--bucket-lifestyle)', SAVINGS: 'var(--bucket-savings)' } as const;

const shortMonth = (month: string) =>
  new Intl.DateTimeFormat('en-IN', { month: 'short', timeZone: 'UTC' }).format(new Date(`${month}-01T00:00:00Z`));

/** ₹350, ₹1k, ₹1.5k: one decimal below 10k so neighbouring ticks never read the same. */
const axisLabel = (v: number) => (v >= 1000 ? `₹${+(v / 1000).toFixed(v < 10_000 ? 1 : 0)}k` : `₹${v}`);

/** Stacked bars: one per month, split by bucket. */
export function MonthlyBar({ data }: { data: SpendingReport['byMonth'] }) {
  const rows = data.map((m) => ({ month: m.month, ESSENTIALS: Number(m.ESSENTIALS), LIFESTYLE: Number(m.LIFESTYLE), SAVINGS: Number(m.SAVINGS) }));
  const total = rows.reduce((sum, r) => sum + r.ESSENTIALS + r.LIFESTYLE + r.SAVINGS, 0);
  if (total <= 0) return <p className="py-6 text-caption text-muted-foreground">No spending in this period.</p>;

  const summary = rows.map((r) => `${formatMonth(r.month)} ${formatINR(r.ESSENTIALS + r.LIFESTYLE + r.SAVINGS)}`).join(', ');

  return (
    <div className="flex flex-col gap-3">
      <div className="h-[300px] w-full" role="img" aria-label={`Spending by month: ${summary}`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={rows} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis dataKey="month" tickFormatter={shortMonth} stroke="var(--muted-foreground)" tickLine={false} axisLine={false} />
            <YAxis
              stroke="var(--muted-foreground)"
              tickLine={false}
              axisLine={false}
              width={56}
              tickFormatter={axisLabel}
            />
            <Tooltip
              labelFormatter={(m) => formatMonth(String(m))}
              formatter={(value, name) => [formatINR(Number(value)), BUCKET_INFO[name as keyof typeof COLOR].label]}
              cursor={{ fill: 'var(--track)' }}
              contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--foreground)' }}
              itemStyle={{ color: 'var(--foreground)' }}
              labelStyle={{ color: 'var(--foreground)', fontWeight: 700 }}
            />
            {BUCKETS.map((bucket) => (
              <Bar key={bucket} dataKey={bucket} stackId="spent" fill={COLOR[bucket]} maxBarSize={48} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1">
        {BUCKETS.map((bucket) => (
          <li key={bucket} className="flex items-center gap-2 text-caption text-foreground">
            <span aria-hidden className="size-3 rounded-sm" style={{ background: COLOR[bucket] }} />
            {BUCKET_INFO[bucket].label}
          </li>
        ))}
      </ul>
    </div>
  );
}
