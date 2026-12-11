import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { fitnessPage } from '@/data/industries/fitnessPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/fitness-app-development-services';
export const metadata = pageMetadata(fitnessPage.seoTitle, fitnessPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: fitnessPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(fitnessPage.hero.title, fitnessPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(fitnessPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={fitnessPage} /></>; }

