import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import { IndustryBackgroundCta } from './IndustryBackgroundCta';

export function IndustryServicesCta({ content }: { content: IndustryPageData }) {
  return (
    <IndustryBackgroundCta
      titleId={`${content.slug}-services-cta-title`}
      eyebrow="Ready to build"
      title={`Ready to Build Your ${content.menuLabel} Solution`}
      description="Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence."
      buttonLabel="Get a Free Quote!"
      image={content.close.image}
      imageAlt={content.close.imageAlt ?? content.hero.imageAlt}
    />
  );
}
