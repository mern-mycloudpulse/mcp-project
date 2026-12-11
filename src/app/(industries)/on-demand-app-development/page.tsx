import { IndustryExperiencePage } from '@/components/industries/shared/IndustryExperiencePage';
import { onDemandPage } from '@/data/industries/onDemandPage';
import { SITE_URL } from '@/data/company';
import { JsonLd } from '@/seo/JsonLd';
import { pageMetadata } from '@/seo/metadata';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
const path = '/on-demand-app-development';
export const metadata = pageMetadata(onDemandPage.seoTitle, onDemandPage.seoDescription, path);
export default function Page(){return <><JsonLd data={breadcrumbJsonLd([{name:'Home',path:'/'},{name:'Industries',path:'/industries'},{name:onDemandPage.menuLabel,path}])}/><JsonLd data={serviceJsonLd(onDemandPage.hero.title,onDemandPage.hero.description,`${SITE_URL}${path}`)}/><JsonLd data={faqJsonLd(onDemandPage.faqs.map(({q,a})=>({q,a})))}/><IndustryExperiencePage content={onDemandPage}/></>}

