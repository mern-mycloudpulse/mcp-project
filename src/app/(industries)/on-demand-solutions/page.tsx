import { notFound } from 'next/navigation';
import { pageMetadata } from '@/seo/metadata';
import { getMarketingService } from '@/data/marketingServices';
import { MarketingServicePage } from '@/components/MarketingServicePage';

const SLUG = 'on-demand-solutions';
const page = getMarketingService(SLUG);

export const metadata = page
  ? pageMetadata(page.seoTitle, page.seoDescription, `/${page.slug}`)
  : {};

export default function Page() {
  if (!page) notFound();
  return <MarketingServicePage page={page} openContactPopup />;
}
