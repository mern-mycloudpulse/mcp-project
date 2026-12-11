import { CaseStudyExperience } from '@/components/portfolio/CaseStudyExperience';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixExperience() {
  const { experience } = boomFlixPreview;

  return (
    <CaseStudyExperience
      id={experience.id}
      eyebrow={experience.eyebrow}
      title={experience.title}
      subtitle={experience.subtitle}
      paragraphs={experience.paragraphs}
      journeyEyebrow={experience.journeyEyebrow}
      journey={experience.journey}
    />
  );
}
