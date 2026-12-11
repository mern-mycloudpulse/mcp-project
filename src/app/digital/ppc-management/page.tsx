import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { ppcPage } from '@/data/digital/ppcPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(ppcPage.seoTitle, ppcPage.seoDescription, ppcPage.path);

export default function Page() {
  return <DigitalGrowthPage page={ppcPage} />;
}
