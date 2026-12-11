import dynamic from 'next/dynamic';
import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { foodDeliveryPage } from '@/data/industries/foodDeliveryPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';

const FoodPortfolioSection = dynamic(
  () =>
    import('@/components/industries/food-delivery/FoodPortfolioSection').then((module) => ({
      default: module.FoodPortfolioSection,
    })),
  { ssr: true },
);

const path = '/food-delivery-app-development';
export const metadata = pageMetadata(
  foodDeliveryPage.seoTitle,
  'Looking for a Food Delivery App Development Company in USA & India? We offer AI-powered Food Delivery app development services to build secure, scalable food delivery apps.',
  path,
  foodDeliveryPage.hero.image,
);
export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: foodDeliveryPage.menuLabel, path }])} />
      <JsonLd data={serviceJsonLd(foodDeliveryPage.hero.title, foodDeliveryPage.hero.description, `${SITE_URL}${path}`)} />
      <JsonLd data={faqJsonLd(foodDeliveryPage.faqs.map(({ q, a }) => ({ q, a })))} />
      <IndustryExperiencePage
        content={foodDeliveryPage}
        avifHeroPoster="/images/industries/food-delivery/food-delivery-app-development-hero-background-1343x571.avif"
        afterIntro={<FoodPortfolioSection />}
      />
    </>
  );
}
