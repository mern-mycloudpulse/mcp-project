import { ElearningPage } from '@/components/industries/elearning/ElearningPage';
import { elearningPage } from '@/data/industries/elearning';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd } from '@/seo/schemas';

export const metadata = pageMetadata(
  elearningPage.seo.title,
  elearningPage.seo.description,
  elearningPage.route,
  elearningPage.image,
);

export default function Page() {
  return (
    <>
      <JsonLd data={[
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: elearningPage.name, path: elearningPage.route },
        ]),
        faqJsonLd(elearningPage.faqs),
      ]} />
      <ElearningPage />
    </>
  );
}
