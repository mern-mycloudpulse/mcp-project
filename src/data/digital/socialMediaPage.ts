import { createCampaignDigitalPage } from './createCampaignDigitalPage';

export const socialMediaPage = createCampaignDigitalPage({
  path: '/digital/social-media-marketing',
  seoTitle: 'Social Media Marketing (SMM) Services | MyCloudPulse',
  seoDescription:
    'Explore social media marketing (smm) services from MyCloudPulse. Strategy, implementation, measurement and continuous optimization for measurable business growth.',
  serviceName: 'Social Media Marketing (SMM) Services',
  serviceNameLower: 'social media marketing (smm) services',
  primaryKeyword: 'social media management',
  supportingKeywords: 'social media management, content calendar, community management',
  imageAlt: 'Social media channel, audience, content and community management planning',
  heroImage: '/images/digital/social-media-marketing/hero.webp',
  introImage: '/images/digital/social-media-marketing/intro.webp',
  capabilities: [
    { title: 'Channel and audience assessment', text: 'Identify where target customers discover information, ask questions, and evaluate providers. Select channels for audience fit rather than opening every account at once.' },
    { title: 'Brand voice and messaging pillars', text: 'Define tone, terminology, visual principles, and recurring themes that reflect the business. Establish guidelines for claims, sensitive topics, employee participation, and customer privacy.' },
    { title: 'Editorial calendar development', text: 'Translate business priorities into weekly themes, content formats, approvals, and publication dates. Balance educational, product, community, and conversion-oriented posts.' },
    { title: 'Organic content production', text: 'Create practical carousels, short videos, stories, infographics, and written posts that solve audience questions. Repurpose a strong idea across formats without posting identical copy everywhere.' },
    { title: 'Community management', text: 'Define response times, escalation paths, moderation rules, and handoff processes for product complaints and sales inquiries. Track recurring questions as a source of content and service improvements.' },
    { title: 'Short-form video workflows', text: 'Build a repeatable process for scripts, hooks, captions, editing, accessibility, and publishing. Judge videos by meaningful attention and actions, not view counts alone.' },
    { title: 'Employee advocacy and thought leadership', text: 'Help subject-matter experts share useful insights while maintaining approvals and confidentiality. Support leadership profiles with a consistent editorial perspective rather than generic promotional posts.' },
    { title: 'Social listening and competitor context', text: 'Observe customer language, market conversations, common objections, and emerging formats. Use observations to inform creative direction without copying competitors.' },
    { title: 'Organic-to-paid coordination', text: 'Identify content that resonates organically and consider paid amplification when there is a clear commercial objective. Keep organic community goals distinct from acquisition economics.' },
    { title: 'Measurement and iteration', text: 'Monitor reach, meaningful engagement, profile actions, referral traffic, inquiries, and assisted conversions. Review performance by content pillar and audience segment.' },
  ],
  channelOptions: ['Strategy and audit', 'Content calendars', 'Creative production', 'Community moderation', 'Short-form video', 'Monthly analytics'],
  businessNeeds: ['SaaS and technology', 'Education', 'Healthcare', 'Hospitality', 'Retail', 'Professional services'],
});
