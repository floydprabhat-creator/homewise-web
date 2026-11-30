'use client';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { formatINR } from '@/lib/format';

export type Slice = { label: string; value: number };

const color = (index: number, label: string) => (label === 'Other' ? 'var(--chart-other)' : `var(--chart-${(index % 6) + 1})`);

/** Donut with a legend that always prints the name, amount and share, so colour is never the only cue. */
export function SpendingPie({ data, label }: { data: Slice[]; label: string }) {
  const total = data.reduce((sum, s) => sum + s.value, 0);
  if (total <= 0) return <p className="py-6 text-caption text-muted-foreground">No spending in this period.</p>;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="size-[200px] shrink-0" role="img" aria-label={`${label}: ${data.map((s) => `${s.label} ${formatINR(s.value)}`).join(', ')}`}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="label" innerRadius={58} outerRadius={96} paddingAngle={data.length > 1 ? 2 : 0} stroke="var(--card)" strokeWidth={2}>
              {data.map((s, i) => (
                <Cell key={s.label} fill={color(i, s.label)} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatINR(Number(value))}
              contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, color: 'var(--foreground)' }}
              itemStyle={{ color: 'var(--foreground)' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="flex w-full min-w-0 flex-col gap-2">
        {data.map((s, i) => (
          <li key={s.label} className="flex items-center gap-2 text-caption">
            <span aria-hidden className="size-3 shrink-0 rounded-sm" style={{ background: color(i, s.label) }} />
            <span className="min-w-0 flex-1 truncate text-foreground">{s.label}</span>
            <span className="font-semibold text-foreground">{formatINR(s.value)}</span>
            <span className="w-10 text-right text-muted-foreground">{Math.round((s.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
