import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { taxiBookingPage } from '@/data/industries/taxiBookingPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/taxi-booking-app-development';
export const metadata = pageMetadata(taxiBookingPage.seoTitle, taxiBookingPage.seoDescription, path, taxiBookingPage.hero.image);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: taxiBookingPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(taxiBookingPage.hero.title, taxiBookingPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(taxiBookingPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={taxiBookingPage} /></>;
}
