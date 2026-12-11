import { DatingPortfolioSection } from '@/components/industries/dating/DatingPortfolioSection';
import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { datingPage } from '@/data/industries/datingPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/dating-app-development';
export const metadata = pageMetadata(
  datingPage.seoTitle,
  'Looking for a Dating App Development Company in USA & India? We offer AI-powered dating app development services to build secure, scalable and user-friendly dating apps.',
  path,
  datingPage.hero.image,
);
export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: datingPage.menuLabel, path }])} />
      <JsonLd data={serviceJsonLd(datingPage.hero.title, datingPage.hero.description, `${SITE_URL}${path}`)} />
      <JsonLd data={faqJsonLd(datingPage.faqs.map(({ q, a }) => ({ q, a })))} />
      <IndustryExperiencePage
        content={datingPage}
        avifHeroPoster="/images/industries/dating/dating-app-development-hero-background-1343x571.avif"
        afterIntro={<DatingPortfolioSection key="dating-portfolio" />}
      />
    </>
  );
}
