import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/finance/${name}`;

export const financePage: IndustryPageData = {
  slug: 'finance',
  menuLabel: 'Finance',
  seoTitle: 'Finance Software Development',
  seoDescription:
    'Develop financial applications that connect customer experiences with secure operational workflows. Our services cover digital banking, payments, lending, investment platforms, and financial management, with architecture shaped around your product and integration requirements.',
  hero: {
    title: 'Finance Software Development',
    description:
      'Develop financial applications that connect customer experiences with secure operational workflows. Our services cover digital banking, payments, lending, investment platforms, and financial management, with architecture shaped around your product and integration requirements.',
    cta: 'Discuss Your Finance Project',
    image: asset('build-your-finance-platform-with-mycloudpulse.webp'),
    imageAlt: 'Finance software for digital banking, payments, lending, and financial management',
  },
  intro: {
    title: 'Build Your Finance Platform with MyCloudPulse',
    description:
      'MyCloudPulse develops finance and fintech software for financial institutions, payment businesses, lenders, insurers, investment firms, and startups. We connect onboarding, transactions, reporting, and customer services with the relevant banking, identity, accounting, and enterprise systems.',
    image: asset('build-your-finance-platform-with-mycloudpulse.webp'),
    imageAlt: 'Build Your Finance Platform with MyCloudPulse',
  },
  servicesCta: {
    eyebrow: 'Ready to build',
    title: 'Ready to Build Your Finance Solution',
    description:
      'Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.',
    buttonLabel: 'Get a Free Quote!',
    image: asset('ready-to-build-your-finance-solution-cta-1.webp'),
    imageAlt: 'Ready to Build Your Finance Solution',
  },
  services: {
    title: 'Finance Software Development Services',
    description:
      'Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your financial products, customer journeys, transaction flows, and regulatory requirements.',
    items: [
      {
        title: 'FinTech Software Development',
        description:
          'Build modern financial platforms to enable digital payments, money management, financial services, and other technology-based financial products.',
        image: asset('fintech-software-development.webp'),
        imageAlt: 'FinTech Software Development',
      },
      {
        title: 'Digital Banking Software',
        description:
          'Develop digital banking platforms that can be utilized for customer onboarding, account management, transactions, payments, notifications, and financial services.',
        image: asset('digital-banking-software.webp'),
        imageAlt: 'Digital Banking Software',
      },
      {
        title: 'Payment Software Development',
        description:
          'We develop payment platforms and payment-related apps that can be used for digital transactions, payment processing, billing, wallets, and merchant operations.',
        image: asset('payment-software-development.webp'),
        imageAlt: 'Payment Software Development',
      },
      {
        title: 'Lending Software Development',
        description:
          'Create digital lending platforms to help manage loan applications, customer onboarding, credit assessment, loan processing, repayments, and loan management.',
        image: asset('lending-software-development.webp'),
        imageAlt: 'Lending Software Development',
      },
      {
        title: 'Investment & Wealth Management Software',
        description:
          'Build platforms for investment management, portfolio tracking, financial analysis, wealth management, and customer investment experience.',
        image: asset('investment-wealth-management-software.webp'),
        imageAlt: 'Investment and Wealth Management Software',
      },
      {
        title: 'Insurance Software Development',
        description:
          'Develop insurance platforms for policy management, customer portals, claims, underwriting processes, and insurance operations.',
        image: asset('insurance-software-development.webp'),
        imageAlt: 'Insurance Software Development',
      },
    ],
  },
  solutions: {
    title: 'Finance Solutions We Build',
    description: 'We develop solutions for different finance business models and operational needs, including:',
    items: [
      {
        title: 'Digital Banking Apps',
        description:
          'Mobile and web banking apps can give users access to their accounts, transactions, payments, transfers, notifications, and supported banking services.',
        image: '',
        imageAlt: '',
      },
      {
        title: 'Digital Wallets',
        description:
          'Develop secure wallet apps to store payment information, send and receive money, manage transactions, and utilize supported payment methods.',
        image: '',
        imageAlt: '',
      },
      {
        title: 'Personal Finance Management Apps',
        description:
          'Help users keep track of their expenses, organize their budgets, track financial goals, and understand their financial activities with intuitive dashboards and analytics.',
        image: '',
        imageAlt: '',
      },
      {
        title: 'Lending Platforms',
        description:
          'Build platforms that enable borrowers, lenders, financial teams, and administrators to connect through digital loan application and management.',
        image: '',
        imageAlt: '',
      },
      {
        title: 'Investment Platforms',
        description:
          'Create digital investment platforms that include portfolio management, investment tracking, analytics, financial dashboards, and other investment functions.',
        image: '',
        imageAlt: '',
      },
    ],
  },
  customer: {
    title: 'Finance Platform Features',
    description:
      'The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.',
    image: asset('finance-platform-features.webp'),
    imageAlt: 'Finance platform features',
    items: [
      {
        title: 'Customer Onboarding',
        description:
          'Organize registration, required information, identity-verification steps, and account setup for the product onboarding process.',
      },
      {
        title: 'Account and Transaction Access',
        description: 'Provide clear views of supported accounts, balances, transaction history, and service activity.',
      },
      {
        title: 'Payments and Transfers',
        description: 'Connect supported payment actions with transaction status, confirmations, and relevant account records.',
      },
      {
        title: 'Documents and Applications',
        description: 'Help customers submit information and follow the progress of applications or service requests.',
      },
      {
        title: 'Financial Dashboards',
        description: 'Present financial activity and product information through reports suited to the customer permissions and needs.',
      },
    ],
  },
  stakeholders: {
    title: 'Finance Apps and Management Tools',
    description:
      'A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.',
    panels: [
      {
        id: 'financial-operations-panel',
        label: 'Financial Operations Panel',
        intro: 'Capabilities can include:',
        points: [
          'Customer records',
          'Verification workflows',
          'Transaction review',
          'Application processing',
          'Payment reconciliation',
          'Service requests',
          'Operational reporting',
        ],
        image: asset('financial-operations-panel.webp'),
        imageAlt: 'Finance financial operations panel',
      },
      {
        id: 'lending-and-servicing-panel',
        label: 'Lending and Servicing Panel',
        intro: 'Capabilities can include:',
        points: [
          'Loan applications',
          'Document collection',
          'Credit assessment workflows',
          'Approval status',
          'Repayment schedules',
          'Loan servicing',
          'Portfolio reporting',
        ],
        image: asset('lending-and-servicing-panel.webp'),
        imageAlt: 'Finance lending and servicing panel',
      },
      {
        id: 'admin-dashboard',
        label: 'Admin Dashboard',
        intro: 'Capabilities can include:',
        points: [
          'Users and access roles',
          'Platform settings',
          'Content and records',
          'Notifications',
          'Integration settings',
          'Usage analytics',
          'Reports and audit activity',
        ],
        image: asset('admin-dashboard.webp'),
        imageAlt: 'Finance admin dashboard',
      },
    ],
  },
  features: {
    title: 'Finance Features That Matter',
    description:
      'We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your finance platform.',
    items: [
      {
        title: 'Role-Based Experiences',
        description:
          'Give users access to the screens, actions, and records needed for their responsibilities, with clear permissions for shared workflows.',
      },
      {
        title: 'Connected Workflows',
        description:
          'Reduce repeated data entry by connecting related records and activities across the platform and compatible external systems.',
      },
      {
        title: 'Timely Notifications',
        description:
          'Provide relevant status updates, reminders, and exception alerts so users can follow progress and respond to outstanding work.',
      },
      {
        title: 'Search and Information Access',
        description:
          'Help users find the information they need through relevant filters, organized records, and clear summaries.',
      },
      {
        title: 'Operational Visibility',
        description:
          'Bring important activity and status information together in dashboards suited to the people managing the service.',
      },
      {
        title: 'Analytics and Reporting',
        description:
          'Track usage and operational results through reports built around agreed metrics, available data, and business priorities.',
      },
    ],
  },
  integrations: {
    title: 'Finance Integrations',
    paragraphs: [
      'The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.',
      'Depending on the project, integration options include:',
    ],
    items: [
      'Banking systems',
      'Payment gateways',
      'KYC and identity providers',
      'Credit bureaus',
      'Accounting platforms',
      'CRM systems',
      'ERP platforms',
      'Financial data providers',
      'Analytics platforms',
      'Third-party fintech services',
    ],
    closing:
      'We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow.',
  },
  ai: {
    title: 'AI and Analytics for Finance',
    paragraphs: [
      'AI and analytics can help finance teams organize information, understand patterns, and assist selected workflows when suitable data is available.',
      'Potential capabilities, selected according to the use case, include:',
    ],
    items: [
      'Suspicious-activity flagging',
      'Risk-analysis assistance',
      'Customer support assistance',
      'Transaction categorization',
      'Document processing',
      'Financial reporting',
      'Operational trend analysis',
      'Workflow assistance',
    ],
    closing:
      'AI outputs can assist review and investigation. We define validation, access controls, and human oversight for the selected use cases rather than treating automated predictions as final financial decisions.',
  },
  security: {
    title: 'Hire Your Developer',
    paragraphs: [
      'Financial platforms handle sensitive identity, account, transaction, and business data. We plan security controls throughout the architecture, integrations, and development lifecycle.',
      'Controls can include authentication, role-based permissions, encryption, secure APIs, audit trails, and transaction monitoring. Applicable legal and industry requirements are established for the product and jurisdiction during discovery.',
      'The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions.',
    ],
    image: asset('hire-your-developer.webp'),
    imageAlt: 'Hire your finance software developer',
  },
  stack: {
    title: 'Technology Stack',
    description:
      'We select the stack according to platform needs, existing systems, integration constraints, performance requirements, and maintainability.',
    groups: [
      {
        label: 'Mobile',
        items: [{ name: 'Swift' }, { name: 'Kotlin' }, { name: 'Flutter' }, { name: 'React Native' }],
      },
      {
        label: 'Backend',
        items: [{ name: 'Node.js' }, { name: 'Python' }, { name: 'Java' }, { name: '.NET' }],
      },
      {
        label: 'Database',
        items: [{ name: 'PostgreSQL' }, { name: 'MySQL' }, { name: 'MongoDB' }, { name: 'Redis' }],
      },
      {
        label: 'Cloud and DevOps',
        items: [
          { name: 'AWS' },
          { name: 'Google Cloud' },
          { name: 'Microsoft Azure' },
          { name: 'Docker' },
          { name: 'Kubernetes' },
        ],
      },
      {
        label: 'Payments',
        items: [{ name: 'Stripe' }, { name: 'PayPal' }, { name: 'Razorpay' }, { name: 'Square' }],
      },
      {
        label: 'Security',
        items: [{ name: 'JWT' }, { name: 'HTTPS' }, { name: 'REST APIs' }],
      },
    ],
  },
  process: {
    title: 'Our Finance Development Process',
    items: [
      {
        title: 'Strategy and Requirement Analysis',
        description:
          'We review your financial products, customer journeys, transaction flows, and regulatory requirements, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap.',
      },
      {
        title: 'UI/UX Design',
        description:
          'We design clear journeys and interfaces for the platform’s user groups, using prototypes to review key actions, information needs, and access controls.',
      },
      {
        title: 'Development and Integration',
        description:
          'Our team develops the agreed applications, business workflows, backend services, dashboards, and integrations, with reviews throughout implementation.',
      },
      {
        title: 'Testing and Quality Assurance',
        description:
          'We test transaction states, calculations, authorization, application workflows, reconciliation, and audit records, alongside usability, access permissions, performance, and integration behavior before release.',
      },
      {
        title: 'Launch and Deployment',
        description:
          'We prepare the release for the selected environments, validate configuration and data handling, and support deployment of the agreed product scope.',
      },
      {
        title: 'Support and Optimization',
        description:
          'After launch, support can include bug fixes, compatibility updates, security improvements, integration maintenance, performance optimization, and further feature development.',
      },
    ],
  },
  audiences: {
    title: 'Who Can Use Our Finance Solutions?',
    description: 'Our solutions can be adapted for organizations such as:',
    items: [
      'Banks',
      'Fintech Startups',
      'Payment Businesses',
      'Lending Companies',
      'Investment Firms',
      'Wealth Management Firms',
      'Insurance Providers',
      'Financial Service Organizations',
    ],
    closing:
      'The final platform is tailored to your financial products, customer journeys, transaction flows, and regulatory requirements, with features and integrations prioritized for the first release and future growth.',
  },
  why: {
    title: 'Why Choose MyCloudPulse for Finance Development?',
    items: [
      {
        title: 'Business-Focused Development',
        description:
          'We build around your financial products, customer journeys, transaction flows, and regulatory requirements, connecting product decisions to the work your users need to complete.',
      },
      {
        title: 'Scalable Architecture',
        description:
          'We plan for growing usage, additional integrations, and evolving workflows so the product can develop alongside your business.',
      },
      {
        title: 'Complete Development Support',
        description:
          'Our services connect discovery, design, development, testing, deployment, and ongoing improvements within a coordinated product lifecycle.',
      },
      {
        title: 'Integration-Focused Engineering',
        description:
          'We consider the existing systems, data dependencies, and operational constraints that shape a useful finance platform.',
      },
      {
        title: 'Custom User Experiences',
        description:
          'We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks.',
      },
    ],
  },
  close: {
    title: 'Build Your Finance Solution with MyCloudPulse',
    paragraphs: [
      'Whether you are launching a new finance product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements.',
    ],
    primaryCta: 'Talk to Our Finance Development Team',
    secondaryCta: 'Discuss Your Project',
    image: asset('build-your-finance-solution-with-mycloudpulse-cta-2.webp'),
    imageAlt: 'Build Your Finance Solution with MyCloudPulse',
  },
  faqs: [
    {
      q: 'How much does finance development cost?',
      a: 'The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your financial products, customer journeys, transaction flows, and regulatory requirements before preparing an estimate, so the proposed investment reflects the actual work involved.',
    },
    {
      q: 'How long does it take to build a finance platform?',
      a: 'The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation.',
    },
    {
      q: 'Can the solution be customized for our business?',
      a: 'Yes. We can shape the applications, user roles, workflows, and reporting around your financial products, customer journeys, transaction flows, and regulatory requirements. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops.',
    },
    {
      q: 'Can the platform integrate with existing systems?',
      a: 'Yes. We can connect compatible systems through supported APIs and integration methods. Feasibility depends on provider access, data formats, permissions, and the workflows involved. We review these dependencies before committing to the integration scope.',
    },
    {
      q: 'Do you provide post-launch support?',
      a: 'Yes. Support can include maintenance, bug fixes, security updates, compatibility improvements, integration monitoring, performance optimization, and additional features. The scope is agreed around the product’s needs and the systems it depends on.',
    },
  ],
};
