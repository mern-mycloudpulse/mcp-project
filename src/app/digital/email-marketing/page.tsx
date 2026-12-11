import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { emailMarketingPage } from '@/data/digital/emailMarketingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(emailMarketingPage.seoTitle, emailMarketingPage.seoDescription, emailMarketingPage.path);

export default function Page() {
  return <DigitalGrowthPage page={emailMarketingPage} />;
}
