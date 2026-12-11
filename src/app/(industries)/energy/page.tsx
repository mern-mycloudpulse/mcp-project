import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { energyPage } from '@/data/industries/energyPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/energy';
export const metadata = pageMetadata(energyPage.seoTitle, energyPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: energyPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(energyPage.hero.title, energyPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(energyPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={energyPage} /></>; }

