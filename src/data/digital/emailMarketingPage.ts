import { createOperationalDigitalPage } from './createOperationalDigitalPage';

export const emailMarketingPage = createOperationalDigitalPage({
  path: '/digital/email-marketing',
  serviceName: 'Email Marketing Services',
  seoTitle: 'Email Marketing Services | MyCloudPulse',
  seoDescription: 'Build permission-based email programs that welcome prospects, nurture demand, support customers, and encourage repeat business.',
  capabilities: [
    'Newsletter Management',
    'Welcome Journeys',
    'Lead Nurture Sequences',
    'Onboarding Emails',
    'Re-Engagement Programs',
    'Abandoned Cart Flows',
    'Transactional Email Coordination',
    'Email Deliverability Reviews',
  ],
  metrics: [
    'Deliverability trends',
    'Unique click rate',
    'Qualified replies',
    'Lead-to-meeting rate',
    'Revenue per recipient',
    'Unsubscribe rate',
    'Spam complaint rate',
    'Journey completion',
  ],
  responsibleEyebrow: 'Responsible Email Marketing',
  responsibleTitle: 'Protect Permission and Customer Trust',
  responsibleText: 'Email is a permission channel. Purchased lists, deceptive subject lines, and excessive frequency can damage trust, reputation, and sender performance. We encourage teams to review claims, creative rights, personal-data handling, and platform restrictions before any campaign goes live. A durable program should protect customer trust while making it easier for people to find relevant information and receive helpful service.',
  imageAlt: 'Email campaign journeys and lifecycle marketing planning',
});
