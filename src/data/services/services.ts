export type Service = {
  slug: string;
  title: string;
  short: string;
  viewLabel?: string;
  description: string;
  hero: string;
  outcomes: string[];
  offerings: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};
 
export const services: Service[] = [
  {
    slug: 'ai-development',
    title: 'AI Powered App Development',
    short:
      'Create intelligent applications with AI-driven automation, personalization, and advanced data-powered experiences.',
    viewLabel: 'View AI Powered App Development',
    description:
      'We help businesses move from AI experiments to production systems— RAG assistants, workflow automation, and intelligence layered into existing products.',
    hero: 'AI that is useful in production, not just impressive in a demo.',
    outcomes: ['Custom AI assistants', 'Workflow automation', 'Secure data pipelines', 'Measurable ROI'],
    offerings: [
      { title: 'Generative AI & agents', text: 'Domain-trained assistants that answer, act, and escalate with guardrails.' },
      { title: 'ML & computer vision', text: 'Models for prediction, quality control, and document intelligence.' },
      { title: 'Data engineering', text: 'Pipelines and warehouses that make AI reliable and auditable.' },
      { title: 'AI product integration', text: 'Embed intelligence into web, mobile, and CRM systems your teams already use.' },
    ],
    faqs: [
      { q: 'Do you train custom models?', a: 'We fine-tune and retrieve over your data when it improves accuracy, privacy, or cost. Otherwise we compose proven foundation models.' },
      { q: 'How do you handle data privacy?', a: 'We isolate environments, redact sensitive fields, and follow least-privilege access for every AI workload.' },
    ],
  },
  {
    slug: 'web-development',
    title: 'Low-Code No-Code Development',
    short:
      'Build scalable applications faster with flexible low-code and no-code platforms that reduce development time and costs.',
    viewLabel: 'View Low-Code No-Code Development',
    description:
      'We build and extend CRM platforms so sales, support, and operations share one source of truth—without forcing awkward processes.',
    hero: 'A CRM that fits your pipeline instead of forcing you to fit the tool.',
    outcomes: ['Salesforce customization', 'Custom CRM builds', 'Automation & reporting', 'Clean data migrations'],
    offerings: [
      { title: 'Custom CRM platforms', text: 'Purpose-built systems for complex sales, partner, or service motions.' },
      { title: 'Salesforce engineering', text: 'Configuration, integrations, and experience clouds that stay maintainable.' },
      { title: 'RevOps automation', text: 'Lead routing, SLAs, and forecasting that reduce manual work.' },
      { title: 'Integrations', text: 'Connect CRM to billing, support, ERP, and marketing tools.' },
    ],
    faqs: [
      { q: 'Should we customize Salesforce or build our own CRM?', a: 'We recommend Salesforce when your process is close to standard. We build custom CRMs when the domain model is unique or licensing cost is the constraint.' },
      { q: 'Can you migrate from spreadsheets or legacy CRM?', a: 'Yes. We map fields, clean duplicates, and run a cutover plan with rollback.' },
    ],
  },
  {
    slug: 'cloud-services',
    title: 'Cloud Services',
    short: 'Secure AWS cloud engineering, migration, and always-on operations.',
    description:
      'Our cloud engineers design scalable infrastructure, harden security, and keep production environments observable and cost-aware.',
    hero: 'Cloud infrastructure that stays available, secure, and affordable as you grow.',
    outcomes: ['AWS architecture', 'DevOps & CI/CD', 'Cost optimization', '24x7 reliability'],
    offerings: [
      { title: 'Cloud architecture', text: 'Well-architected landing zones, networking, and workload design on AWS.' },
      { title: 'Migration & modernization', text: 'Move from on-prem or brittle hosting to resilient cloud-native services.' },
      { title: 'DevOps & SRE', text: 'Pipelines, IaC, observability, and incident-ready operations.' },
      { title: 'Security & compliance', text: 'Identity, encryption, backups, and controls aligned to your risk profile.' },
    ],
    faqs: [
      { q: 'Do you only work with AWS?', a: 'AWS is our primary cloud. We also support hybrid setups and adjacent services when a client already runs them.' },
      { q: 'Can you take over an existing cloud account?', a: 'Yes. We start with an architecture and cost review, then stabilize operations before changing anything critical.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
