import { pageMetadata } from '@/seo/metadata';
import { ThankYouPage } from '@/components/about/ThankYouPage';

/** Avoid stale static shells that can omit newer header items (e.g. Resources). */
export const dynamic = 'force-dynamic';

export const metadata = pageMetadata(
  'Thank You | MyCloudPulse',
  'Thank you for your interest in MyCloudPulse. Our team will connect with you shortly.',
  '/thank-you',
);

export default function Page() {
  return <ThankYouPage />;
}
