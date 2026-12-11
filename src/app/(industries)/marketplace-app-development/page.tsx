import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { marketplacePage } from '@/data/industries/marketplacePage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/marketplace-app-development';
export const metadata = pageMetadata(marketplacePage.seoTitle, marketplacePage.seoDescription, path);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: marketplacePage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(marketplacePage.hero.title, marketplacePage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(marketplacePage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={marketplacePage} /></>;
}
