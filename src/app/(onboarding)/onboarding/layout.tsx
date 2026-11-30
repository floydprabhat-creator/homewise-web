import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// The page itself is a client component, which can't export metadata, so the title lives here.
export const metadata: Metadata = { title: 'Set up your budget · HomeWise' };

export default function OnboardingLayout({ children }: { children: ReactNode }) {
  return children;
}
