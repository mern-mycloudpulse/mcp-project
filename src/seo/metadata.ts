import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/data/company';

export function pageMetadata(title: string, description: string, path: string, image?: string): Metadata {
  const canonical = `${SITE_URL}${path === '/' ? '' : path}`;
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const imageUrl = image ? (image.startsWith('http') ? image : `${SITE_URL}${image}`) : undefined;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: canonical,
      ...(imageUrl ? { images: [{ url: imageUrl, alt: title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}
