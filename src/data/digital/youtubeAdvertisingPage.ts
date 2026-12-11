import { digitalCategoryClosingImage } from './assets';
import {
  digitalClosing,
  heroDescriptionParagraphs,
  shortBusinessNeeds,
  shortCapabilityParagraphs,
  shortDeliverables,
  shortOutcomes,
  shortProcessItems,
  whyChooseParagraphs,
  whyItMattersParagraphs,
} from './sharedUiCopy';
import type { DigitalGrowthContent } from './types';

const heroLead = 'YouTube advertising and video marketing services for measurable business growth.';

const serviceTitles = [
  'Skippable In-Stream Ads',
  'Non-Skippable In-Stream Ads',
  'In-Feed Video Ads',
  'Shorts Advertising',
  'Bumper Ads',
  'Video Action Campaigns',
  'Demand Gen Video Placements',
  'Connected Tv Video Placements',
];

export const youtubeAdvertisingPage: DigitalGrowthContent = {
  path: '/digital/youtube-advertising-and-video-marketing',
  seoTitle: 'YouTube Advertising & Video Marketing Services | MyCloudPulse',
  seoDescription: 'YouTube advertising and video marketing services for measurable business growth.',
  showClientLogos: true,
  showRelated: false,
  showSupplemental: false,
  showTestimonials: true,
  compactSpacing: true,
  testimonialHeading: 'Client testimonials',
  faqIntro: { eyebrow: 'FAQs', title: 'Frequently Asked Questions', description: '', showCta: false },
  hero: {
    title: 'YouTube Advertising & Video Marketing Services',
    description: heroLead,
    descriptionParagraphs: heroDescriptionParagraphs(
      'YouTube Advertising & Video Marketing Services',
      'Put your brand in front of viewers who are actively discovering ideas, evaluating products, and learning how to solve problems.',
    ),
    cta: 'Discuss your project with MyCloudPulse',
    backgroundImage: '/images/digital/youtube-advertising-and-video-marketing/hero.webp',
    backgroundPosition: 'center',
  },
  intro: {
    eyebrow: 'Why It Matters',
    title: 'Why YouTube Advertising & Video Marketing Services Matters',
    paragraphs: whyItMattersParagraphs(
      'YouTube Advertising & Video Marketing Services',
      'Customers discover businesses through questions, comparisons, and moments of need. YouTube advertising connects those moments to clear answers and a practical next step.',
    ),
    image: '/images/digital/youtube-advertising-and-video-marketing/intro.webp',
    imageAlt: 'YouTube advertising and video campaign planning',
  },
  groups: [
    {
      eyebrow: 'Services',
      title: 'Our YouTube Advertising & Video Marketing Services',
      variant: 'cards',
      columns: 2,
      items: serviceTitles.map((title) => ({
        title,
        paragraphs: shortCapabilityParagraphs(title),
      })),
    },
    {
      eyebrow: 'Process',
      title: 'Our YouTube Advertising & Video Marketing Services Process',
      variant: 'process',
      tone: 'soft',
      items: shortProcessItems,
    },
    {
      eyebrow: 'Outcomes',
      title: 'What YouTube Advertising & Video Marketing Services Can Help You Achieve',
      variant: 'cards',
      columns: 3,
      items: shortOutcomes,
    },
    {
      eyebrow: 'Business Needs',
      title: 'YouTube Advertising & Video Marketing Services for Different Business Needs',
      variant: 'cards',
      columns: 2,
      tone: 'soft',
      items: shortBusinessNeeds,
    },
    {
      eyebrow: 'Deliverables',
      title: 'What Your Engagement Can Include',
      paragraphs: [
        'Depending on access and scope, analysis may use Search Console, analytics, crawl data, page-speed checks, and shared dashboards. Tools inform judgment; they do not replace it.',
        'We document assumptions, before-and-after examples where useful, and whether each change is technical, editorial, analytical, or strategic so the plan stays maintainable.',
      ],
      variant: 'cards',
      columns: 2,
      tone: 'soft',
      items: shortDeliverables,
    },
    {
      eyebrow: 'Why MyCloudPulse',
      title: 'Why Choose MyCloudPulse',
      paragraphs: whyChooseParagraphs('YouTube advertising and video marketing services'),
      image: '/images/digital/youtube-advertising-and-video-marketing/intro.webp',
      imageAlt: 'YouTube advertising and video marketing collaboration',
      variant: 'why-analytics',
      items: [],
    },
  ],
  faqs: [
    {
      q: 'How quickly can results appear?',
      a: 'Early delivery and engagement signals may appear soon after launch, but meaningful business trends require sufficient data and a realistic evaluation window. Timing depends on audience size, budget, sales cycle, and operational readiness.',
    },
    {
      q: 'Do we need to provide creative assets?',
      a: 'Existing brand guidelines, product information, approved claims, and customer insights are helpful. We can scope creative support separately where needed, with approval checkpoints before publication.',
    },
    {
      q: 'Is advertising or software spend included?',
      a: 'Media budgets, platform usage fees, messaging charges, and paid tools are normally separate from professional service fees unless explicitly included in the proposal.',
    },
    {
      q: 'Can you work with our existing CRM and website?',
      a: 'Often yes, subject to technical access, compatibility, data quality, and security review. We define integrations and responsibilities before implementation.',
    },
    {
      q: 'How will performance be reported?',
      a: 'We agree on KPIs, reporting frequency, source systems, and the decisions each report should support. Reports should explain both what happened and what the team recommends next.',
    },
    {
      q: 'Can we start with a pilot?',
      a: 'A scoped pilot is often sensible. It should have a focused audience, clear offer, enough budget or traffic to learn, and explicit criteria for continuing or changing direction.',
    },
    {
      q: 'What happens if performance is weak?',
      a: 'We investigate tracking, audience, offer, creative, destination experience, and follow-up rather than making unsupported assumptions. Findings become prioritized tests and corrective actions.',
    },
    {
      q: 'How do you handle privacy and platform rules?',
      a: 'We plan for relevant consent, opt-out, data protection, advertising policies, and business account controls. Final legal compliance decisions remain with the client and qualified advisers where necessary.',
    },
  ],
  closing: digitalClosing(
    'MyCloudPulse team planning YouTube advertising and video marketing',
    digitalCategoryClosingImage,
  ),
};
