import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { technicalSeoPage } from '@/data/digital/technicalSeoPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  technicalSeoPage.seoTitle,
  technicalSeoPage.seoDescription,
  technicalSeoPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={technicalSeoPage} />;
}
