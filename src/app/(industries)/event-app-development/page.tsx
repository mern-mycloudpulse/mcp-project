import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { eventsPage } from '@/data/industries/eventsPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/event-app-development';
export const metadata = pageMetadata(eventsPage.seoTitle, eventsPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: eventsPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(eventsPage.hero.title, eventsPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(eventsPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={eventsPage} /></>; }

