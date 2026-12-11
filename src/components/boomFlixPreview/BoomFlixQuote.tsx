import { CaseStudyQuote } from '@/components/portfolio/CaseStudyQuote';
import { boomFlixPreview } from '@/data/boomFlixPreview';

export function BoomFlixQuote() {
  const { quote } = boomFlixPreview;

  return (
    <CaseStudyQuote
      text={quote.text}
      logo={quote.logo}
      logoAlt="BoomFlix"
      meta={quote.meta}
    />
  );
}
