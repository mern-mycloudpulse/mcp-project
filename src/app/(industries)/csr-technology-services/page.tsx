import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { csrPage } from '@/data/industries/csrPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/csr-technology-services';
export const metadata = pageMetadata(csrPage.seoTitle, csrPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: csrPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(csrPage.hero.title, csrPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(csrPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={csrPage} /></>; }

