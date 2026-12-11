import type { IndustryCard, IndustryPageData, IndustryPanel } from './industryPageTypes';

type NamedDescription = { title: string; description: string; image?: string; imageAlt?: string };
type PanelInput = { label: string; points: string[]; intro?: string; image?: string; imageAlt?: string };

type StandardIndustryInput = {
  slug: string;
  menuLabel: string;
  name: string;
  heroTitle: string;
  heroDescription: string;
  heroCta: string;
  heroHighlights?: string[];
  heroFormHint?: string;
  servicesCta?: {
    eyebrow?: string;
    title?: string;
    description?: string;
    buttonLabel?: string;
    image?: string;
    imageAlt?: string;
  };
  image: string;
  imageAlt: string;
  introImage?: string;
  introImageAlt?: string;
  customerImage?: string;
  customerImageAlt?: string;
  securityImage?: string;
  securityImageAlt?: string;
  securityTitle?: string;
  securityBody?: string[];
  securityCta?: string;
  closeImage?: string;
  closeImageAlt?: string;
  introTitle: string;
  introDescription: string;
  context: string;
  servicesTitle: string;
  servicesDescription?: string;
  services: NamedDescription[];
  solutionsTitle: string;
  solutionsDescription?: string;
  solutions: NamedDescription[];
  platformTitle: string;
  platformDescription?: string;
  platformFeatures: NamedDescription[];
  toolsTitle: string;
  toolsDescription?: string;
  tools: PanelInput[];
  featuresTitle?: string;
  featuresDescription?: string;
  features?: NamedDescription[];
  integrations: string[];
  aiCapabilities: string[];
  aiParagraphs?: string[];
  securityParagraphs?: string[];
  stack?: Record<string, string[]>;
  stackTitle?: string;
  stackDescription?: string;
  processTitle?: string;
  processSteps?: NamedDescription[];
  testDescription: string;
  audiences: string[];
  audiencesTitle?: string;
  audiencesDescription?: string;
  audiencesClosing?: string;
  whyTitle?: string;
  whyItems?: NamedDescription[];
  closeEyebrow?: string;
  closeTitle?: string;
  closeDescription?: string;
  closePrimaryCta?: string;
  faqs?: Array<{ q: string; a: string }>;
  thirdFaq?: { q: string; a: string };
};

const standardFeatures: NamedDescription[] = [
  { title: 'Role-Based Experiences', description: 'Give users access to the screens, actions, and records needed for their responsibilities, with clear permissions for shared workflows.' },
  { title: 'Connected Workflows', description: 'Reduce repeated data entry by connecting related records and activities across the platform and compatible external systems.' },
  { title: 'Timely Notifications', description: 'Provide relevant status updates, reminders, and exception alerts so users can follow progress and respond to outstanding work.' },
  { title: 'Search and Information Access', description: 'Help users find the information they need through relevant filters, organized records, and clear summaries.' },
  { title: 'Operational Visibility', description: 'Bring important activity and status information together in dashboards suited to the people managing the service.' },
  { title: 'Analytics and Reporting', description: 'Track usage and operational results through reports built around agreed metrics, available data, and business priorities.' },
];

const toCards = (items: NamedDescription[]): IndustryCard[] =>
  items.map((item) => ({ ...item }));

