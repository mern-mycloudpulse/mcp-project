import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { conversionRateOptimizationPage } from '@/data/digital/conversionRateOptimizationPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(conversionRateOptimizationPage.seoTitle, conversionRateOptimizationPage.seoDescription, conversionRateOptimizationPage.path);

export default function Page() {
  return <DigitalGrowthPage page={conversionRateOptimizationPage} />;
}
