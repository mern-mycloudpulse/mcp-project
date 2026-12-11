import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { politicsPage } from '@/data/industries/politicsPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/political-app-development';
export const metadata = pageMetadata(politicsPage.seoTitle, politicsPage.seoDescription, path);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: politicsPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(politicsPage.hero.title, politicsPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(politicsPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={politicsPage} /></>;
}
