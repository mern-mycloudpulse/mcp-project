import { pageMetadata } from '@/seo/metadata';
import { partnersPage } from '@/data/about/partnersPage';
import { PartnersPage } from '@/components/about/PartnersPage';

export const metadata = pageMetadata(
  partnersPage.seoTitle,
  partnersPage.seoDescription,
  `/${partnersPage.slug}`,
);

export default function Page() {
  return <PartnersPage />;
}
