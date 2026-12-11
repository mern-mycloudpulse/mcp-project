import { pageMetadata } from '@/seo/metadata';
import { careerPage } from '@/data/about/careerPage';
import { CareerPage } from '@/components/about/CareerPage';

export const metadata = pageMetadata(
  careerPage.seoTitle,
  careerPage.seoDescription,
  `/${careerPage.slug}`,
);

export default function Page() {
  return <CareerPage />;
}
