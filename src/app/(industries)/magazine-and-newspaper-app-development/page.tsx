import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { magazineNewspaperPage } from '@/data/industries/magazineNewspaperPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/magazine-and-newspaper-app-development';
export const metadata = pageMetadata(magazineNewspaperPage.seoTitle, magazineNewspaperPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: magazineNewspaperPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(magazineNewspaperPage.hero.title, magazineNewspaperPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(magazineNewspaperPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={magazineNewspaperPage} /></>; }

