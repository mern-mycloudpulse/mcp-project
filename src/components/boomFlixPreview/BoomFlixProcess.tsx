import { CaseStudyProcess } from '@/components/portfolio/CaseStudyProcess';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixProcess() {
  const { process } = boomFlixPreview;

  return (
    <CaseStudyProcess
      id={process.id}
      title={process.title}
      description={process.description}
      columns={process.columns}
    />
  );
}
