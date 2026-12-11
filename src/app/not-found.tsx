import type { Metadata } from 'next';
import { NotFoundPage } from '@/components/NotFoundPage';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page is not part of the MyCloudPulse site map. Return home or browse our work.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundPage />;
}
