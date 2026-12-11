import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { hotelPage } from '@/data/industries/hotelPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/hotel-app-development';
export const metadata = pageMetadata(hotelPage.seoTitle, hotelPage.seoDescription, path);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: hotelPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(hotelPage.hero.title, hotelPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(hotelPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={hotelPage} /></>;
}
