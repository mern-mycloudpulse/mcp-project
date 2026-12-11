import { CaseStudyResults } from '@/components/portfolio/CaseStudyResults';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixResults() {
  const { results } = boomFlixPreview;

  return (
    <CaseStudyResults
      id={results.id}
      title={results.title}
      description={results.description}
      items={results.items}
      aside={results.aside}
    />
  );
}
