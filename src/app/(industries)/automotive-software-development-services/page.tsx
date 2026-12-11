import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { automotivePage } from '@/data/industries/automotivePage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/automotive-software-development-services';
export const metadata = pageMetadata(automotivePage.seoTitle, automotivePage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: automotivePage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(automotivePage.hero.title, automotivePage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(automotivePage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={automotivePage} /></>; }
