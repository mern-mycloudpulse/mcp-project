import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { socialMediaPage } from '@/data/industries/socialMediaPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/social-media-app-development';
export const metadata = pageMetadata(socialMediaPage.seoTitle, socialMediaPage.seoDescription, path);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: socialMediaPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(socialMediaPage.hero.title, socialMediaPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(socialMediaPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={socialMediaPage} /></>; }

