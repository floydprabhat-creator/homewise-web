import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// The page itself is a client component, which can't export metadata, so the title lives here.
export const metadata: Metadata = { title: 'Family · HomeWise' };

export default function FamilyLayout({ children }: { children: ReactNode }) {
  return children;
}
