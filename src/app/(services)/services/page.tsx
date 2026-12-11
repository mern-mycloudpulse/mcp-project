import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { servicesMainPage } from '@/data/services/servicesMainPage';
import { ServicesPage } from '@/components/services/landing/ServicesPage';

const faqs = servicesMainPage.faqs.items.map((item) => ({
  q: item.question,
  a: item.answer.join(' '),
}));

export const metadata = pageMetadata(
  servicesMainPage.hero.title,
  servicesMainPage.hero.description,
  '/services',
);

export default function ServicesRoute() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={serviceJsonLd(
          servicesMainPage.hero.title,
          servicesMainPage.hero.description,
          `${SITE_URL}/services`,
        )}
      />
      <ServicesPage />
    </>
  );
}
