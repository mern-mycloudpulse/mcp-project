import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { digitalMarketingPage } from '@/data/digital/digitalMarketingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  digitalMarketingPage.seoTitle,
  digitalMarketingPage.seoDescription,
  digitalMarketingPage.path,
);

export default function DigitalPage() {
  return <DigitalGrowthPage page={digitalMarketingPage} />;
}
