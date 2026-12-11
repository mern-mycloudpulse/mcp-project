import { pageMetadata } from '@/seo/metadata';
import { aboutPage } from '@/data/about/aboutPage';
import { AboutMainContent } from '@/components/about/AboutMainContent';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';

export const metadata = pageMetadata(
  aboutPage.seoTitle,
  aboutPage.seoDescription,
  `/${aboutPage.slug}`,
);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])} />
      <AboutMainContent />
    </>
  );
}
