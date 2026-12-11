import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServiceDetail } from '@/components/services/generic/ServiceDetail';
import { getServicePage, servicePages } from '@/data/services/servicePages';
import { pageMetadata } from '@/seo/metadata';

type Props = { params: Promise<{ slug: string }> };

const DEDICATED_MARKETING_SLUGS = new Set([
  'hire-dedicated-developers',
  'hire-flutter-app-developers',
  'hire-android-app-developers',
  'it-staff-augmentation',
  'managed-it-services',
  'on-demand-solutions',
  'ewallet-app-development',
  'short-video-app-development',
  'sports-prediction-game-development',
  'digital-marketing-services',
  'elearning-solutions',
  'blockchain-app-development',
  'saas-development-company',
  // Dedicated portfolio page at /media-entertainment-solutions
  'media-entertainment-solutions',
  // Retired URL — handled by /telemedicine-software-development redirect page + next.config
  'telemedicine-software-development',
]);

export function generateStaticParams() {
  return servicePages
    .filter((s) => !DEDICATED_MARKETING_SLUGS.has(s.slug))
    .map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (DEDICATED_MARKETING_SLUGS.has(slug)) return {};
  const page = getServicePage(slug);
  if (!page) return {};
  return pageMetadata(page.seoTitle, page.seoDescription, `/${page.slug}`);
}

export default async function ServiceSlugPage({ params }: Props) {
  const { slug } = await params;
  if (DEDICATED_MARKETING_SLUGS.has(slug) || !getServicePage(slug)) notFound();
  return <ServiceDetail slug={slug} />;
}
