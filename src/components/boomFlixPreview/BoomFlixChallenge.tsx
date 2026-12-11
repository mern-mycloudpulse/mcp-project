import { CaseStudyFeatureSplit } from '@/components/portfolio/CaseStudyFeatureSplit';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixChallenge() {
  const { challenge } = boomFlixPreview;

  return (
    <CaseStudyFeatureSplit
      id={challenge.id}
      variant="challenge"
      theme="light"
      mediaPosition="left"
      accent="primary"
      title={challenge.title}
      intro={challenge.intro}
      bullets={challenge.bullets}
      image={challenge.image}
      imageAlt={challenge.imageAlt}
    />
  );
}