const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export function createStandardIndustryPage(input: StandardIndustryInput): IndustryPageData {
  const lowerName = input.name.toLowerCase();
  const platformContext = input.context.toLowerCase();
  const stack = input.stack ?? {
    Mobile: ['Flutter', 'React Native'],
    Frontend: ['React', 'Next.js', 'Angular'],
    Backend: ['Node.js', 'Python', 'Java'],
    Database: ['PostgreSQL', 'MySQL', 'MongoDB'],
    Cloud: ['AWS', 'Microsoft Azure', 'Google Cloud'],
    Specialized: ['DASH'],
  };

  const panels: IndustryPanel[] = input.tools.map((tool) => ({
    id: slugify(tool.label),
    label: tool.label,
    intro: tool.intro ?? 'Capabilities can include:',
    points: tool.points,
    image: tool.image,
    imageAlt: tool.imageAlt ?? `${input.name} ${tool.label.toLowerCase()}`,
  }));

  return {
    heroHighlights: input.heroHighlights,
    heroFormHint: input.heroFormHint,
    servicesCta: input.servicesCta ? {
      eyebrow: input.servicesCta.eyebrow ?? 'Ready to build',
      title: input.servicesCta.title ?? `Ready to Build Your ${input.name} Solution`,
      description: input.servicesCta.description ?? 'Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.',
      buttonLabel: input.servicesCta.buttonLabel ?? 'Get a Free Quote!',
      image: input.servicesCta.image,
      imageAlt: input.servicesCta.imageAlt ?? `Ready to build your ${input.name.toLowerCase()} solution`,
    } : undefined,
    slug: input.slug,
    menuLabel: input.menuLabel,
    seoTitle: input.heroTitle,
    seoDescription: input.heroDescription,
    hero: { title: input.heroTitle, description: input.heroDescription, cta: input.heroCta, image: input.image, imageAlt: input.imageAlt },
    intro: { title: input.introTitle, description: input.introDescription, image: input.introImage, imageAlt: input.introImageAlt },
    services: {
      title: input.servicesTitle,
      description:
        input.servicesDescription ??
        `Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around ${input.context}.`,
      items: toCards(input.services),
    },
    solutions: {
      title: input.solutionsTitle,
      description:
        input.solutionsDescription ??
        `We develop solutions for different ${lowerName} business models and operational needs, including:`,
      items: toCards(input.solutions),
    },
    customer: {
      title: input.platformTitle,
      description:
        input.platformDescription ??
        'The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.',
      items: toCards(input.platformFeatures),
      image: input.customerImage,
      imageAlt: input.customerImageAlt,
    },
    stakeholders: {
      title: input.toolsTitle,
      description:
        input.toolsDescription ??
        'A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.',
      panels,
    },
    features: {
      title: input.featuresTitle ?? `${input.name} Features That Matter`,
      description:
        input.featuresDescription ??
        `We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your ${lowerName} platform.`,
      items: toCards(input.features ?? standardFeatures),
    },
    integrations: {
      title: `${input.name} Integrations`,
      paragraphs: input.aiParagraphs ?? [
        'The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.',
        'Depending on the project, integration options include:',
      ],
      items: input.integrations,
      closing: 'We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow.',
    },
    ai: {
      title: `AI and Analytics for ${input.name}`,
      paragraphs: input.securityParagraphs ?? [
        `AI and analytics can help ${lowerName} teams organize information, understand patterns, and assist selected workflows when suitable data is available.`,
        'Potential capabilities, selected according to the use case, include:',
      ],
      items: input.aiCapabilities,
      closing: 'We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions.',
    },
    security: {
      title: input.securityTitle ?? 'Hire Your Developer',
      paragraphs: input.securityBody ?? [
        `${input.name} platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.`,
        'Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.',
        'The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions.',
      ],
      cta: input.securityCta,
      image: input.securityImage,
      imageAlt: input.securityImageAlt,
    },
    stack: {
      title: input.stackTitle ?? 'Technology Stack',
      description:
        input.stackDescription ??
        'We select the stack according to platform needs, existing systems, integration constraints, performance requirements, and maintainability.',
      groups: Object.entries(stack).map(([label, items]) => ({ label, items: items.map((name) => ({ name })) })),
    },
    process: {
      title: input.processTitle ?? `Our ${input.name} Development Process`,
      items: toCards(
        input.processSteps ?? [
          { title: 'Strategy and Requirement Analysis', description: `We review ${input.context}, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap.` },
          { title: 'UI/UX Design', description: 'We design clear journeys and interfaces for the platform’s user groups, using prototypes to review key actions, information needs, and access controls.' },
          { title: 'Development and Integration', description: 'Our team develops the agreed applications, business workflows, backend services, dashboards, and integrations, with reviews throughout implementation.' },
          { title: 'Testing and Quality Assurance', description: input.testDescription },
          { title: 'Launch and Deployment', description: 'We prepare the release for the selected environments, validate configuration and data handling, and support deployment of the agreed product scope.' },
          { title: 'Support and Optimization', description: 'After launch, support can include bug fixes, compatibility updates, security improvements, integration maintenance, performance optimization, and further feature development.' },
        ],
      ),
    },
    audiences: {
      title: input.audiencesTitle ?? `Who Can Use Our ${input.name} Solutions?`,
      description: input.audiencesDescription ?? 'Our solutions can be adapted for organizations such as:',
      items: input.audiences,
      closing:
        input.audiencesClosing ??
        `The final platform is tailored to ${input.context}, with features and integrations prioritized for the first release and future growth.`,
    },
    why: {
      title: input.whyTitle ?? `Why Choose MyCloudPulse for ${input.name} Development?`,
      items: toCards(
        input.whyItems ?? [
          { title: 'Business-Focused Development', description: `We build around ${input.context}, connecting product decisions to the work your users need to complete.` },
          { title: 'Scalable Architecture', description: 'We plan for growing usage, additional integrations, and evolving workflows so the product can develop alongside your business.' },
          { title: 'Complete Development Support', description: 'Our services connect discovery, design, development, testing, deployment, and ongoing improvements within a coordinated product lifecycle.' },
          { title: 'Integration-Focused Engineering', description: `We consider the existing systems, data dependencies, and operational constraints that shape a useful ${lowerName} platform.` },
          { title: 'Custom User Experiences', description: 'We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks.' },
        ],
      ),
    },
    close: {
      eyebrow: input.closeEyebrow ?? "Ready for what's next?",
      title: input.closeTitle ?? `Build Your ${input.name} Solution with MyCloudPulse`,
      paragraphs: [
        input.closeDescription ??
          `Whether you are launching a new ${lowerName} product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements.`,
      ],
      primaryCta: input.closePrimaryCta ?? `Talk to Our ${input.name} Development Team`,
      secondaryCta: 'Discuss Your Project',
      image: input.closeImage,
      imageAlt: input.closeImageAlt,
    },
    faqs: input.faqs ?? [
      { q: `How much does ${lowerName} development cost?`, a: `The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess ${input.context} before preparing an estimate, so the proposed investment reflects the actual work involved.` },
      { q: `How long does it take to build a ${lowerName} platform?`, a: 'The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation.' },
      input.thirdFaq ?? { q: 'Can the solution be customized for our business?', a: `Yes. We can shape the applications, user roles, workflows, and reporting around ${platformContext}. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops.` },
      { q: 'Can the platform integrate with existing systems?', a: 'Yes. We can connect compatible systems through supported APIs and integration methods. Feasibility depends on provider access, data formats, permissions, and the workflows involved. We review these dependencies before committing to the integration scope.' },
      { q: 'Do you provide post-launch support?', a: 'Yes. Support can include maintenance, bug fixes, security updates, compatibility improvements, integration monitoring, performance optimization, and additional features. The scope is agreed around the product’s needs and the systems it depends on.' },
    ],
  };
}
