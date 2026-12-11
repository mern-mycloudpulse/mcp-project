import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { seoContentWritingPage } from '@/data/digital/seoContentWritingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  seoContentWritingPage.seoTitle,
  seoContentWritingPage.seoDescription,
  seoContentWritingPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={seoContentWritingPage} />;
}
