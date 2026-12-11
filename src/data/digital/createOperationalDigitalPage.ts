import { digitalPageAssets } from './assets';
import {
  digitalClosing,
  heroDescriptionParagraphs,
  shortCapabilityParagraphs,
  shortDeliverables,
  shortProcessItems,
  whyChooseParagraphs,
  whyItMattersParagraphs,
} from './sharedUiCopy';
import type { DigitalGrowthContent } from './types';

type OperationalPageConfig = {
  path: string;
  serviceName: string;
  seoTitle: string;
  seoDescription: string;
  capabilities: Array<string | { title: string; label: string }>;
  metrics: string[];
  responsibleEyebrow: string;
  responsibleTitle: string;
  responsibleText: string;
  imageAlt: string;
};

const shortMetricText =
  'We define how this metric is calculated, its source of truth, review cadence, and the decision it supports—interpreted alongside volume, quality, and tracking reliability.';

export function createOperationalDigitalPage(config: OperationalPageConfig): DigitalGrowthContent {
  const assets = digitalPageAssets(config.path);
  const serviceLabel = config.serviceName.toLowerCase();
  const heroLead = config.seoDescription;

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
      paragraphs: whyItMattersParagraphs(config.serviceName, heroLead),
      image: assets.intro,
      imageAlt: config.imageAlt,
    },
    groups: [
      {
        eyebrow: 'Services',
        title: `Our ${config.serviceName}`,
        variant: 'cards',
        columns: 2,
        items: config.capabilities.map((capability) => {
          const title = typeof capability === 'string' ? capability : capability.title;
          return { title, paragraphs: shortCapabilityParagraphs(title) };
        }),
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
        lead: 'Dashboards should distinguish leading indicators from business outcomes. We aim to connect platform activity with website events, CRM records, or purchases where lawful and feasible.',
        variant: 'cards',
        columns: 4,
        items: config.metrics.map((title) => ({ title, text: shortMetricText })),
      },
      {
        eyebrow: config.responsibleEyebrow,
        title: config.responsibleTitle,
        paragraphs: [config.responsibleText],
        variant: 'cards',
        items: [],
      },
      {
        eyebrow: 'Business Needs',
        title: `${config.serviceName} for Different Business Needs`,
        paragraphs: [
          `Planning ${serviceLabel} for your organization? Share your goals, geography, customer profile, current channels, and performance data so we can discuss a scoped audit, pilot, or managed engagement.`,
        ],
        variant: 'cards',
        items: [],
      },
      {
        eyebrow: 'Deliverables',
        title: 'What Your Engagement Can Include',
        paragraphs: [
          'Depending on access and scope, deliverables may include audits, prioritized recommendations, briefs, measurement definitions, and performance reports.',
        ],
        variant: 'cards',
        columns: 2,
        tone: 'soft',
        items: shortDeliverables,
      },
      {
        eyebrow: 'Why MyCloudPulse',
        title: 'Why Choose MyCloudPulse',
        paragraphs: whyChooseParagraphs(serviceLabel),
        image: assets.intro,
        imageAlt: `${config.serviceName} planning and measurable growth`,
        variant: 'why-analytics',
        items: [],
      },
    ],
    faqs: [
      { q: 'How quickly can results appear?', a: 'Early delivery and engagement signals may appear soon after launch, but meaningful business trends require sufficient data and a realistic evaluation window. Timing depends on audience size, budget, sales cycle, and operational readiness.' },
      { q: 'Do we need to provide creative assets?', a: 'Existing brand guidelines, product information, approved claims, and customer insights are helpful. We can scope creative support separately where needed, with approval checkpoints before publication.' },
      { q: 'Is advertising or software spend included?', a: 'Media budgets, platform usage fees, messaging charges, and paid tools are normally separate from professional service fees unless explicitly included in the proposal.' },
      { q: 'Can you work with our existing CRM and website?', a: 'Often yes, subject to technical access, compatibility, data quality, and security review. We define integrations and responsibilities before implementation.' },
      { q: 'How will performance be reported?', a: 'We agree on KPIs, reporting frequency, source systems, and the decisions each report should support. Reports should explain both what happened and what the team recommends next.' },
      { q: 'Can we start with a pilot?', a: 'A scoped pilot is often sensible. It should have a focused audience, clear offer, enough budget or traffic to learn, and explicit criteria for continuing or changing direction.' },
      { q: 'What happens if performance is weak?', a: 'We investigate tracking, audience, offer, creative, destination experience, and follow-up rather than making unsupported assumptions. Findings become prioritized tests and corrective actions.' },
      { q: 'How do you handle privacy and platform rules?', a: 'We plan for relevant consent, opt-out, data protection, advertising policies, and business account controls. Final legal compliance decisions remain with the client and qualified advisers where necessary.' },
    ],
    closing: digitalClosing(`MyCloudPulse team planning ${serviceLabel}`, assets.closing),
  };
}
