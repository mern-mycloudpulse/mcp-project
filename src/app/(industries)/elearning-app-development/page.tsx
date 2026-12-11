import { EducationPortfolioSection } from '@/components/industries/education/EducationPortfolioSection';
import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { SITE_URL } from '@/data/company';
import { elearningAppDevelopmentPage as content, elearningPortfolio } from '@/data/industries/elearningAppDevelopment';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = `/${content.slug}`;

export const metadata = pageMetadata(content.seoTitle, content.seoDescription, path, content.hero.image);

export default function Page() {
  return (
    <>
      <JsonLd data={[
        breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industries' },
          { name: content.menuLabel, path },
        ]),
        serviceJsonLd(content.hero.title, content.hero.description, `${SITE_URL}${path}`),
        faqJsonLd(content.faqs),
      ]} />
      <IndustryExperiencePage content={content} afterIntro={<EducationPortfolioSection {...elearningPortfolio} />} />
    </>
  );
}
