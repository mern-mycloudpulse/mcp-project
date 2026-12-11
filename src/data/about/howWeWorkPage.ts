/** Content for /how-we-work — company brief, How We Work tab. */

export const howWeWorkPage = {
  seoTitle: 'How We Work',
  seoDescription:
    'See how MyCloudPulse plans, builds, tests, and supports digital solutions through a clear, collaborative delivery process.',
  navLabel: 'How We Work',
  slug: 'how-we-work',

  hero: {
    eyebrow: 'How We Work',
    title: 'A clear, collaborative approach to building better digital solutions',
    lead: 'Successful technology projects begin with understanding the business behind the technology.',
    cta: { label: 'Start Your Project', href: '#contact' },
    image: '/images/about/how-we-work-hero.webp',
  },

  principles: {
    eyebrow: 'How we partner',
    title: 'Principles that guide every partnership',
    items: [
      {
        icon: 'glasses',
        title: 'Transparency',
        text: 'Clients should have a clear view of scope, priorities, progress, and the next steps throughout the engagement.',
      },
      {
        icon: 'users',
        title: 'Collaboration',
        text: 'We work with clients to understand requirements, exchange ideas, review progress, and decide together.',
      },
      {
        icon: 'briefcase',
        title: 'Business-focused thinking',
        text: 'Technology decisions should support business objectives. We understand the problem before choosing how to solve it.',
      },
      {
        icon: 'shieldCheck',
        title: 'Quality',
        text: 'Testing, validation, performance, and security sit inside the development lifecycle, not after it.',
      },
      {
        icon: 'git',
        title: 'Flexibility',
        text: 'Requirements can evolve. The approach can adapt when priorities, requirements, or market conditions change.',
      },
      {
        icon: 'sparkles',
        title: 'Continuous improvement',
        text: 'The relationship does not have to end at launch. Maintenance, optimization, and support help the product evolve.',
      },
    ],
  },

  start: {
    eyebrow: 'Getting started',
    title: 'How we start a new project',
    steps: [
      {
        title: 'Understanding your requirements',
        text: 'We discuss your goals, challenges, target users, existing systems, expected outcomes, and project requirements.',
      },
      {
        title: 'Initial consultation',
        text: 'The team evaluates the requirement and discusses possible approaches, technical considerations, priorities, and opportunities.',
      },
      {
        title: 'Scope and planning',
        text: 'We define the project scope, priorities, technology direction, deliverables, and expected timeline.',
      },
      {
        title: 'Proposal and engagement',
        text: 'Once the requirements and scope are clear, we establish the engagement model and move toward execution.',
      },
    ],
  },

  consulting: {
    eyebrow: 'Before we build',
    title: 'A consulting-first approach',
    paragraphs: [
      'Good development starts before the first line of code.',
      'Understanding the business problem, users, existing systems, and technical requirements reduces uncertainty and creates a stronger foundation for development.',
    ],
    image: '/images/about/how-we-work-consulting.webp',
    imageAlt: 'Project team reviewing requirements together',
    items: [
      {
        icon: 'briefcase',
        title: 'Business and requirement discovery',
        text: 'We examine the business objective, users, workflows, challenges, and expected outcomes.',
      },
      {
        icon: 'server',
        title: 'Technical assessment',
        text: 'We review existing applications, systems, infrastructure, integrations, data, and technical requirements where they apply.',
      },
      {
        icon: 'pen',
        title: 'Solution planning',
        text: 'We evaluate possible approaches and define a practical solution direction based on the project.',
      },
      {
        icon: 'cpu',
        title: 'Technology selection',
        text: 'We select technologies and architecture for the project’s functionality, scalability, security, integration, and maintenance needs.',
      },
      {
        icon: 'calendar',
        title: 'Roadmap definition',
        text: 'We organize priorities and define a practical path from the first requirements through development and launch.',
      },
    ],
  },

  lifecycle: {
    eyebrow: 'Delivery',
    title: 'From idea to digital product',
    stages: [
      {
        title: 'Discovery and requirements',
        text: 'We finalize business requirements, user expectations, technical requirements, scope, and priorities.',
      },
      {
        title: 'Strategy and planning',
        text: 'We establish the development approach, technology direction, architecture requirements, milestones, and delivery plan.',
      },
      {
        title: 'Architecture and design',
        text: 'We define the system architecture and the user experience, interface, technical design, and solution structure.',
      },
      {
        title: 'Development and implementation',
        text: 'Engineering teams build the solution using technologies appropriate to the project.',
      },
      {
        title: 'Testing and quality assurance',
        text: 'We validate functionality, usability, compatibility, performance, security, integrations, and other quality requirements.',
      },
      {
        title: 'Deployment and launch',
        text: 'We prepare the solution for deployment and support the transition into its production environment.',
      },
      {
        title: 'Support and optimization',
        text: 'After launch we can provide maintenance, monitoring, optimization, issue resolution, security updates, and further enhancements.',
      },
    ],
  },

  communication: {
    eyebrow: 'Working together',
    title: 'Communication and collaboration',
    items: [
      {
        icon: 'messages',
        title: 'Regular project updates',
        text: 'Keep stakeholders informed about progress, priorities, and upcoming activities.',
      },
      {
        icon: 'clipboard',
        title: 'Reviews and feedback',
        text: 'Review deliverables and incorporate relevant feedback throughout the project.',
      },
      {
        icon: 'pen',
        title: 'Clear communication',
        text: 'Discuss technical decisions, requirements, changes, risks, and dependencies in plain terms.',
      },
      {
        icon: 'users',
        title: 'Collaborative decision-making',
        text: 'Important product and technology decisions are discussed with the client, not made in isolation.',
      },
    ],
  },

  scope: {
    eyebrow: 'Scope',
    title: 'Scoping that creates clarity',
    paragraphs: [
      'Clear scope creates realistic expectations before development begins. We work with clients to understand requirements, define priorities, establish deliverables, and choose the development approach.',
      'The objective is a practical project direction before execution starts.',
    ],
    points: [
      'Business requirements',
      'Product functionality',
      'Technical complexity',
      'Integrations',
      'User requirements',
      'Development priorities',
      'Security considerations',
      'Testing requirements',
      'Deployment requirements',
      'Ongoing maintenance needs',
    ],
    cta: { label: 'Discuss Your Project Scope', href: '#contact' },
  },

  quality: {
    eyebrow: 'Assurance',
    title: 'Quality and security built in',
    items: [
      {
        icon: 'shieldCheck',
        title: 'Quality assurance',
        text: 'Functional, usability, compatibility, regression, performance, API, mobile, web, and other project-specific testing.',
      },
      {
        icon: 'shield',
        title: 'Application security',
        text: 'Security across applications, APIs, authentication, access control, data, and integrations.',
      },
      {
        icon: 'cloud',
        title: 'Cloud and infrastructure security',
        text: 'Security for cloud infrastructure, workloads, identity, networks, and data.',
      },
      {
        icon: 'terminal',
        title: 'Secure development practices',
        text: 'Security can be built into development and DevOps workflows so issues are found earlier.',
      },
      {
        icon: 'git',
        title: 'Continuous validation',
        text: 'Testing and validation continue through development, not only at the final stage.',
      },
    ],
  },

  engagement: {
    eyebrow: 'Engagement',
    title: 'Flexible ways to work with us',
    models: [
      {
        icon: 'briefcase',
        title: 'Fixed-price projects',
        text: 'Suitable when requirements, deliverables, and project scope are clearly defined.',
      },
      {
        icon: 'users',
        title: 'Dedicated development teams',
        text: 'Suitable when a business needs an ongoing team on a product or a long-term project.',
      },
      {
        icon: 'clock',
        title: 'Time and material',
        text: 'Suitable when requirements may evolve and development needs to stay flexible.',
      },
      {
        icon: 'server',
        title: 'Managed services',
        text: 'Suitable when a business needs ongoing technology management, maintenance, support, monitoring, or operations.',
      },
    ],
    cta: { label: 'Choose the Right Engagement Model', href: '#contact' },
  },

  technology: {
    eyebrow: 'Technology',
    title: 'Technology that fits the project',
    paragraphs: [
      'We do not choose technology simply because it is popular. The technology and architecture should support the actual requirements of the product and the business.',
      'Selection can consider scalability, performance, security, integrations, data, development requirements, and long-term maintenance.',
    ],
    image: '/images/about/how-we-work-technology.webp',
    imageAlt: 'Product workspace for tracking projects, tasks, and performance',
    areas: [
      'Web development',
      'Mobile development',
      'Backend and API development',
      'Cloud computing',
      'DevOps and CI/CD',
      'Data engineering and analytics',
      'AI and machine learning',
      'Cybersecurity',
      'IoT',
      'Blockchain',
      'System integration',
      'Testing and quality assurance',
    ],
  },

  afterLaunch: {
    eyebrow: 'After launch',
    title: 'What happens after launch',
    items: [
      {
        icon: 'shieldCheck',
        title: 'Bug fixes and issue resolution',
        text: 'Addressing issues identified after deployment.',
      },
      {
        icon: 'chart',
        title: 'Performance optimization',
        text: 'Monitoring and improving application or infrastructure performance.',
      },
      {
        icon: 'shield',
        title: 'Security updates',
        text: 'Supporting security updates and relevant application or dependency concerns.',
      },
      {
        icon: 'smartphone',
        title: 'Platform and OS updates',
        text: 'Maintaining compatibility as operating systems, platforms, and third-party technologies evolve.',
      },
      {
        icon: 'sparkles',
        title: 'Feature enhancements',
        text: 'Adding or improving functionality as business requirements change.',
      },
      {
        icon: 'radio',
        title: 'Monitoring and support',
        text: 'Supporting production environments through monitoring and operational assistance.',
      },
    ],
  },

  partnership: {
    eyebrow: 'Partnership',
    title: 'An approach built for the long term',
    image: '/images/about/how-we-work-partnership.webp',
    imageAlt: 'Team reviewing a delivery roadmap together',
    paragraphs: [
      'We aim to build relationships that continue beyond a single development milestone.',
      'As a business grows, its technology requirements change. Applications need improvements, infrastructure evolves, new integrations become necessary, and users expect better experiences.',
      'Ongoing support lets us keep working with clients as their products and technology environments evolve.',
    ],
    cta: { label: 'Build With MyCloudPulse', href: '#contact' },
  },

  faqs: [
    {
      q: 'How does a project start with MyCloudPulse?',
      a: 'Projects typically begin with a discussion about your business objectives, challenges, users, existing systems, and technology requirements. We then work toward defining the appropriate scope and approach.',
    },
    {
      q: 'Does MyCloudPulse provide consultation before development?',
      a: 'Yes. Understanding the business and technical requirements is an important part of determining the right solution and development approach.',
    },
    {
      q: 'How do you determine the project scope?',
      a: 'We consider business requirements, functionality, technical complexity, integrations, priorities, testing requirements, and other project-specific factors.',
    },
    {
      q: 'Can project requirements change during development?',
      a: 'Yes. Requirements can evolve as businesses, users, or market conditions change. Changes should be reviewed for their impact on scope, timeline, cost, and technical implementation.',
    },
    {
      q: 'How do you keep clients updated?',
      a: 'Communication can include project updates, reviews, discussions, feedback cycles, and other collaboration methods appropriate to the engagement.',
    },
    {
      q: 'How do you ensure software quality?',
      a: 'Quality is addressed throughout the development lifecycle through testing and validation appropriate to the product and its requirements.',
    },
    {
      q: 'Do you consider security during development?',
      a: 'Yes. Security considerations can be incorporated across application development, APIs, authentication, access control, data, infrastructure, integrations, and deployment depending on the project.',
    },
    {
      q: 'What engagement models does MyCloudPulse offer?',
      a: 'Engagement can be structured around fixed-price projects, dedicated development teams, time-and-material arrangements, managed services, or other approaches based on project requirements.',
    },
    {
      q: 'Does MyCloudPulse provide post-launch support?',
      a: 'Yes. Support can include maintenance, bug fixes, performance optimization, security updates, monitoring, compatibility updates, and feature enhancements.',
    },
    {
      q: 'Can MyCloudPulse work with an existing application?',
      a: 'Yes. Existing applications can be supported through maintenance, modernization, optimization, cloud migration, security, integration, and other relevant technology services.',
    },
  ],

  cta: {
    eyebrow: 'Next step',
    title: 'Have an idea, product, or technology challenge?',
    text: 'Let’s discuss your requirements and find a practical way to move the project forward.',
    button: 'Start Your Project',
    href: '#contact',
  },
};
