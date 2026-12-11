import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { appStoreOptimizationPage } from '@/data/digital/appStoreOptimizationPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  appStoreOptimizationPage.seoTitle,
  appStoreOptimizationPage.seoDescription,
  appStoreOptimizationPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={appStoreOptimizationPage} />;
}
