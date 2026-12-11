import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { localSeoPage } from '@/data/digital/localSeoPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(localSeoPage.seoTitle, localSeoPage.seoDescription, localSeoPage.path);

export default function Page() {
  return <DigitalGrowthPage page={localSeoPage} />;
}
