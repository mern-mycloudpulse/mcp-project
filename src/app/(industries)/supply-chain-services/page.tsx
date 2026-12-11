import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { supplyChainPage } from '@/data/industries/supplyChainPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/supply-chain-services';
export const metadata = pageMetadata(supplyChainPage.seoTitle, supplyChainPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: supplyChainPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(supplyChainPage.hero.title, supplyChainPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(supplyChainPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={supplyChainPage} /></>; }

