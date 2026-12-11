export type NamedCopy = {
  title: string;
  text: string;
};

export type ServiceCard = {
  id: string;
  title: string;
  text: string;
  href: string;
};

export type FaqItem = {
  question: string;
  answer: string[];
};

export const servicesMainPage = {
  hero: {
    title: 'Technology Services That Move Work Forward',
    description:
      'Consulting, product design, custom software, cloud, and AI — built around your users, systems, and growth goals.',
    cta: { label: 'Book a Consultation' },
  },
  overview: {
    title: 'One partner across the product lifecycle',
    text: 'From the first discovery workshop to launch and ongoing support, we keep strategy, design, engineering, and operations aligned so delivery stays clear and measurable.',
  },
  services: [
    {
      id: 'consulting',
      title: 'IT & Technology Consulting',
      text: 'Clarify priorities, architecture choices, and modernization paths before you invest.',
      href: '/it-consulting-services',
    },
    {
      id: 'mobile',
      title: 'Mobile App Development',
      text: 'Android, iOS, and cross-platform apps with solid backends and long-term maintainability.',
      href: '/application-development',
    },
    {
      id: 'software',
      title: 'Custom Software Development',
      text: 'Web, SaaS, ERP/CRM, and API platforms shaped around your real workflows.',
      href: '/software-development',
    },
    {
      id: 'ai',
      title: 'AI & Machine Learning',
      text: 'Practical AI features — agents, chat, search, and automation — wired into your products.',
      href: '/ai-development',
    },
    {
      id: 'design',
      title: 'UI/UX & Product Design',
      text: 'Research-led interfaces that make complex journeys feel simple and consistent.',
      href: '/ui-ux-design',
    },
    {
      id: 'devops',
      title: 'DevOps & Delivery',
      text: 'CI/CD, cloud infrastructure, and release workflows that keep shipping reliable.',
      href: '/devops',
    },
    {
      id: 'qa',
      title: 'QA & Software Testing',
      text: 'Manual and automated testing across devices, APIs, performance, and security.',
      href: '/qa-and-testing',
    },
    {
      id: 'cloud',
      title: 'Cloud & Modernization',
      text: 'Migrate, harden, and scale applications on AWS, Azure, or Google Cloud.',
      href: '/cloud-services',
    },
    {
      id: 'managed',
      title: 'Managed IT & Outsourcing',
      text: 'Dedicated teams, staff augmentation, and ongoing application support.',
      href: '/managed-it-services',
    },
  ] satisfies ServiceCard[],
  process: {
    title: 'How we deliver',
    text: 'A clear path from brief to production — without ceremony that slows teams down.',
    steps: [
      { title: 'Discover', text: 'Map goals, users, systems, and constraints.' },
      { title: 'Design', text: 'Shape journeys, architecture, and the first release plan.' },
      { title: 'Build', text: 'Ship in short cycles with visible progress and reviews.' },
      { title: 'Launch & support', text: 'Deploy, monitor, and improve after go-live.' },
    ] satisfies NamedCopy[],
  },
  why: {
    title: 'Why teams choose MyCloudPulse',
    text: 'We stay close to business outcomes, not just tickets and technology preferences.',
    points: [
      {
        title: 'Business-first delivery',
        text: 'Every sprint ties back to a measurable user or operational result.',
      },
      {
        title: 'End-to-end ownership',
        text: 'Strategy, design, engineering, cloud, and QA can sit in one coordinated team.',
      },
      {
        title: 'Secure by default',
        text: 'Access, data protection, and testing are planned into the build — not bolted on later.',
      },
      {
        title: 'Built to grow',
        text: 'Architectures and handoffs stay maintainable as products and teams scale.',
      },
    ] satisfies NamedCopy[],
  },
  engagement: {
    title: 'Ways to work together',
    text: 'Pick the model that matches your scope, timeline, and internal capacity.',
    models: [
      {
        title: 'Project delivery',
        text: 'Fixed scope from discovery through launch with clear milestones.',
      },
      {
        title: 'Dedicated team',
        text: 'A focused squad that stays with your product across releases.',
      },
      {
        title: 'Staff augmentation',
        text: 'Specialists who plug into your existing engineers and process.',
      },
    ] satisfies NamedCopy[],
  },
  cta: {
    eyebrow: "Ready for what's next?",
    title: 'Tell us what you are building',
    description: 'Share the challenge, timeline, and constraints — we will help shape the next step.',
    buttonLabel: 'Start the Conversation',
  },
  faqs: {
    title: 'Questions teams ask first',
    items: [
      {
        question: 'What services do you cover?',
        answer: [
          'Consulting, custom software, mobile and web apps, AI, UI/UX, DevOps, QA, cloud, and managed IT support. We scope each engagement to your goals rather than a fixed package.',
        ],
      },
      {
        question: 'Can you start from an early idea?',
        answer: [
          'Yes. We can begin with discovery and a lean MVP plan, then continue through design, build, launch, and support.',
        ],
      },
      {
        question: 'Do you modernize existing products?',
        answer: [
          'We assess architecture, UX, performance, security, and integrations, then define a practical modernization path.',
        ],
      },
      {
        question: 'Can your team work with ours?',
        answer: [
          'Dedicated teams and staff augmentation are set up to collaborate with your developers, designers, and product owners.',
        ],
      },
      {
        question: 'How are timelines and cost estimated?',
        answer: [
          'Both depend on scope, platforms, integrations, and support needs. A short discovery conversation gives us enough detail for a clear estimate.',
        ],
      },
    ] satisfies FaqItem[],
  },
};
