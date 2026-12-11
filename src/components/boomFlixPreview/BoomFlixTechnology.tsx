import { CaseStudyTechnology } from '@/components/portfolio/CaseStudyTechnology';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixTechnology() {
  const { technology } = boomFlixPreview;

  return (
    <CaseStudyTechnology
      id={technology.id}
      eyebrow={technology.eyebrow}
      title={technology.title}
      intro={technology.intro}
      groups={technology.groups}
      closing={technology.closing}
    />
  );
}
