import { createEvidenceLedMarketingPage } from './createEvidenceLedMarketingPage';

export const conversionRateOptimizationPage = createEvidenceLedMarketingPage({
  path: '/digital/conversion-rate-optimization',
  serviceName: 'Conversion Rate Optimization (CRO) Services',
  serviceLabel: 'conversion rate optimization (cro) services',
  seoTitle: 'Conversion Rate Optimization (CRO) Services | MyCloudPulse Technology',
  seoDescription: 'Explore conversion rate optimization (cro) services from MyCloudPulse. Build more qualified enquiries, sign-ups and purchases from existing traffic with transparent planning, practical execution and actionable reporting.',
  discipline: 'evidence-led website experimentation',
  outcome: 'more qualified enquiries, sign-ups and purchases from existing traffic',
  workstreams: [
    { title: 'Analytics and funnel diagnostics' },
    { title: 'Session behavior and usability research' },
    { title: 'Form and checkout optimization' },
    { title: 'Landing-page messaging refinement' },
    { title: 'Hypothesis prioritization and experiment design' },
    { title: 'A/b testing and quality assurance', label: 'A/B testing and quality assurance' },
    { title: 'Mobile speed and accessibility improvements', includeOptimization: true },
    { title: 'Post-test learning and rollout governance', includeOptimization: true },
  ],
  channelExamples: 'GA4, Google Tag Manager, Microsoft Clarity, testing platforms',
  measurementFocus: 'conversion rate, revenue per visitor, form completion rate, checkout abandonment and experiment uplift',
  reportMetricExamples: 'conversion rate, revenue per visitor, form completion rate',
  imageAlt: 'Evidence-led website experimentation and conversion optimization',
});
