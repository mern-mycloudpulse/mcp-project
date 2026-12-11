import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { wearablePage } from '@/data/industries/wearablePage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const path = '/wearable-devices-app-development';

export const metadata = pageMetadata(wearablePage.seoTitle, wearablePage.seoDescription, path);

export default function Page() {
  return <>
    <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: wearablePage.menuLabel, path }])} />
    <JsonLd data={serviceJsonLd(wearablePage.hero.title, wearablePage.hero.description, `${SITE_URL}${path}`)} />
    <JsonLd data={faqJsonLd(wearablePage.faqs.map(({ q, a }) => ({ q, a })))} />
    <IndustryExperiencePage content={wearablePage} />
  </>;
}
