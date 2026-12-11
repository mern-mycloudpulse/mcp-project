import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { agriculturePage } from '@/data/industries/agriculturePage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/agriculture-software-development-services';
export const metadata = pageMetadata(agriculturePage.seoTitle, agriculturePage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: agriculturePage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(agriculturePage.hero.title, agriculturePage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(agriculturePage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={agriculturePage} /></>; }
