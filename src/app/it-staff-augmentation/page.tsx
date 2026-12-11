import { pageMetadata } from '@/seo/metadata';
import { itStaffAugmentationPage } from '@/data/itStaffAugmentation';
import { ItStaffAugmentationPage } from '@/components/ItStaffAugmentationPage';

export const metadata = pageMetadata(
  itStaffAugmentationPage.seoTitle,
  itStaffAugmentationPage.seoDescription,
  `/${itStaffAugmentationPage.slug}`,
);

export default function Page() {
  return <ItStaffAugmentationPage />;
}
