import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { financePage } from '@/data/industries/financePage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/finance';
export const metadata = pageMetadata(financePage.seoTitle, financePage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: financePage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(financePage.hero.title, financePage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(financePage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={financePage} /></>; }

