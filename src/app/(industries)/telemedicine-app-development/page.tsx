import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { telemedicinePage } from '@/data/industries/telemedicinePage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/telemedicine-app-development';
export const metadata = pageMetadata(telemedicinePage.seoTitle, telemedicinePage.seoDescription, path);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: telemedicinePage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(telemedicinePage.hero.title, telemedicinePage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(telemedicinePage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={telemedicinePage} /></>;
}
