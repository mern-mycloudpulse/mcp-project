import type { DigitalItem } from './types';

export const digitalClosingEyebrow = "Ready for what's next?";

export const digitalClosingParagraphs = [
  'Share your objectives, current challenges, target audiences, and available assets. Our team can discuss a scoped approach, delivery priorities, and suitable measurement criteria.',
];

export const digitalClosingCta = 'Discuss your project with MyCloudPulse';

export function heroDescriptionParagraphs(serviceName: string, lead: string): string[] {
  return [
    lead,
    `MyCloudPulse Technology Pvt. Ltd. builds ${serviceName.toLowerCase()} programs around research, practical execution, useful content, and reporting that connects activity to real business outcomes.`,
  ];
}

export function whyItMattersParagraphs(serviceName: string, lead: string): string[] {
  return [
    lead.includes('Customers discover')
      ? lead
      : `Customers discover businesses through questions, comparisons, and moments of need. ${serviceName} connects those moments to clear answers and a practical next step.`,
    'At MyCloudPulse, we combine research, technical care, content quality, and measurement. Scope follows your goals, resources, and what must ship to create commercial value.',
  ];
}

/** Two short paragraphs for the Why Choose MyCloudPulse block on digital pages. */
export function whyChooseParagraphs(serviceFocus: string): string[] {
  return [
    `If your team is evaluating ${serviceFocus}, begin with a discussion about your audience, current challenges, and the outcomes that matter most.`,
    'MyCloudPulse can help define a prioritized plan with clear deliverables, ownership, and a realistic reporting cadence—without unsupported promises.',
  ];
}

export const shortProcessItems: DigitalItem[] = [
  {
    title: 'Discovery and business alignment',
    text: 'We align on audiences, priority offers, competitors, sales cycles, and who can approve content or ship website changes so recommendations can reach production.',
  },
  {
    title: 'Baseline assessment',
    text: 'We establish a baseline from analytics, search or campaign performance, page health, and representative assets, documenting facts, assumptions, and tracking gaps.',
  },
  {
    title: 'Days 1–30: establish direction',
    text: 'Confirm goals, audit priority assets, validate tracking, classify issues, map intent where needed, and agree a sequenced implementation backlog.',
  },
  {
    title: 'Days 31–60: implement and refine',
    text: 'Ship high-priority fixes, improve selected pages or campaigns, update briefs, validate releases, and monitor early signals without over-claiming causality.',
  },
  {
    title: 'Days 61–90: learn and expand',
    text: 'Review performance patterns, refine the next sprint, and summarize delivered work, observed trends, and recommended investment ahead.',
  },
];

export const shortOutcomes: DigitalItem[] = [
  {
    title: 'Quality assurance before launch',
    text: 'We check layouts, templates, redirects, metadata, forms, and tracking before release, then validate that priority pages stay accessible after deployment.',
  },
  {
    title: 'Reporting that leaders can use',
    text: 'Reports explain what shipped, what changed, what remains uncertain, and what happens next—using visibility, engagement, and conversion measures leaders can act on.',
  },
  {
    title: 'Sustainable and responsible practice',
    text: 'We avoid risky shortcuts and focus on transparent methods, helpful content, sound implementation, and iterative improvement when conditions change.',
  },
];

export const shortBusinessNeeds: DigitalItem[] = [
  {
    title: 'Technology and software',
    text: 'Buyers compare integrations, security, deployment, and pricing. Clear pages connect capabilities to outcomes and the decisions technical buyers need to make.',
  },
  {
    title: 'E-commerce and retail',
    text: 'Retail teams need discoverable category and product pages, reliable navigation, and a purchase path that works on mobile across seasons and margins.',
  },
  {
    title: 'Professional and local services',
    text: 'Service firms benefit from precise service pages, location relevance, credible expertise, and simple enquiry paths that answer process and eligibility questions.',
  },
  {
    title: 'Who benefits from this service',
    text: 'Useful when a strong offer needs steadier enquiries—whether launching a site, fixing uneven performance, entering new markets, or building a disciplined improvement rhythm.',
  },
];

export const shortDeliverables: DigitalItem[] = [
  {
    title: 'Prioritization framework',
    text: 'Recommendations are ranked by impact, confidence, effort, and dependency so teams know what to fund first and what can wait.',
  },
  {
    title: 'Conversion and customer experience',
    text: 'We review clarity, CTAs, forms, trust signals, and mobile usability so visitors who find you can understand the offer and take the next step.',
  },
  {
    title: 'Questions to resolve before implementation',
    text: 'We clarify priority pages, lead quality, follow-up readiness, shared templates, and planned releases so the sequence matches real constraints.',
  },
  {
    title: 'What clients should expect from deliverables',
    text: 'Each deliverable states what to change, why it matters, where it applies, and how to confirm completion—for briefs, tickets, and reports alike.',
  },
];

export function shortCapabilityParagraphs(title: string): string[] {
  const topic = title.toLowerCase();
  return [
    `${title} starts with a clear audience, offer, and next action. We document the current setup, gaps, and the commercial reason for each improvement.`,
    `For ${topic}, we prioritize changes by impact and effort, then verify results with tracking and review so activity stays connected to business outcomes.`,
  ];
}

export function digitalClosing(imageAlt: string, image: string) {
  return {
    eyebrow: digitalClosingEyebrow,
    title: 'Plan Your Next Step with MyCloudPulse',
    paragraphs: digitalClosingParagraphs,
    cta: digitalClosingCta,
    image,
    imageAlt,
  };
}
