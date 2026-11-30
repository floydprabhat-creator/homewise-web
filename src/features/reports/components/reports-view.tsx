'use client';

import { BarChart3 } from 'lucide-react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Alert } from '@/components/ui/alert';
import { Card, CardTitle } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { PageHeader } from '@/components/ui/page-header';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs } from '@/components/ui/tabs';
import { addMonths, currentMonthIST } from '@/lib/dates';
import { apiErrorMessage } from '@/lib/form-errors';
import { formatMonth, formatPaise } from '@/lib/format';
import { toPaise } from '@/lib/money';
import { useSpendingReport } from '../api';
import { MonthlyBar } from './monthly-bar';
import { SpendingPie, type Slice } from './spending-pie';

const RANGES = [
  { value: '3', label: '3 months' },
  { value: '6', label: '6 months' },
  { value: '12', label: '12 months' },
];
const DEFAULT_RANGE = '6';
/** Pie slices beyond this many are folded into "Other". */
const MAX_SLICES = 6;

function withOther(slices: Slice[]): Slice[] {
  const top = slices.slice(0, MAX_SLICES);
  const rest = slices.slice(MAX_SLICES).reduce((sum, s) => sum + s.value, 0);
  return rest > 0 ? [...top, { label: 'Other', value: rest }] : top;
}

export function ReportsView() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const to = currentMonthIST();
  // The range lives in the URL (/reports?months=12), always ending with the current month.
  const raw = params.get('months');
  const months = RANGES.some((r) => r.value === raw) ? (raw as string) : DEFAULT_RANGE;
  const from = addMonths(to, 1 - Number(months));

  const { data, error, isFetching } = useSpendingReport(from, to);
  const setRange = (value: string) => router.replace(value === DEFAULT_RANGE ? pathname : `${pathname}?months=${value}`, { scroll: false });

  const total = data ? data.byMember.reduce((sum, m) => sum + toPaise(m.spent), 0) : 0; // paise
  const members = data?.byMember.map((m) => ({ label: m.isFormerMember ? `${m.name} (former member)` : m.name, value: Number(m.spent) })) ?? [];
  const categories = withOther(data?.byCategory.map((c) => ({ label: c.name, value: Number(c.spent) })) ?? []);

  return (
    <>
      <PageHeader
        title="Reports"
        description={`${formatMonth(from)} to ${formatMonth(to)}${data ? ` · ${formatPaise(total)} spent` : ''}`}
        actions={<Tabs label="Report range" tabs={RANGES} value={months} onChange={setRange} />}
      />

      {error ? (
        <Alert>{apiErrorMessage(error)}</Alert>
      ) : !data ? (
        <div className="flex flex-col gap-4" aria-busy aria-label="Loading reports">
          <Skeleton className="h-[360px]" />
          <Skeleton className="h-[260px]" />
        </div>
      ) : total <= 0 ? (
        <Card className="p-0">
          <EmptyState icon={BarChart3} title="No spending yet" description="Add some spending and your charts will show up here." />
        </Card>
      ) : (
        <div className={isFetching ? 'flex flex-col gap-4 opacity-60 transition-opacity' : 'flex flex-col gap-4'}>
          <Card>
            <CardTitle>Month by month</CardTitle>
            <MonthlyBar data={data.byMonth} />
          </Card>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-4">
            <Card>
              <CardTitle>By family member</CardTitle>
              <SpendingPie data={members} label="Spending by family member" />
            </Card>
            <Card>
              <CardTitle>By category</CardTitle>
              <SpendingPie data={categories} label="Spending by category" />
            </Card>
          </div>
        </div>
      )}
    </>
  );
}
