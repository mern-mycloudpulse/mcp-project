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

type WorkstreamMode = 'define' | 'practical' | 'execute' | 'measure';
type ContextKind = 'local' | 'enterprise' | 'ecommerce' | 'ai';

type ExpandedSeoPageOptions = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  serviceName: string;
  serviceNameLower: string;
  heroDescription: string;
  serviceLead: string;
  contextKind: ContextKind;
  workstreams: { title: string; mode: WorkstreamMode }[];
  audiences: string[];
  metrics: string[];
  faqs: { q: string; a: string }[];
  imageAlt: string;
};

const shortAudienceText = (audience: string) =>
  `For ${audience.toLowerCase()}, the strategy reflects the decision process and vocabulary buyers use—suitability, boundaries, next steps, and trust—while reporting separates visibility from commercial outcomes.`;

const shortMetricText = (metric: string) =>
  `We define how ${metric.toLowerCase()} is measured, its source, and the decision it supports, using sensible time windows and reviewing trends alongside implementation dates.`;

export function createExpandedSeoPage(options: ExpandedSeoPageOptions): DigitalGrowthContent {
  const assets = digitalPageAssets(options.path);
  return {
    path: options.path,
    seoTitle: options.seoTitle,
    seoDescription: options.seoDescription,
    showClientLogos: true,
    showRelated: false,
    showSupplemental: false,
    showTestimonials: true,
    compactSpacing: true,
    testimonialHeading: 'Client testimonials',
    faqIntro: { eyebrow: 'FAQs', title: 'Frequently Asked Questions', description: '', showCta: false },
    hero: {
      title: options.serviceName,
      description: options.heroDescription,
      descriptionParagraphs: heroDescriptionParagraphs(options.serviceName, options.heroDescription),
      cta: 'Discuss your project with MyCloudPulse',
      backgroundImage: assets.hero,
      backgroundPosition: 'center',
    },
    intro: {
      eyebrow: 'Why It Matters',
      title: `Why ${options.serviceName} Matters`,
      paragraphs: whyItMattersParagraphs(options.serviceName, options.heroDescription),
      image: assets.intro,
      imageAlt: options.imageAlt,
    },
    groups: [
      {
        eyebrow: 'Services',
        title: `Our ${options.serviceName}`,
        lead: options.serviceLead,
        variant: 'cards',
        columns: 2,
        items: options.workstreams.map((item) => ({
          title: item.title,
          paragraphs: shortCapabilityParagraphs(item.title),
        })),
      },
      {
        eyebrow: 'Process',
        title: `Our ${options.serviceName} Process`,
        variant: 'process',
        tone: 'soft',
        items: shortProcessItems,
      },
      {
        eyebrow: 'Outcomes',
        title: `What ${options.serviceName} Can Help You Achieve`,
        variant: 'cards',
        columns: 3,
        items: shortOutcomes,
      },
      {
        eyebrow: 'Business Needs',
        title: `${options.serviceName} for Different Business Needs`,
        variant: 'cards',
        columns: 2,
        tone: 'soft',
        items: options.audiences.map((title) => ({ title, text: shortAudienceText(title) })),
      },
      {
        eyebrow: 'Measurement',
        title: 'Performance Measurement and Reporting',
        lead: 'No single metric captures organic discovery. We use a balanced scorecard and explain which indicators are measurable, directional, or influenced by external factors.',
        variant: 'cards',
        columns: 3,
        items: options.metrics.map((title) => ({ title, text: shortMetricText(title) })),
      },
      {
        eyebrow: 'Deliverables',
        title: 'What Your Engagement Can Include',
        paragraphs: [
          'Deliverables are adjusted to the agreed statement of work. Platform access, content approvals, developer availability, and third-party costs should be agreed before work begins.',
        ],
        variant: 'cards',
        columns: 2,
        tone: 'soft',
        items: shortDeliverables,
      },
      {
        eyebrow: 'Why MyCloudPulse',
        title: 'Why Choose MyCloudPulse',
        paragraphs: whyChooseParagraphs(options.serviceNameLower),
        image: assets.intro,
        imageAlt: `${options.serviceName} planning and measurable growth`,
        variant: 'why-analytics',
        items: [],
      },
    ],
    faqs: options.faqs,
    closing: digitalClosing(`MyCloudPulse team planning ${options.serviceNameLower}`, assets.closing),
  };
}
