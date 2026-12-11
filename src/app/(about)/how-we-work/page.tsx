import { pageMetadata } from '@/seo/metadata';
import { howWeWorkPage } from '@/data/about/howWeWorkPage';
import { HowWeWorkPage } from '@/components/about/HowWeWorkPage';

export const metadata = pageMetadata(
  howWeWorkPage.seoTitle,
  howWeWorkPage.seoDescription,
  `/${howWeWorkPage.slug}`,
);

export default function Page() {
  return <HowWeWorkPage />;
}
