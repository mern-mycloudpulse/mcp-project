import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { youtubeAdvertisingPage } from '@/data/digital/youtubeAdvertisingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(youtubeAdvertisingPage.seoTitle, youtubeAdvertisingPage.seoDescription, youtubeAdvertisingPage.path);

export default function Page() {
  return <DigitalGrowthPage page={youtubeAdvertisingPage} />;
}
