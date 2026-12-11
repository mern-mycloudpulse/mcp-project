import { pageMetadata } from '@/seo/metadata';
import { clientTestimonialsPage } from '@/data/about/clientTestimonialsPage';
import { ClientTestimonialsPage } from '@/components/about/ClientTestimonialsPage';

export const metadata = pageMetadata(
  clientTestimonialsPage.seoTitle,
  clientTestimonialsPage.seoDescription,
  `/${clientTestimonialsPage.slug}`,
);

export default function Page() {
  return <ClientTestimonialsPage />;
}
