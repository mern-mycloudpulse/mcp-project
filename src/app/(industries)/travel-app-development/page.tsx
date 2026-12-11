import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { travelPage } from '@/data/industries/travelPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/travel-app-development';
export const metadata = pageMetadata(travelPage.seoTitle, travelPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: travelPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(travelPage.hero.title, travelPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(travelPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={travelPage} /></>; }

