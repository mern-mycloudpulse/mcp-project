import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { whatsappMarketingPage } from '@/data/digital/whatsappMarketingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(whatsappMarketingPage.seoTitle, whatsappMarketingPage.seoDescription, whatsappMarketingPage.path);

export default function Page() {
  return <DigitalGrowthPage page={whatsappMarketingPage} />;
}
