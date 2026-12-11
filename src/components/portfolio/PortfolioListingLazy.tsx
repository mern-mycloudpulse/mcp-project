'use client';

import dynamic from 'next/dynamic';
import { PortfolioPageSkeleton } from '@/components/portfolio/PortfolioPageSkeleton';

const PortfolioListing = dynamic(
  () => import('@/components/portfolio/PortfolioListing').then((m) => ({ default: m.PortfolioListing })),
  {
    loading: () => <PortfolioPageSkeleton />,
    ssr: true,
  },
);

export function PortfolioListingLazy() {
  return <PortfolioListing />;
}
