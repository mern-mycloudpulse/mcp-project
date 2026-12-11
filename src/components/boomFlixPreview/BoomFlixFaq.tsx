import { CaseStudyFaq } from '@/components/portfolio/CaseStudyFaq';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixFaq() {
  const { faq } = boomFlixPreview;

  return (
    <CaseStudyFaq
      id={faq.id}
      title={faq.title}
      description={faq.description}
      items={faq.items}
    />
  );
}
