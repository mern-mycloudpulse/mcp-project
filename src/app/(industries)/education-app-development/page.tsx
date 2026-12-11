import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { EducationPortfolioSection } from '@/components/industries/education/EducationPortfolioSection';
import { educationPage } from '@/data/industries/educationPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/education-app-development';
export const metadata = pageMetadata(educationPage.seoTitle, educationPage.seoDescription, path, educationPage.hero.image);
export default function Page() { return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: educationPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(educationPage.hero.title, educationPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(educationPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={educationPage} afterIntro={<EducationPortfolioSection />} /></>; }

