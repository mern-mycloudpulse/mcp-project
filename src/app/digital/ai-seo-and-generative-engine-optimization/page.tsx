import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { aiSeoGeoPage } from '@/data/digital/aiSeoGeoPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  aiSeoGeoPage.seoTitle,
  aiSeoGeoPage.seoDescription,
  aiSeoGeoPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={aiSeoGeoPage} />;
}
