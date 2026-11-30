import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ReportsView } from '@/features/reports/components/reports-view';

export const metadata: Metadata = { title: 'Reports · HomeWise' };

export default function ReportsPage() {
  // The range is read from the URL (useSearchParams), which needs a Suspense boundary.
  return (
    <Suspense>
      <ReportsView />
    </Suspense>
  );
}
