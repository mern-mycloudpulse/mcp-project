import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { ecommerceSeoPage } from '@/data/digital/ecommerceSeoPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  ecommerceSeoPage.seoTitle,
  ecommerceSeoPage.seoDescription,
  ecommerceSeoPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={ecommerceSeoPage} />;
}
