import { OttPortfolioSection } from '@/components/industries/ott/OttPortfolioSection';
import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { ottPage } from '@/data/industries/ottPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/ott-app-development';
export const metadata = pageMetadata(ottPage.seoTitle, ottPage.seoDescription, path, ottPage.hero.image);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: ottPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(ottPage.hero.title, ottPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(ottPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={ottPage} afterIntro={<OttPortfolioSection key="ott-portfolio" />} /></>;
}
