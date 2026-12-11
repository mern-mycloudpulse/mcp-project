import { CaseStudyOverview } from '@/components/portfolio/CaseStudyOverview';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixOverview() {
  const { overview } = boomFlixPreview;

  return (
    <CaseStudyOverview
      id={overview.id}
      title={overview.title}
      paragraphs={overview.paragraphs}
      image={overview.image}
      imageAlt={overview.imageAlt}
      ctaText={overview.cta}
      showFacts={false}
    />
  );
}
