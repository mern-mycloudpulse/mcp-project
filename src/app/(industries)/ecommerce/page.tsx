import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { ecommercePage } from '@/data/industries/ecommercePage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/ecommerce';
export const metadata = pageMetadata(ecommercePage.seoTitle, ecommercePage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: ecommercePage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(ecommercePage.hero.title, ecommercePage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(ecommercePage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={ecommercePage} /></>; }

