import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { youtubeSeoPage } from '@/data/digital/youtubeSeoPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  youtubeSeoPage.seoTitle,
  youtubeSeoPage.seoDescription,
  youtubeSeoPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={youtubeSeoPage} />;
}
