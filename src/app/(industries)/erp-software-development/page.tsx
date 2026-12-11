import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { erpPage } from '@/data/industries/erpPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/erp-software-development';
export const metadata = pageMetadata(erpPage.seoTitle, erpPage.seoDescription, path);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: erpPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(erpPage.hero.title, erpPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(erpPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={erpPage} /></>;
}
