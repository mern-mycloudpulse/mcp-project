import type { Metadata } from 'next';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, homepageJsonLd } from '@/seo/schemas';
import { Home } from '@/components/Home';
import { homePage } from '@/data/homePage';

const { seo } = homePage;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  keywords: [...seo.keywords],
  authors: seo.authors.map((name) => ({ name })),
  creator: seo.authors[0],
  publisher: seo.authors[0],
  robots: seo.robots,
  alternates: { canonical: seo.canonical },
  openGraph: {
    type: 'website',
    url: seo.openGraphUrl,
    siteName: seo.siteName,
    title: seo.title,
    description: seo.description,
    locale: seo.locale,
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
  },
  other: {
    'x-ua-compatible': 'IE=edge',
  },
};

export default function Page() {
  const graphs = homepageJsonLd();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }])} />
      <JsonLd data={graphs[0]} />
      <JsonLd data={graphs[1]} />
      <Home />
    </>
  );
}
