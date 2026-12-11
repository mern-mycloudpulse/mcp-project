import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { contentMarketingPage } from '@/data/digital/contentMarketingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(contentMarketingPage.seoTitle, contentMarketingPage.seoDescription, contentMarketingPage.path);

export default function Page() {
  return <DigitalGrowthPage page={contentMarketingPage} />;
}
