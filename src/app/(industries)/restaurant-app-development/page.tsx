import { RestaurantPortfolioSection } from '@/components/industries/restaurant/RestaurantPortfolioSection';
import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { restaurantPage } from '@/data/industries/restaurantPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path='/restaurant-app-development'; export const metadata=pageMetadata(restaurantPage.seoTitle,restaurantPage.seoDescription,path); export default function Page(){return <><JsonLd data={breadcrumbJsonLd([{name:'Home',path:'/'},{name:'Industries',path:'/industries'},{name:restaurantPage.menuLabel,path}])}/><JsonLd data={serviceJsonLd(restaurantPage.hero.title,restaurantPage.hero.description,`${SITE_URL}${path}`)}/><JsonLd data={faqJsonLd(restaurantPage.faqs.map(({q,a})=>({q,a})))}/><IndustryExperiencePage content={restaurantPage} afterIntro={<RestaurantPortfolioSection />}/></>}

