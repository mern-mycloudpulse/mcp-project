import { digitalPageAssets } from './assets';
import {
  digitalClosing,
  heroDescriptionParagraphs,
  shortCapabilityParagraphs,
  shortDeliverables,
  shortOutcomes,
  shortProcessItems,
  whyChooseParagraphs,
  whyItMattersParagraphs,
} from './sharedUiCopy';
import type { DigitalGrowthContent } from './types';

type Workstream = { title: string; label?: string; includeOptimization?: boolean };

type EvidenceLedPageConfig = {
  path: string;
  serviceName: string;
  serviceLabel: string;
  seoTitle: string;
  seoDescription: string;
  discipline: string;
  outcome: string;
  workstreams: Workstream[];
  channelExamples: string;
  measurementFocus: string;
  reportMetricExamples: string;
  imageAlt: string;
};

export function createEvidenceLedMarketingPage(config: EvidenceLedPageConfig): DigitalGrowthContent {
  const assets = digitalPageAssets(config.path);
  const heroLead = `${config.outcome.charAt(0).toUpperCase()}${config.outcome.slice(1)} with transparent planning, practical execution and actionable reporting.`;

  return {
    path: config.path,
    seoTitle: config.seoTitle,
    seoDescription: config.seoDescription,
    showClientLogos: true,
    showRelated: false,
    showSupplemental: false,
    showTestimonials: true,
    compactSpacing: true,
    testimonialHeading: 'Client testimonials',
    faqIntro: { eyebrow: 'FAQs', title: 'Frequently Asked Questions', description: '', showCta: false },
    hero: {
      title: config.serviceName,
      description: heroLead,
      descriptionParagraphs: heroDescriptionParagraphs(config.serviceName, heroLead),
      cta: 'Discuss your project with MyCloudPulse',
      backgroundImage: assets.hero,
      backgroundPosition: 'center',
    },
    intro: {
      eyebrow: 'Why It Matters',
      title: `Why ${config.serviceName} Matters`,
      paragraphs: whyItMattersParagraphs(
        config.serviceName,
        `MyCloudPulse approaches ${config.discipline} as a coordinated service: clarify the customer, select the right channels, build trustworthy experiences and measure whether those experiences create ${config.outcome}.`,
      ),
      image: assets.intro,
      imageAlt: config.imageAlt,
    },
    groups: [
      {
        eyebrow: 'Services',
        title: `Our ${config.serviceName}`,
        variant: 'cards',
        columns: 2,
        items: config.workstreams.map((workstream) => ({
          title: workstream.title,
          paragraphs: shortCapabilityParagraphs(workstream.title),
        })),
      },
      {
        eyebrow: 'Process',
        title: `Our ${config.serviceName} Process`,
        variant: 'process',
        tone: 'soft',
        items: shortProcessItems,
      },
      {
        eyebrow: 'Outcomes',
        title: `What ${config.serviceName} Can Help You Achieve`,
        paragraphs: [
          `Our measurement framework focuses on ${config.measurementFocus}, interpreted alongside lead quality, sales cycle length, and data completeness.`,
        ],
        variant: 'cards',
        columns: 3,
        items: shortOutcomes,
      },
      {
        eyebrow: 'Roadmap',
        title: 'A Practical 90-Day Sequence',
        variant: 'cards',
        columns: 3,
        tone: 'soft',
        items: [
          { title: 'Days 1–30', text: 'Establish objectives, access and baselines. Audit current campaigns, define audiences, check measurement and prepare the highest-priority assets.' },
          { title: 'Days 31–60', text: 'Activate priority workstreams, validate quality, refine messages, and document structured tests where sample size allows.' },
          { title: 'Days 61–90', text: 'Consolidate evidence, improve the strongest paths and plan the next quarter with a clear distinction between proven opportunities and open hypotheses.' },
        ],
      },
      {
        eyebrow: 'Business Needs',
        title: `${config.serviceName} for Different Business Needs`,
        variant: 'cards',
        columns: 3,
        items: [
          { title: 'Software and SaaS Companies', text: `For software and SaaS companies, ${config.discipline} can support demos, trial sign-ups and conversations with relevant buying committees.` },
          { title: 'E-commerce and Consumer Brands', text: 'For e-commerce and consumer brands, emphasis may shift toward product education, trust signals, repeat purchase and efficient acquisition.' },
          { title: 'Professional, B2B, and Local Services', text: 'For professional services and B2B firms, high-quality enquiries and sales enablement often matter more than raw lead volume.' },
        ],
      },
      {
        eyebrow: 'Deliverables',
        title: 'What Your Engagement Can Include',
        paragraphs: [
          'Depending on access and scope, deliverables may include strategy, audience frameworks, implementation backlogs, measurement plans and recurring performance reviews.',
        ],
        variant: 'cards',
        columns: 2,
        tone: 'soft',
        items: shortDeliverables,
      },
      {
        eyebrow: 'Why MyCloudPulse',
        title: 'Why Choose MyCloudPulse',
        paragraphs: whyChooseParagraphs(config.serviceLabel),
        image: assets.intro,
        imageAlt: `${config.serviceName} planning and measurable growth`,
        variant: 'why-analytics',
        items: [],
      },
    ],
    faqs: [
      { q: 'How soon can results be expected?', a: `Timing depends on channel, sales cycle, baseline quality and execution readiness. Some ${config.discipline} signals appear quickly, while reliable business outcomes may require several cycles of testing and sales follow-up.` },
      { q: 'Do you work with our existing team?', a: 'Yes. We can operate alongside internal marketing, sales, design and development teams, with clear responsibilities and approval checkpoints.' },
      { q: 'Can you use our current accounts and tools?', a: 'Usually, subject to access and technical review. We prefer retaining client ownership and documenting integrations before making changes.' },
      { q: 'What budget should we allocate?', a: 'Budget is planned after reviewing goals, geography, audience size, creative needs and expected learning volume. Media costs and third-party subscriptions are scoped separately where applicable.' },
      { q: 'How do you report performance?', a: `We agree on definitions and report metrics such as ${config.reportMetricExamples}, with context on attribution, lead quality and next steps.` },
      { q: 'Will you guarantee results?', a: 'No ethical provider can guarantee a specific outcome independent of market conditions. We commit to a transparent process, measurement and evidence-led improvement.' },
      { q: 'Can you support international campaigns?', a: 'Campaigns can be planned for multiple markets subject to language, localization, platform availability and relevant privacy and advertising requirements.' },
      { q: 'What happens after the first quarter?', a: 'We review the evidence, identify scalable opportunities and propose a revised roadmap, including any changes to channels, creative production or technology.' },
    ],
    closing: digitalClosing(`MyCloudPulse team planning ${config.serviceLabel}`, assets.closing),
  };
}
