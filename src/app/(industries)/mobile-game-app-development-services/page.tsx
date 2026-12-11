import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { gamingPage } from '@/data/industries/gamingPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/mobile-game-app-development-services';
export const metadata = pageMetadata(gamingPage.seoTitle, gamingPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: gamingPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(gamingPage.hero.title, gamingPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(gamingPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={gamingPage} /></>; }

