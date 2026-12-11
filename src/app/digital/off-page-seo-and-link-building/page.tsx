import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { offPageSeoPage } from '@/data/digital/offPageSeoPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  offPageSeoPage.seoTitle,
  offPageSeoPage.seoDescription,
  offPageSeoPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={offPageSeoPage} />;
}
