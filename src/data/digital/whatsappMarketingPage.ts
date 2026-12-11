import { createOperationalDigitalPage } from './createOperationalDigitalPage';

export const whatsappMarketingPage = createOperationalDigitalPage({
  path: '/digital/whatsapp-marketing',
  serviceName: 'WhatsApp Marketing & Automation Services',
  seoTitle: 'WhatsApp Marketing & Automation Services | MyCloudPulse',
  seoDescription: 'Create timely, consent-led WhatsApp conversations that connect marketing, customer support, and operational updates in one familiar channel.',
  capabilities: [
    { title: 'Whatsapp Business Platform Setup', label: 'WhatsApp Business Platform setup' },
    'Template Message Planning',
    'Opt-In Collection',
    'Chatbot Conversation Design',
    { title: 'Crm Integration', label: 'CRM integration' },
    'Lead Qualification Workflows',
    'Support Handoff',
    'Campaign Analytics',
  ],
  metrics: [
    'Opt-in conversion',
    'Message delivery',
    'Read rate where available',
    'Qualified conversations',
    'Response time',
    'Agent handoff rate',
    'Appointments booked',
    'Opt-out rate',
  ],
  responsibleEyebrow: 'Responsible WhatsApp Automation',
  responsibleTitle: 'Build Sustainable Customer Conversations',
  responsibleText: 'WhatsApp automation should not become indiscriminate bulk messaging. Consent, template approval, messaging limits, escalation paths, and privacy requirements determine whether a program is sustainable. We encourage teams to review claims, creative rights, personal-data handling, and platform restrictions before any campaign goes live. A durable program should protect customer trust while making it easier for people to find relevant information and receive helpful service.',
  imageAlt: 'WhatsApp customer messaging and automation planning',
});
