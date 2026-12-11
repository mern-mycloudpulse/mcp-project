import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { aviationPage } from '@/data/industries/aviationPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/aviation-software-development-services';
export const metadata = pageMetadata(aviationPage.seoTitle, aviationPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: aviationPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(aviationPage.hero.title, aviationPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(aviationPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={aviationPage} /></>; }

