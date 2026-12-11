import { createCampaignDigitalPage } from './createCampaignDigitalPage';

export const linkedInMarketingPage = createCampaignDigitalPage({
  path: '/digital/linkedin-marketing-and-advertising',
  seoTitle: 'LinkedIn Marketing & Advertising Services | MyCloudPulse',
  seoDescription:
    'Explore linkedin marketing & advertising services from MyCloudPulse. Strategy, implementation, measurement and continuous optimization for measurable business growth.',
  serviceName: 'LinkedIn Marketing & Advertising Services',
  serviceNameLower: 'linkedin marketing & advertising services',
  primaryKeyword: 'LinkedIn advertising',
  supportingKeywords: 'LinkedIn advertising, B2B LinkedIn marketing, LinkedIn lead generation',
  imageAlt: 'LinkedIn B2B audience, content and advertising strategy',
  capabilities: [
    { title: 'Ideal customer profile definition', text: 'Describe target industries, company sizes, job functions, buying roles, and commercial triggers. Translate the ideal customer profile into testable account and persona hypotheses.' },
    { title: 'Company page positioning', text: 'Improve page description, service focus, proof points, visual identity, and conversion paths. Give visitors a coherent answer to what the company does and whom it helps.' },
    { title: 'Executive thought leadership', text: 'Build a credible publishing rhythm for founders and specialists using lessons, frameworks, case observations, and informed opinions. Avoid exaggerated personal success stories and unsupported statistics.' },
    { title: 'B2B content and demand creation', text: 'Publish material that helps buyers recognize a problem, evaluate approaches, and justify a decision. Use original insights, useful documents, event summaries, and practical checklists.' },
    { title: 'Sponsored content campaigns', text: 'Design single-image, video, document, and other supported ad formats around a specific audience and offer. Choose objectives based on funnel stage and expected buyer action.' },
    { title: 'Lead generation forms', text: 'Offer relevant guides, consultations, webinars, or assessments in exchange for a clear, consent-based inquiry. Balance friction with lead quality and send submissions into an accountable follow-up process.' },
    { title: 'Account-based marketing coordination', text: 'Coordinate target-account lists, content themes, sales outreach, and paid exposure. Respect data permissions and avoid presenting account reach as proof of a buying decision.' },
    { title: 'Conversation and event promotion', text: 'Promote webinars, expert sessions, and product demonstrations with clear audience relevance. Build post-event nurture paths so registrations lead to useful conversations.' },
    { title: 'CRM and revenue attribution', text: 'Track lead source, company fit, sales acceptance, meeting outcomes, opportunity creation, and pipeline contribution. Reconcile campaign reports with CRM records before claiming ROI.' },
    { title: 'Optimization and governance', text: 'Monitor frequency, engagement quality, form completion, cost per qualified lead, and audience overlap. Maintain review processes for professional claims and company representation.' },
  ],
  channelOptions: ['Company page optimization', 'Founder branding', 'Sponsored content', 'Lead Gen Forms', 'ABM campaigns', 'Webinar promotion'],
  businessNeeds: ['IT services', 'B2B SaaS', 'Consulting', 'Manufacturing', 'Enterprise solutions', 'Recruitment'],
});
