import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { b2bLeadGenerationPage } from '@/data/digital/b2bLeadGenerationPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(b2bLeadGenerationPage.seoTitle, b2bLeadGenerationPage.seoDescription, b2bLeadGenerationPage.path);

export default function Page() {
  return <DigitalGrowthPage page={b2bLeadGenerationPage} />;
}
