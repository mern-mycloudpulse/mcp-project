import { createEvidenceLedMarketingPage } from './createEvidenceLedMarketingPage';

export const b2bLeadGenerationPage = createEvidenceLedMarketingPage({
  path: '/digital/b2b-lead-generation',
  serviceName: 'B2B Lead Generation Services',
  serviceLabel: 'b2b lead generation services',
  seoTitle: 'B2B Lead Generation Services | MyCloudPulse Technology',
  seoDescription: 'Explore b2b lead generation services from MyCloudPulse. Build a predictable pipeline of relevant business conversations with transparent planning, practical execution and actionable reporting.',
  discipline: 'account-focused demand generation',
  outcome: 'a predictable pipeline of relevant business conversations',
  workstreams: [
    { title: 'Ideal customer profile and buyer-persona development' },
    { title: 'Target-account research and segmentation' },
    { title: 'Intent and trigger-based prospect prioritization' },
    { title: 'Landing pages and lead magnets' },
    { title: 'Linkedin outreach and social selling', label: 'LinkedIn outreach and social selling' },
    { title: 'Permission-based email nurture' },
    { title: 'Crm routing and lead qualification', label: 'CRM routing and lead qualification', includeOptimization: true },
    { title: 'Sales-development alignment and reporting', includeOptimization: true },
  ],
  channelExamples: 'LinkedIn, search advertising, webinars, industry content',
  measurementFocus: 'marketing-qualified leads, sales-accepted leads, meeting-to-opportunity rate, pipeline value and cost per opportunity',
  reportMetricExamples: 'marketing-qualified leads, sales-accepted leads, meeting-to-opportunity rate',
  imageAlt: 'Account-focused B2B demand generation planning',
});
