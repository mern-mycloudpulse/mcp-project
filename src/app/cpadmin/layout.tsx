import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Lead Portal',
  description: 'MyCloudPulse lead portal',
  robots: { index: false, follow: false },
};

export default function CpadminLayout({ children }: { children: ReactNode }) {
  return children;
}
