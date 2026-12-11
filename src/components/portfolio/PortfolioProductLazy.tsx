'use client';

import dynamic from 'next/dynamic';
import type { PortfolioProduct } from '@/data/portfolio/portfolio';
import { PortfolioPageSkeleton } from '@/components/portfolio/PortfolioPageSkeleton';

const PortfolioProductPage = dynamic(
  () => import('@/components/portfolio/PortfolioProductPage').then((m) => ({ default: m.PortfolioProductPage })),
  {
    loading: () => <PortfolioPageSkeleton />,
    ssr: true,
  },
);

export function PortfolioProductLazy({ product }: { product: PortfolioProduct }) {
  return <PortfolioProductPage product={product} />;
}
