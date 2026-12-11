import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { emobilityPage } from '@/data/industries/emobilityPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/emobility-technology-solutions';
export const metadata = pageMetadata(emobilityPage.seoTitle, emobilityPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: emobilityPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(emobilityPage.hero.title, emobilityPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(emobilityPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={emobilityPage} /></>; }
