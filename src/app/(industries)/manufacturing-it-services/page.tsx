import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { manufacturingPage } from '@/data/industries/manufacturingPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/manufacturing-it-services';
export const metadata = pageMetadata(manufacturingPage.seoTitle, manufacturingPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: manufacturingPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(manufacturingPage.hero.title, manufacturingPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(manufacturingPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={manufacturingPage} /></>; }

