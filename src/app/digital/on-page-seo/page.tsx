import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { onPageSeoPage } from '@/data/digital/onPageSeoPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  onPageSeoPage.seoTitle,
  onPageSeoPage.seoDescription,
  onPageSeoPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={onPageSeoPage} />;
}
