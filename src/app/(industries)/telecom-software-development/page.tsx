import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { telecomPage } from '@/data/industries/telecomPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/telecom-software-development';
export const metadata = pageMetadata(telecomPage.seoTitle, telecomPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: telecomPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(telecomPage.hero.title, telecomPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(telecomPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={telecomPage} /></>; }

