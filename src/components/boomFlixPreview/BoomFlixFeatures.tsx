import { CaseStudyFeatures } from '@/components/portfolio/CaseStudyFeatures';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixFeatures() {
  const { features } = boomFlixPreview;

  return (
    <CaseStudyFeatures
      id={features.id}
      title={features.title}
      description={features.description}
      items={features.items}
      image={features.image}
      imageAlt={features.imageAlt}
      ctaText={features.cta}
    />
  );
}
