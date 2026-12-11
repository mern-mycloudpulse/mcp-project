import { pageMetadata } from '@/seo/metadata';
import { lifeAtPage } from '@/data/about/lifeAtPage';
import { LifeAtPage } from '@/components/about/LifeAtPage';

export const metadata = pageMetadata(
  lifeAtPage.seoTitle,
  lifeAtPage.seoDescription,
  `/${lifeAtPage.slug}`,
);

export default function Page() {
  return <LifeAtPage />;
}
