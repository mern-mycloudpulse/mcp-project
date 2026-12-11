import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { seoPage } from '@/data/digital/seoPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(seoPage.seoTitle, seoPage.seoDescription, seoPage.path);

export default function Page() {
  return <DigitalGrowthPage page={seoPage} />;
}
