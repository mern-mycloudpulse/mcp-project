import { type ReactNode } from 'react';
import { preload } from 'react-dom';
import type { Testimonial } from '@/data/testimonials';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import { heroImageSrc } from '@/lib/heroImageSrc';
import { IndustryExperiencePageClient } from './IndustryExperiencePageClient';

/**
 * Server wrapper: emit an early LCP preload in the document head so the hero
 * image starts fetching before client JS/hydration. Does not change below-fold
 * content rendering (SEO sections stay as they are).
 */
export function IndustryExperiencePage({
  content,
  afterIntro,
  testimonials,
  avifHeroPoster,
}: {
  content: IndustryPageData;
  afterIntro?: ReactNode;
  testimonials?: Testimonial[];
  avifHeroPoster?: string;
}) {
  const heroImage = heroImageSrc(content.hero.image);
  // Always preload the WebP used by <img src>; also preload AVIF when present.
  if (heroImage) {
    preload(heroImage, { as: 'image', fetchPriority: 'high' });
  }
  if (avifHeroPoster) {
    preload(avifHeroPoster, { as: 'image', type: 'image/avif', fetchPriority: 'high' });
  }

  return (
    <IndustryExperiencePageClient
      content={content}
      afterIntro={afterIntro}
      testimonials={testimonials}
      avifHeroPoster={avifHeroPoster}
    />
  );
}
