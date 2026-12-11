import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { astrologyPage } from '@/data/industries/astrologyPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/astrology-app-development';
export const metadata = pageMetadata(astrologyPage.seoTitle, astrologyPage.seoDescription, path);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: astrologyPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(astrologyPage.hero.title, astrologyPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(astrologyPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={astrologyPage} /></>;
}
