import { pageMetadata } from '@/seo/metadata';
import { hireAndroidPage } from '@/data/hireAndroid';
import { HireAndroidPage } from '@/components/HireAndroidPage';

export const metadata = pageMetadata(
  hireAndroidPage.seoTitle,
  hireAndroidPage.seoDescription,
  `/${hireAndroidPage.slug}`,
);

export default function Page() {
  return <HireAndroidPage />;
}
