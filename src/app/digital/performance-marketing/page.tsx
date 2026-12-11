import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { performanceMarketingPage } from '@/data/digital/performanceMarketingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(performanceMarketingPage.seoTitle, performanceMarketingPage.seoDescription, performanceMarketingPage.path);

export default function Page() {
  return <DigitalGrowthPage page={performanceMarketingPage} />;
}
