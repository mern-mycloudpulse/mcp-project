import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { ContactPageClient } from '@/components/ContactPageClient';

export const metadata = pageMetadata(
  'Contact MyCloudPulse',
  'Reach MyCloudPulse in Jaipur. We respond to new project inquiries within 24 hours.',
  '/contact',
);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }])} />
      <ContactPageClient />
    </>
  );
}
