import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { realEstatePage } from '@/data/industries/realEstatePage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/real-estate-app-development';
export const metadata = pageMetadata(realEstatePage.seoTitle, realEstatePage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: realEstatePage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(realEstatePage.hero.title, realEstatePage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(realEstatePage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={realEstatePage} /></>; }

