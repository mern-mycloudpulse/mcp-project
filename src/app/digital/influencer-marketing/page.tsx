import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { influencerMarketingPage } from '@/data/digital/influencerMarketingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(influencerMarketingPage.seoTitle, influencerMarketingPage.seoDescription, influencerMarketingPage.path);

export default function Page() {
  return <DigitalGrowthPage page={influencerMarketingPage} />;
}
