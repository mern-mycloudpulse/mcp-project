import { BoomFlixChallenge } from './BoomFlixChallenge';
import { BoomFlixExperience } from './BoomFlixExperience';
import { BoomFlixFaq } from './BoomFlixFaq';
import { BoomFlixFeatures } from './BoomFlixFeatures';
import { BoomFlixHero } from './BoomFlixHero';
import { BoomFlixIndustryCta } from './BoomFlixIndustryCta';
import { BoomFlixOverview } from './BoomFlixOverview';
import { BoomFlixProcess } from './BoomFlixProcess';
import { BoomFlixQuote } from './BoomFlixQuote';
import { BoomFlixResults } from './BoomFlixResults';
import { BoomFlixSolution } from './BoomFlixSolution';
import { BoomFlixTechnology } from './BoomFlixTechnology';
import { BoomFlixToc } from './BoomFlixToc';
import { BoomFlixVisuals } from './BoomFlixVisuals';
import styles from './BoomFlixPreview.module.scss';

export function BoomFlixPreviewPage() {
  return (
    <div className={styles.root}>
      <BoomFlixToc />
      <BoomFlixHero />
      <BoomFlixOverview />
      <BoomFlixIndustryCta
        id="overview-cta"
        titleId="overview-cta-title"
        eyebrow="Ready to build"
        title="Turn Your Streaming Idea Into a Working Entertainment Platform"
        description="Build a multi-device entertainment platform with discovery, playback, profiles, and subscriptions that audiences can start using from day one."
        buttonLabel="Start Your Journey Today"
      />
      <BoomFlixChallenge />
      <BoomFlixSolution />
      <BoomFlixQuote />
      <BoomFlixProcess />
      <BoomFlixIndustryCta
        id="process-cta"
        titleId="process-cta-title"
        eyebrow="Proven Architecture"
        title="Build Your Custom Platform with Tested Development Workflows"
        description="From discovery architecture to responsive browsing UI, MyCloudPulse engineers platforms audiences love and content operators rely on."
        buttonLabel="Discuss Your Architecture"
      />
      <BoomFlixFeatures />
      <BoomFlixExperience />
      <BoomFlixTechnology />
      <BoomFlixIndustryCta
        id="technology-cta"
        titleId="technology-cta-title"
        eyebrow="Scalable & Future-Proof"
        title="Ready to Scale Your Digital Streaming Platform?"
        description="Leverage modular architecture, clean data contracts, and cross-platform performance engineered for high-traffic media distribution."
        buttonLabel="Book Free Technical Consultation"
      />
      <BoomFlixVisuals />
      <BoomFlixResults />
      <BoomFlixFaq />
    </div>
  );
}
