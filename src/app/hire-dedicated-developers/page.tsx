import { pageMetadata } from '@/seo/metadata';
import { hireDedicatedPage } from '@/data/hireDedicated';
import { HireDedicatedPage } from '@/components/HireDedicatedPage';

export const metadata = pageMetadata(
  hireDedicatedPage.seoTitle,
  hireDedicatedPage.seoDescription,
  `/${hireDedicatedPage.slug}`,
);

export default function Page() {
  return <HireDedicatedPage />;
}
