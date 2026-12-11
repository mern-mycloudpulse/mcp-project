import { digitalCategoryClosingImage } from './assets';
import { digitalClosing, heroDescriptionParagraphs, whyChooseParagraphs } from './sharedUiCopy';
import type { DigitalGrowthContent } from './types';

const heroLead =
  'Create a clear identity, keep communication consistent, and strengthen how the market understands you. Strategy, identity, promotion, advocacy, and ongoing monitoring work as one system.';

export const brandManagementPage: DigitalGrowthContent = {
  path: '/digital/brand-management',
  seoTitle: 'Brand Management Services',
  seoDescription:
    'Brand management services from MyCloudPulse help businesses create a clear identity, keep communication consistent, and build a recognizable presence across customer touchpoints.',
  hero: {
    eyebrow: 'Brand Management',
    title: 'Build a Recognizable Brand',
    description: heroLead,
    descriptionParagraphs: heroDescriptionParagraphs('Brand Management Services', heroLead),
    cta: 'Get started with brand management',
    backgroundImage: '/images/digital/brand-management/hero.webp',
    backgroundPosition: 'center',
  },
  intro: {
    eyebrow: 'Why brand management matters',
    title: 'A brand is the impression left at every touchpoint',
    paragraphs: [
      'A brand is more than a logo, a color palette, or a tagline. It is the impression customers form through the website, social media, advertising, products, sales conversations, customer service, and everything else they encounter.',
      'Consistent management helps recognition, clearer communication, sharper positioning, trust, a recognizable visual identity, aligned channels, stronger launches, and recall that holds as the business grows.',
    ],
    image: '/images/digital/brand-management/intro.webp',
    imageAlt: 'Brand and product teams working from a shared visual direction',
  },
  groups: [
    {
      eyebrow: 'Services',
      title: 'Our brand management services',
      variant: 'cards',
      columns: 2,
      items: [
        {
          title: 'Brand identity creation',
          text: 'Develop or strengthen the visual and verbal elements that represent the business, built around the audience, positioning, and direction.',
          points: ['Logo and brand elements', 'Color systems', 'Typography', 'Taglines', 'Imagery and graphic styles', 'Presentation templates', 'Marketing collateral', 'Packaging concepts', 'Brand guidelines'],
        },
        {
          title: 'Communication strategy',
          text: 'Define how the brand speaks to different audiences while keeping one underlying identity.',
          points: ['Key messages', 'Audience groups', 'Tone', 'Value proposition', 'Brand promise', 'Channel priorities', 'Content direction', 'Communication guidelines'],
        },
        {
          title: 'Brand communication design',
          text: 'Keep visual and verbal presentation consistent so each piece still feels like the same brand, adapted to the channel.',
          points: ['Websites', 'Social media', 'Advertisements', 'Emails', 'Landing pages', 'Brochures', 'Presentations', 'Videos', 'Product materials'],
        },
        {
          title: 'Brand promotion',
          text: 'Support visibility through promotional activity aligned with positioning and the audience.',
          points: ['Digital campaigns', 'Social media', 'Advertising', 'Content', 'Public relations', 'Events', 'Partnerships', 'Influencer collaborations', 'Email'],
        },
        {
          title: 'Brand advocacy',
          text: 'Create ways for customers, employees, partners, creators, and communities to support the brand.',
          points: ['Customer stories', 'Testimonials', 'Referral programs', 'Reviews', 'Ambassador programs', 'Employee advocacy', 'Influencer relationships', 'Community activity'],
        },
        {
          title: 'Celebrity and influencer management',
          text: 'Where it fits the strategy, support collaborations by weighing audience relevance, brand fit, objectives, content needs, coordination, and execution. Partnerships should serve the brand, not sit beside it.',
        },
      ],
    },
    {
      eyebrow: 'Process',
      title: 'Our brand management process',
      variant: 'process',
      tone: 'soft',
      items: [
        { title: 'Discovery and brand audit', text: 'Review identity, website, social, advertising, sales materials, customer touchpoints, competitors, and available feedback.' },
        { title: 'Strategy planning', text: 'Define positioning, audience, value proposition, differentiators, communication priorities, tone, and channels.' },
        { title: 'Message and identity alignment', text: 'Bring messaging, design, tone, typography, color, imagery, and the rest of the identity into one system.' },
        { title: 'Brand rollout', text: 'Apply the approved direction across websites, social profiles, ads, emails, presentations, sales materials, packaging, and other customer-facing assets.' },
        { title: 'Monitoring and refinement', text: 'Use feedback, engagement, campaign response, site behavior, visibility, reviews, and competitive change to see what to improve.' },
      ],
    },
    {
      eyebrow: 'Outcomes',
      title: 'What brand management can help you achieve',
      variant: 'cards',
      columns: 3,
      items: [
        { title: 'Consistent communication', text: 'A connected experience across the website, social, advertising, sales materials, and other touchpoints.' },
        { title: 'Clearer positioning', text: 'Say what the business offers, who it serves, and what sets it apart.' },
        { title: 'Better recognition', text: 'Consistent visuals, messaging, and presentation make the brand easier to recognize.' },
        { title: 'Stronger recall', text: 'Repeated exposure to visuals, language, and positioning builds associations people remember.' },
        { title: 'Stronger trust signals', text: 'Professional, consistent communication supports confidence and reduces mixed messages.' },
        { title: 'Better marketing alignment', text: 'Marketing, sales, content, design, support, and partners work from one direction.' },
        { title: 'Support for growth', text: 'Adapt communication as products launch, markets open, channels expand, or the customer base grows.' },
      ],
    },
    {
      eyebrow: 'Business needs',
      title: 'Brand management for different stages',
      variant: 'cards',
      columns: 2,
      tone: 'soft',
      items: [
        { title: 'Startups', text: 'Establish identity, positioning, messaging, and communication standards.' },
        { title: 'Growing businesses', text: 'Improve consistency as teams, channels, and touchpoints multiply.' },
        { title: 'Established brands', text: 'Audit current communication and find what should be refined.' },
        { title: 'Product businesses', text: 'Align product presentation, promotion, packaging, and digital communication.' },
        { title: 'B2B businesses', text: 'Strengthen professional positioning, sales materials, and market presence.' },
        { title: 'Multi-product businesses', text: 'Create more consistency across products and related communication.' },
        { title: 'New markets', text: 'Adapt communication and positioning while keeping the core identity intact.' },
      ],
    },
    {
      eyebrow: 'Deliverables',
      title: 'What an engagement can include',
      lead: 'The exact set is scoped to the objectives. These are the pieces brand management commonly covers.',
      variant: 'chips',
      items: [
        { title: 'Brand audit' },
        { title: 'Brand positioning' },
        { title: 'Audience definition' },
        { title: 'Value proposition' },
        { title: 'Brand messaging' },
        { title: 'Tone of voice' },
        { title: 'Visual identity' },
        { title: 'Brand guidelines' },
        { title: 'Communication standards' },
        { title: 'Marketing collateral' },
        { title: 'Campaign direction' },
        { title: 'Promotional strategy' },
        { title: 'Advocacy programs' },
        { title: 'Influencer collaboration support' },
        { title: 'Brand monitoring' },
        { title: 'Performance insights' },
      ],
    },
    {
      eyebrow: 'Why MyCloudPulse',
      title: 'Why Choose MyCloudPulse',
      paragraphs: whyChooseParagraphs('brand management services'),
      image: '/images/digital/brand-management/intro.webp',
      imageAlt: 'Brand and product teams working from a shared visual direction',
      variant: 'why-analytics',
      items: [],
    },
  ],
  faqs: [
    { q: 'What is brand management?', a: 'Brand management is the ongoing work of developing, implementing, maintaining, and improving a brand’s identity, positioning, communication, promotion, and market presence.' },
    { q: 'How is brand management different from branding?', a: 'Branding establishes the foundation: identity, positioning, design, and messaging. Brand management maintains, implements, monitors, and evolves that brand over time.' },
    { q: 'Why does it matter for growing businesses?', a: 'As more teams and channels talk to customers, brand management keeps the experience consistent, the positioning clear, and the channels connected.' },
    { q: 'What does a brand audit include?', a: 'A brand audit can review identity, messaging, positioning, website, social media, advertising, marketing materials, customer feedback, competitors, and other relevant touchpoints.' },
    { q: 'Can brand management improve online reputation?', a: 'It can support reputation by making communication more consistent, watching feedback and reviews, and creating a more reliable, recognizable experience.' },
    { q: 'Do you provide brand identity creation?', a: 'Yes. Identity work can include logos, colors, typography, taglines, imagery, visual language, messaging, and brand guidelines.' },
    { q: 'Can brand management support a product launch?', a: 'Yes. It can define positioning, messaging, communication direction, promotional materials, campaign requirements, and customer-facing assets for a launch.' },
    { q: 'How do you measure brand management performance?', a: 'Measurement follows the objective. Indicators may include visibility, branded searches, direct traffic, engagement, campaign response, reviews, leads, conversions, and customer feedback.' },
    { q: 'When should a business consider professional brand management?', a: 'It is useful when a business is growing, entering a market, launching products, repositioning, managing many channels, or seeing inconsistent communication.' },
  ],
  closing: digitalClosing(
    'Team shaping brand messaging together around a laptop',
    digitalCategoryClosingImage,
  ),
};
