import { digitalMenuFeaturedImage } from './assets';

export type DigitalNavItem = {
  label: string;
  href: string;
  icon: string;
};

export type DigitalPracticeNavItem = DigitalNavItem & {
  text: string;
};

export const digitalPracticeNav: readonly DigitalPracticeNavItem[] = [
  {
    label: 'Search Engine Optimization',
    href: '/digital/search-engine-optimization',
    text: 'Technical, on-page, and content work for organic visibility.',
    icon: 'chart',
  },
  {
    label: 'Off Page SEO',
    href: '/digital/off-page-seo',
    text: 'Relevant links, mentions, citations, and outreach.',
    icon: 'link',
  },
  {
    label: 'PPC Management',
    href: '/digital/ppc-management',
    text: 'Google, Meta, YouTube, and conversion-focused campaigns.',
    icon: 'zap',
  },
  {
    label: 'Social Media Marketing',
    href: '/digital/social-media-marketing',
    text: 'Content, community, and paid social across the right platforms.',
    icon: 'users',
  },
  {
    label: 'Brand Management',
    href: '/digital/brand-management',
    text: 'Identity, messaging, and a consistent presence across channels.',
    icon: 'pen',
  },
];

export const digitalNav: readonly DigitalNavItem[] = [
  { label: 'SEO', href: '/digital/search-engine-optimization', icon: 'chart' },
  { label: 'Technical SEO', href: '/digital/technical-seo', icon: 'terminal' },
  { label: 'On-Page SEO', href: '/digital/on-page-seo', icon: 'clipboard' },
  { label: 'Off-Page SEO', href: '/digital/off-page-seo-and-link-building', icon: 'link' },
  { label: 'Local SEO', href: '/digital/local-seo-and-google-business-profile-optimization', icon: 'building' },
  { label: 'Enterprise SEO', href: '/digital/enterprise-seo', icon: 'briefcase' },
  { label: 'E-commerce SEO', href: '/digital/e-commerce-seo', icon: 'cart' },
  { label: 'AI SEO & GEO', href: '/digital/ai-seo-and-generative-engine-optimization', icon: 'sparkles' },
  { label: 'App Store SEO', href: '/digital/app-store-optimization', icon: 'smartphone' },
  { label: 'YouTube SEO', href: '/digital/youtube-seo', icon: 'play' },
  { label: 'SEO Audit', href: '/digital/seo-audit-and-consulting', icon: 'clipboard' },
  { label: 'SEO Content', href: '/digital/content-writing-and-optimization', icon: 'pen' },
  { label: 'Google Ads & PPC', href: '/digital/ppc-management', icon: 'zap' },
  { label: 'Meta Ads', href: '/digital/meta-ads', icon: 'users' },
  { label: 'Performance Ads', href: '/digital/performance-marketing', icon: 'chart' },
  { label: 'Social Media', href: '/digital/social-media-marketing', icon: 'messages' },
  { label: 'LinkedIn Marketing', href: '/digital/linkedin-marketing-and-advertising', icon: 'briefcase' },
  { label: 'YouTube Ads', href: '/digital/youtube-advertising-and-video-marketing', icon: 'video' },
  { label: 'Content Marketing', href: '/digital/content-marketing', icon: 'pen' },
  { label: 'Email Marketing', href: '/digital/email-marketing', icon: 'messages' },
  { label: 'WhatsApp Marketing', href: '/digital/whatsapp-marketing', icon: 'messages' },
  { label: 'Influencer Marketing', href: '/digital/influencer-marketing', icon: 'users' },
  { label: 'B2B Leads', href: '/digital/b2b-lead-generation', icon: 'users' },
  { label: 'Conversion (CRO)', href: '/digital/conversion-rate-optimization', icon: 'rocket' },
];

export const digitalMenuFeatured = {
  eyebrow: 'Digital growth',
  title: 'Build your digital presence',
  description: 'Search, paid media, social, content, and brand in one plan.',
  href: '/digital',
  linkLabel: 'Explore digital marketing',
  image: digitalMenuFeaturedImage,
  imageAlt: 'Digital marketing planning across search, social, and paid media',
};
