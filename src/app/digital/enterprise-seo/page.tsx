import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { enterpriseSeoPage } from '@/data/digital/enterpriseSeoPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  enterpriseSeoPage.seoTitle,
  enterpriseSeoPage.seoDescription,
  enterpriseSeoPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={enterpriseSeoPage} />;
}
