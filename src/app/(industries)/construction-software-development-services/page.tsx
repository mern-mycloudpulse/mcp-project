import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { constructionPage } from '@/data/industries/constructionPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/construction-software-development-services';
export const metadata = pageMetadata(constructionPage.seoTitle, constructionPage.seoDescription, path);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: constructionPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(constructionPage.hero.title, constructionPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(constructionPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={constructionPage} /></>;
}
