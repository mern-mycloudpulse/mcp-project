import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { metaAdsPage } from '@/data/digital/metaAdsPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(metaAdsPage.seoTitle, metaAdsPage.seoDescription, metaAdsPage.path);

export default function Page() {
  return <DigitalGrowthPage page={metaAdsPage} />;
}
