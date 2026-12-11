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

const heroLead =
  'Turn customer questions, industry expertise, and brand insights into useful content that builds trust throughout the buying journey.';

const serviceTitles = [
  'Editorial Strategy',
  'Audience Research',
  'Topic Clusters',
  'Blog And Article Production',
  'Case Study Development',
  'White Papers And Guides',
  'Content Distribution',
  'Content Refresh Programs',
];

export const contentMarketingPage: DigitalGrowthContent = {
  path: '/digital/content-marketing',
  seoTitle: 'Content Marketing Services | MyCloudPulse',
  seoDescription:
    'Turn customer questions, industry expertise, and brand insights into useful content that builds trust throughout the buying journey.',
  showClientLogos: true,
  showRelated: false,
  showSupplemental: false,
  showTestimonials: true,
  compactSpacing: true,
  testimonialHeading: 'Client testimonials',
  faqIntro: { eyebrow: 'FAQs', title: 'Frequently Asked Questions', description: '', showCta: false },
  hero: {
    title: 'Content Marketing Services',
    description: heroLead,
    descriptionParagraphs: heroDescriptionParagraphs('Content Marketing Services', heroLead),
    cta: 'Discuss your project with MyCloudPulse',
    backgroundImage: '/images/digital/content-marketing/hero.webp',
    backgroundPosition: 'center',
  },
  intro: {
    eyebrow: 'Why It Matters',
    title: 'Why Content Marketing Services Matters',
    paragraphs: whyItMattersParagraphs(
      'Content Marketing Services',
      'Customers discover businesses through questions, comparisons, and moments of need. Content marketing connects those moments to useful answers and a practical next step.',
    ),
    image: '/images/digital/content-marketing/intro.webp',
    imageAlt: 'Editorial strategy and content marketing planning',
  },
  groups: [
    {
      eyebrow: 'Services',
      title: 'Our Content Marketing Services',
      variant: 'cards',
      columns: 2,
      items: serviceTitles.map((title) => ({
        title,
        paragraphs: shortCapabilityParagraphs(title),
      })),
    },
    {
      eyebrow: 'Process',
      title: 'Our Content Marketing Services Process',
      variant: 'process',
      tone: 'soft',
      items: shortProcessItems,
    },
    {
      eyebrow: 'Outcomes',
      title: 'What Content Marketing Services Can Help You Achieve',
      variant: 'cards',
      columns: 3,
      items: shortOutcomes,
    },
    {
      eyebrow: 'Business Needs',
      title: 'Content Marketing Services for Different Business Needs',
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
      paragraphs: whyChooseParagraphs('content marketing services'),
      image: '/images/digital/content-marketing/intro.webp',
      imageAlt: 'Content marketing planning and business-led collaboration',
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
    'MyCloudPulse team planning content marketing services',
    digitalCategoryClosingImage,
  ),
};
