import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { entertainmentPage } from '@/data/industries/entertainmentPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/entertainment-app-development';
export const metadata = pageMetadata(entertainmentPage.seoTitle, entertainmentPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: entertainmentPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(entertainmentPage.hero.title, entertainmentPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(entertainmentPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={entertainmentPage} /></>; }

