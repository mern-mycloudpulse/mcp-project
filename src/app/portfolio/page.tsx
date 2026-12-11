import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { PortfolioListingLazy } from '@/components/portfolio/PortfolioListingLazy';

export const metadata = pageMetadata(
  'Building Digital Products That Make a Difference',
  'Explore MyCloudPulse digital products across fintech, healthcare, entertainment, mobility, education, enterprise, AI, and industry-specific applications.',
  '/portfolio',
);

export default function PortfolioPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ])}
      />
      <PortfolioListingLazy />
    </>
  );
}
