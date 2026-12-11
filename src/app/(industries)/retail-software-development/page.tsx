import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { retailPage } from '@/data/industries/retailPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/retail-software-development';
export const metadata = pageMetadata(retailPage.seoTitle, retailPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: retailPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(retailPage.hero.title, retailPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(retailPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={retailPage} /></>; }

