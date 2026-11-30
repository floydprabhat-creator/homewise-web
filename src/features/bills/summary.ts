import { formatPaise } from '@/lib/format';
import { toPaise } from '@/lib/money';
import type { Occurrence } from '@/types/api';

/**
 * "₹4,200.00 still due this month · 2 bills due soon · 1 overdue", added up in paise so it never drifts.
 * Bills due early next month that are already "due soon" are mentioned, so the headline never says
 * there is nothing to pay while the list below shows a bill to pay.
 */
export function billsSummary(items: Occurrence[], month: string) {
  const unpaid = items.filter((o) => o.status === 'UNPAID');
  const dueThisMonth = unpaid
    .filter((o) => o.dueDate.startsWith(month))
    .reduce((paise, o) => paise + toPaise(o.amountDue), 0);
  const dueSoon = unpaid.filter((o) => !o.dueDate.startsWith(month) && o.displayStatus === 'DUE_SOON').length;
  const overdue = unpaid.filter((o) => o.displayStatus === 'OVERDUE').length;

  const parts = [dueThisMonth > 0 ? `${formatPaise(dueThisMonth)} still due this month` : 'Nothing left to pay this month'];
  if (dueSoon > 0) parts.push(`${dueSoon} ${dueSoon === 1 ? 'bill' : 'bills'} due soon`);
  if (overdue > 0) parts.push(`${overdue} overdue`);
  return parts.join(' · ');
}
