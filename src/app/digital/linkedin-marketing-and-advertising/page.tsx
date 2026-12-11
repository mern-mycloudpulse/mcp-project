import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { linkedInMarketingPage } from '@/data/digital/linkedInMarketingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(linkedInMarketingPage.seoTitle, linkedInMarketingPage.seoDescription, linkedInMarketingPage.path);

export default function Page() {
  return <DigitalGrowthPage page={linkedInMarketingPage} />;
}
