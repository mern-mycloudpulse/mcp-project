import { CaseStudyFeatureSplit } from '@/components/portfolio/CaseStudyFeatureSplit';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixSolution() {
  const { solution } = boomFlixPreview;

  return (
    <CaseStudyFeatureSplit
      id={solution.id}
      variant="solution"
      theme="dark"
      mediaPosition="right"
      accent="secondary"
      title={solution.title}
      intro={solution.intro}
      bullets={solution.bullets}
      image={solution.image}
      imageAlt={solution.imageAlt}
      ctaText={solution.cta}
    />
  );
}
