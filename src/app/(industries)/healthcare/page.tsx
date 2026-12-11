import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { healthcarePage } from '@/data/industries/healthcarePage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/healthcare';
export const metadata = pageMetadata(healthcarePage.seoTitle, healthcarePage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: healthcarePage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(healthcarePage.hero.title, healthcarePage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(healthcarePage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={healthcarePage} /></>; }

