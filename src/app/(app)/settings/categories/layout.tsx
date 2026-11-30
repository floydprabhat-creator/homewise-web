import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// The page itself is a client component, which can't export metadata, so the title lives here.
export const metadata: Metadata = { title: 'Categories · HomeWise' };

export default function CategoriesLayout({ children }: { children: ReactNode }) {
  return children;
}
