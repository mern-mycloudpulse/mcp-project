import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { brandManagementPage } from '@/data/digital/brandManagementPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  brandManagementPage.seoTitle,
  brandManagementPage.seoDescription,
  brandManagementPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={brandManagementPage} />;
}
