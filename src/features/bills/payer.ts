type Payer = { name: string; isFormerMember?: boolean } | null;

/**
 * Who paid, worded like spending entries: "Father (former member)" once they have left the household.
 * A missing payer (the account was removed entirely) reads "Former member".
 */
export function payerName(paidBy: Payer) {
  if (!paidBy) return 'Former member';
  return paidBy.isFormerMember ? `${paidBy.name} (former member)` : paidBy.name;
}
