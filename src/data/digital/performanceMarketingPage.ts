import { createEvidenceLedMarketingPage } from './createEvidenceLedMarketingPage';

export const performanceMarketingPage = createEvidenceLedMarketingPage({
  path: '/digital/performance-marketing',
  serviceName: 'Performance Marketing Services',
  serviceLabel: 'performance marketing services',
  seoTitle: 'Performance Marketing Services | MyCloudPulse Technology',
  seoDescription: 'Explore performance marketing services from MyCloudPulse. Build measurable acquisition and profitable growth with transparent planning, practical execution and actionable reporting.',
  discipline: 'full-funnel paid media',
  outcome: 'measurable acquisition and profitable growth',
  workstreams: [
    { title: 'Channel strategy and budget allocation' },
    { title: 'Audience segmentation and creative testing' },
    { title: 'Conversion tracking and analytics governance' },
    { title: 'Search, social and video campaign orchestration' },
    { title: 'Landing-page experiment design' },
    { title: 'Remarketing and lifecycle activation' },
    { title: 'Incrementality and attribution analysis', includeOptimization: true },
    { title: 'Spend pacing and profitability optimization', includeOptimization: true },
  ],
  channelExamples: 'Google Ads, Meta Ads, LinkedIn Ads, YouTube Ads',
  measurementFocus: 'customer acquisition cost, return on ad spend, contribution margin, lead-to-sale conversion and incremental revenue',
  reportMetricExamples: 'customer acquisition cost, return on ad spend, contribution margin',
  imageAlt: 'Full-funnel performance marketing and paid media planning',
});
