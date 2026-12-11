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
  'Build qualified reach, credible advocacy and measurable customer action with transparent planning, practical execution and actionable reporting.';

const serviceTitles = [
  'Creator Discovery and Audience Verification',
  'Campaign Briefing and Creative Collaboration',
  'Contracting, Disclosures and Usage Rights',
  'Affiliate Links, Coupon Codes and Attribution',
  'Micro-Influencer and Niche-Community Activations',
  'Creator-Led Product Demonstrations',
  'Whitelisting and Paid Amplification',
  'Brand Safety and Performance Reporting',
];

export const influencerMarketingPage: DigitalGrowthContent = {
  path: '/digital/influencer-marketing',
  seoTitle: 'Influencer Marketing Services | MyCloudPulse Technology',
  seoDescription:
    'Explore influencer marketing services from MyCloudPulse. Build qualified reach, credible advocacy and measurable customer action with transparent planning, practical execution and actionable reporting.',
  showClientLogos: true,
  showRelated: false,
  showSupplemental: false,
  showTestimonials: true,
  compactSpacing: true,
  testimonialHeading: 'Client testimonials',
  faqIntro: { eyebrow: 'FAQs', title: 'Frequently Asked Questions', description: '', showCta: false },
  hero: {
    title: 'Influencer Marketing Services',
    description: heroLead,
    descriptionParagraphs: heroDescriptionParagraphs('Influencer Marketing Services', heroLead),
    cta: 'Discuss your project with MyCloudPulse',
    backgroundImage: '/images/digital/influencer-marketing/hero.webp',
    backgroundPosition: 'center',
  },
  intro: {
    eyebrow: 'Why It Matters',
    title: 'Why Influencer Marketing Services Matters',
    paragraphs: whyItMattersParagraphs(
      'Influencer Marketing Services',
      'Customers discover businesses through questions, comparisons, and moments of need. Influencer marketing connects those moments to clear answers and a practical next step.',
    ),
    image: '/images/digital/influencer-marketing/intro.webp',
    imageAlt: 'Creator partnerships and influencer campaign planning',
  },
  groups: [
    {
      eyebrow: 'Services',
      title: 'Our Influencer Marketing Services',
      variant: 'cards',
      columns: 2,
      items: serviceTitles.map((title) => ({
        title,
        paragraphs: shortCapabilityParagraphs(title),
      })),
    },
    {
      eyebrow: 'Process',
      title: 'Our Influencer Marketing Services Process',
      variant: 'process',
      tone: 'soft',
      items: shortProcessItems,
    },
    {
      eyebrow: 'Outcomes',
      title: 'What Influencer Marketing Services Can Help You Achieve',
      variant: 'cards',
      columns: 3,
      items: shortOutcomes,
    },
    {
      eyebrow: 'Business Needs',
      title: 'Influencer Marketing Services for Different Business Needs',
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
      paragraphs: whyChooseParagraphs('influencer marketing services'),
      image: '/images/digital/influencer-marketing/intro.webp',
      imageAlt: 'Influencer marketing planning and business-led collaboration',
      variant: 'why-analytics',
      items: [],
    },
  ],
  faqs: [
    {
      q: 'How soon can results be expected?',
      a: 'Timing depends on channel, sales cycle, baseline quality and execution readiness. Some creator partnerships signals appear quickly, while reliable business outcomes may require several cycles of testing and sales follow-up.',
    },
    {
      q: 'Do you work with our existing team?',
      a: 'Yes. We can operate alongside internal marketing, sales, design and development teams, with clear responsibilities and approval checkpoints.',
    },
    {
      q: 'Can you use our current accounts and tools?',
      a: 'Usually, subject to access and technical review. We prefer retaining client ownership and documenting integrations before making changes.',
    },
    {
      q: 'What budget should we allocate?',
      a: 'Budget is planned after reviewing goals, geography, audience size, creative needs and expected learning volume. Media costs and third-party subscriptions are scoped separately where applicable.',
    },
    {
      q: 'How do you report performance?',
      a: 'We agree on definitions and report metrics such as engagement quality, qualified referral traffic, tracked leads, with context on attribution, lead quality and next steps.',
    },
    {
      q: 'Will you guarantee results?',
      a: 'No ethical provider can guarantee a specific outcome independent of market conditions. We commit to a transparent process, measurement and evidence-led improvement.',
    },
    {
      q: 'Can you support international campaigns?',
      a: 'Campaigns can be planned for multiple markets subject to language, localization, platform availability and relevant privacy and advertising requirements.',
    },
    {
      q: 'What happens after the first quarter?',
      a: 'We review the evidence, identify scalable opportunities and propose a revised roadmap, including any changes to channels, creative production or technology.',
    },
  ],
  closing: digitalClosing(
    'MyCloudPulse team planning influencer marketing services',
    digitalCategoryClosingImage,
  ),
};
