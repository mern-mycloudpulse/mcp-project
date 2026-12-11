import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { groceryPage } from '@/data/industries/groceryPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/grocery-app-development';
export const metadata = pageMetadata(groceryPage.seoTitle, groceryPage.seoDescription, path);
export default function Page() {
  return <><JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: groceryPage.menuLabel, path }])} /><JsonLd data={serviceJsonLd(groceryPage.hero.title, groceryPage.hero.description, `${SITE_URL}${path}`)} /><JsonLd data={faqJsonLd(groceryPage.faqs.map(({ q, a }) => ({ q, a })))} /><IndustryExperiencePage content={groceryPage} /></>;
}
