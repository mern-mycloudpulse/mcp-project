import { pageMetadata } from '@/seo/metadata';
import { hireFlutterPage } from '@/data/hireFlutter';
import { HireFlutterPage } from '@/components/HireFlutterPage';

export const metadata = pageMetadata(
  hireFlutterPage.seoTitle,
  hireFlutterPage.seoDescription,
  `/${hireFlutterPage.slug}`,
);

export default function Page() {
  return <HireFlutterPage />;
}
