import { createCampaignDigitalPage } from './createCampaignDigitalPage';

export const metaAdsPage = createCampaignDigitalPage({
  path: '/digital/meta-ads',
  seoTitle: 'Meta Ads Management (Facebook & Instagram) | MyCloudPulse',
  seoDescription: 'Explore meta ads management (facebook & instagram) from MyCloudPulse. Strategy, implementation, measurement and continuous optimization for measurable business growth.',
  serviceName: 'Meta Ads Management (Facebook & Instagram)',
  serviceNameLower: 'meta ads management (facebook & instagram)',
  primaryKeyword: 'Facebook advertising',
  supportingKeywords: 'Facebook advertising, Instagram ads, Meta campaign management',
  imageAlt: 'Facebook and Instagram audience strategy, creative testing and campaign measurement',
  capabilities: [
    { title: 'Business Manager and account foundations', text: 'Review access roles, ad account ownership, business verification, pixel permissions, payment methods, and domain settings. A secure ownership model reduces disruptions and prevents critical assets being controlled by individuals.' },
    { title: 'Audience research and segmentation', text: 'Define customer problems, purchase triggers, and creative angles before choosing targeting controls. Combine broad prospecting with sensible exclusions and first-party audience signals where permissions allow.' },
    { title: 'Campaign objectives and funnel design', text: 'Match awareness, engagement, leads, and sales objectives to actual business outcomes. Do not treat a cheap click as equivalent to a qualified inquiry or a completed purchase.' },
    { title: 'Creative strategy for feeds and Reels', text: 'Plan short-form video, static images, carousels, and story placements around distinct hooks and demonstrations. Use native-feeling content while keeping claims truthful and brand identity consistent.' },
    { title: 'Lead forms and website journeys', text: 'Compare instant lead forms with website forms on both completion rate and downstream quality. Use qualification questions sparingly and create prompt follow-up workflows.' },
    { title: 'Pixel and Conversions API measurement', text: 'Configure events, event matching, consent handling, deduplication, and quality assurance. Explain the difference between attributed conversions and independently verified business results.' },
    { title: 'Retargeting and lifecycle messaging', text: 'Sequence educational proof, testimonials where authorized, objections, and offers based on engagement stage. Apply frequency awareness so repeated exposure does not become fatigue.' },
    { title: 'Budget pacing and learning', text: 'Start with clear testing budgets and allow enough data to evaluate creative concepts. Scale gradually while monitoring marginal acquisition cost and audience saturation.' },
    { title: 'Creative testing system', text: 'Test different value propositions, formats, calls to action, and customer segments in controlled cycles. Preserve winning insights in a creative library instead of relying on intuition.' },
    { title: 'Policy and brand safety review', text: 'Check advertising claims, personal-attribute language, regulated-category rules, landing-page consistency, and privacy practices before publishing.' },
  ],
  channelOptions: ['Facebook feed ads', 'Instagram Reels ads', 'Story placements', 'Lead generation campaigns', 'Catalog ads', 'Retargeting'],
  businessNeeds: ['Consumer apps', 'Retail and D2C', 'Real estate', 'Education', 'Local businesses', 'B2B services'],
});
