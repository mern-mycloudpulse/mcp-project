import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { logisticsPage } from '@/data/industries/logisticsPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/logistics-software-development-services';
export const metadata = pageMetadata(logisticsPage.seoTitle, logisticsPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: logisticsPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(logisticsPage.hero.title, logisticsPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(logisticsPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={logisticsPage} /></>; }
