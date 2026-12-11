import type { Metadata } from 'next';
import { BoomFlixPreviewPage } from '@/components/boomFlixPreview/BoomFlixPreviewPage';

export const metadata: Metadata = {
  title: 'BoomFlix Case Study Preview',
  description:
    'Case study: MyCloudPulse developed BoomFlix, a branded entertainment discovery platform with category navigation, ranked titles, collections, and a clear Buy Plan path.',
  robots: { index: false, follow: false },
};

export default function BoomFlixPreviewRoutePage() {
  return <BoomFlixPreviewPage />;
}
