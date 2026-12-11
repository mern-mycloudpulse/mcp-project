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

type CampaignPageOptions = {
  path: string;
  seoTitle: string;
  seoDescription: string;
  serviceName: string;
  serviceNameLower: string;
  primaryKeyword: string;
  supportingKeywords: string;
  imageAlt: string;
  heroImage?: string;
  introImage?: string;
  capabilities: { title: string; text: string }[];
  channelOptions: string[];
  measurement?: { title: string; text: string }[];
  roadmap?: { title: string; text: string }[];
  businessNeeds: string[];
  faqs?: { q: string; a: string }[];
};

export const standardCampaignMeasurement = [
  { title: 'Reach and visibility', text: 'Who had a reasonable opportunity to see the message, and whether that audience matched the intended market.' },
  { title: 'Engagement quality', text: 'Whether interactions suggest genuine attention, curiosity or intent rather than accidental or low-value activity.' },
  { title: 'Conversion integrity', text: 'Whether forms, calls, bookings and purchases are recorded accurately and without obvious duplication.' },
  { title: 'Lead qualification', text: 'How many inquiries meet fit criteria, receive follow-up and progress into a meaningful sales conversation.' },
  { title: 'Cost efficiency', text: 'How spend and team effort relate to verified outcomes, including the cost of low-quality leads and creative production.' },
  { title: 'Pipeline and revenue', text: 'Where available, how marketing-sourced opportunities progress through proposals, wins and retained customer value.' },
  { title: 'Learning velocity', text: 'How frequently the team tests a meaningful hypothesis, reaches a defensible conclusion and applies the result.' },
];

export const standardCampaignRoadmap = [
  { title: 'Days 1–30: Establish foundations', text: 'Agree goals, confirm ownership, audit tracking and assets, map audiences, identify operational bottlenecks and prepare a prioritized backlog.' },
  { title: 'Days 31–60: Launch controlled improvements', text: 'Publish or update approved assets, run structured tests, review landing-page behavior and check whether leads are handled within the agreed response window.' },
  { title: 'Days 61–90: Consolidate evidence', text: 'Compare performance with baseline, assess lead quality, document learning and recommend where to increase, maintain or reduce effort.' },
];

export const standardCampaignFaqs = [
  { q: 'How soon can we expect results?', a: 'Early technical or operational fixes may show effects quickly, but meaningful performance evaluation depends on audience size, budget, decision cycle and tracking quality. We agree review windows before judging a test.' },
  { q: 'What information do you need from us?', a: 'We typically need service priorities, target geography, audience definitions, account access, brand guidance, offer details, relevant historical data and an owner for approvals.' },
  { q: 'Can you work with our existing sales team?', a: 'Yes. A practical program benefits from regular feedback on lead quality, response time, objections and conversion outcomes. We can structure reporting and handoffs around existing processes.' },
  { q: 'Do you provide content and creative assets?', a: 'Creative requirements can be scoped into the engagement. The mix of copywriting, design, video editing and development should be confirmed before kickoff.' },
  { q: 'How do you report performance?', a: 'We recommend a recurring report covering activities completed, outcome metrics, quality signals, budget or effort utilization, experiments, risks and next actions.' },
  { q: 'Can you guarantee a specific result?', a: 'No responsible provider can guarantee platform delivery, buyer behavior or a fixed commercial outcome. We can commit to agreed work, governance, transparent reporting and disciplined optimization.' },
  { q: 'Can this service integrate with our website or CRM?', a: 'Integration options depend on the current systems, available APIs, access permissions and privacy requirements. We review feasibility before committing to an implementation.' },
  { q: 'Is this suitable for a new business?', a: 'Yes, provided the business has a clear offer, a workable customer response process and realistic expectations about testing. Smaller programs should concentrate on fewer hypotheses.' },
  { q: 'How do you decide what to optimize first?', a: 'We prioritize material measurement failures, poor audience-offer fit, broken conversion journeys and high-impact opportunities before cosmetic changes.' },
  { q: 'What happens after the first three months?', a: 'We review what the evidence supports and propose a continuation plan with clear priorities, resource needs, experiments and reporting cadence.' },
];

function shortCapabilityFromText(title: string, text: string) {
  const first =
    text.length <= 220 ? text : `${text.slice(0, 200).replace(/\s+\S*$/, '')}.`;
  return [first, shortCapabilityParagraphs(title)[1]];
}

export function createCampaignDigitalPage(options: CampaignPageOptions): DigitalGrowthContent {
  const assets = digitalPageAssets(options.path);
  const heroImage = options.heroImage ?? assets.hero;
  const introImage = options.introImage ?? assets.intro;
  const heroLead = options.seoDescription;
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
      description: heroLead,
      descriptionParagraphs: heroDescriptionParagraphs(options.serviceName, heroLead),
      cta: 'Discuss your project with MyCloudPulse',
      backgroundImage: heroImage,
      backgroundPosition: 'center',
    },
    intro: {
      eyebrow: 'Why It Matters',
      title: `Why ${options.serviceName} Matters`,
      paragraphs: whyItMattersParagraphs(options.serviceName, heroLead),
      image: introImage,
      imageAlt: options.imageAlt,
    },
    groups: [
      {
        eyebrow: 'Services',
        title: `Our ${options.serviceName}`,
        variant: 'cards',
        columns: 2,
        items: options.capabilities.map((item) => ({
          title: item.title,
          paragraphs: shortCapabilityFromText(item.title, item.text),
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
        eyebrow: 'Campaign Options',
        title: 'Channel and Campaign Applications',
        variant: 'cards',
        columns: 3,
        items: options.channelOptions.map((title) => ({
          title,
          text: 'We assess its role in the customer journey, required assets, maintenance effort, and the metrics needed to evaluate its contribution.',
        })),
      },
      {
        eyebrow: 'Outcomes',
        title: `What ${options.serviceName} Can Help You Achieve`,
        variant: 'cards',
        columns: 3,
        items: (options.measurement ?? standardCampaignMeasurement).map((item) => ({
          title: item.title,
          text: item.text,
        })),
      },
      {
        eyebrow: 'Roadmap',
        title: 'A Practical 90-Day Sequence',
        variant: 'cards',
        columns: 3,
        tone: 'soft',
        items: (options.roadmap ?? standardCampaignRoadmap).map((item) => ({
          title: item.title,
          text: item.text,
        })),
      },
      {
        eyebrow: 'Business Needs',
        title: `${options.serviceName} for Different Business Needs`,
        variant: 'cards',
        columns: 3,
        tone: 'soft',
        items: options.businessNeeds.map((title) => ({
          title,
          text: 'Campaign planning reflects the buyer’s questions, trust requirements, and decision timeline—adapted to the industry rather than a universal template.',
        })),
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
        paragraphs: whyChooseParagraphs(options.serviceNameLower),
        image: introImage,
        imageAlt: `${options.serviceName} planning and measurable growth`,
        variant: 'why-analytics',
        items: [],
      },
    ],
    faqs: options.faqs ?? standardCampaignFaqs,
    closing: digitalClosing(
      `MyCloudPulse team planning ${options.primaryKeyword} with ${options.supportingKeywords}`,
      assets.closing,
    ),
  };
}
