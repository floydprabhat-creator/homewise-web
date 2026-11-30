import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { queryKeys } from '@/lib/query-keys';
import type { SpendingReport } from '@/types/api';

/** Spending grouped by member, category and month. Spending mutations invalidate queryKeys.reports. */
export function useSpendingReport(from: string, to: string) {
  return useQuery({
    queryKey: queryKeys.spendingReport(from, to),
    queryFn: () => api<SpendingReport>(`/reports/spending?from=${from}&to=${to}`),
    placeholderData: keepPreviousData,
  });
}
