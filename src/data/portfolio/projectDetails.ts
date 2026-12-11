import { addedPortfolioProjects } from '@/data/portfolio/addedCaseStudies';
import { batchPortfolioProjects } from '@/data/portfolio/batchCaseStudies';
import { continuedPortfolioProjects } from '@/data/portfolio/continuedCaseStudies';
import { morePortfolioProjects } from '@/data/portfolio/moreCaseStudies';
import { newPortfolioCaseStudies } from '@/data/portfolio/newPortfolioCaseStudies';

export type ProjectIcon =
  | 'autopay'
  | 'bill'
  | 'subscription'
  | 'mobile'
  | 'wallet'
  | 'payments'
  | 'security'
  | 'accessibility'
  | 'platform'
  | 'api'
  | 'shield'
  | 'website'
  | 'student'
  | 'records'
  | 'faculty'
  | 'accounting'
  | 'roles'
  | 'library'
  | 'institution'
  | 'discover'
  | 'play'
  | 'navigation'
  | 'content'
  | 'brand'
  | 'engagement'
  | 'responsive'
  | 'scale'
  | 'integration'
  | 'performance';

export type ProjectFeature = {
  icon: ProjectIcon;
  title: string;
  description: string;
};

export type ProjectStep = {
  title: string;
  description: string;
};

export type ProjectCaseStudy = {
  slug: string;
  route: string;
  name: string;
  label: string;
  headline: string;
  description: string;
  contribution: string;
  heroCta: string;
  secondaryCta?: string;
  theme: 'fintech' | 'education' | 'entertainment' | 'healthcare' | 'mobility' | 'product';
  logo?: string;
  image?: string;
  deviceFrame?: boolean;
  imageAlt: string;
  overview: {
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  challenge: {
    title: string;
    paragraphs: string[];
    bullets: string[];
  };
  solution: {
    title: string;
    paragraphs: string[];
    bullets: string[];
  };
  features: ProjectFeature[];
  experience: {
    title: string;
    subtitle: string;
    paragraphs: string[];
  };
  journey: ProjectStep[];
  technology: {
    intro: string;
    groups: { title: string; icon: ProjectIcon; items: string[] }[];
    closing: string;
  };
  process: ProjectStep[];
  additionalSections?: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    bullets: string[];
  }[];
  results: {
    title: string;
    paragraphs: string[];
    bullets: string[];
  };
  highlights: { label: string; value: string }[];
  faqs: { q: string; a: string }[];
  finalCta: {
    title: string;
    description: string;
    button: string;
  };
  seo: {
    title: string;
    description: string;
  };
};

export const portfolioDetailProjects: ProjectCaseStudy[] = [
  {
    slug: 'veezpay',
    deviceFrame: false,
    route: '/veezpay',
    name: 'VeezPay',
    label: 'FinTech · Digital Payment Platform',
    headline: 'Simplifying Digital Payments and Recurring Bill Management',
    description:
      'VeezPay is a digital payment platform designed to bring recurring bills, subscriptions, mobile top-ups, and other payment activities together within one convenient digital environment.',
    contribution:
      'MyCloudPulse contributed to the development of VeezPay as a fintech-focused digital product, with an emphasis on convenience, usability, recurring payment management, and mobile accessibility.',
    heroCta: 'Explore Project',
    theme: 'fintech',
    logo: '/images/clients-logos/veezpay-logo.svg',
    image: '/images/portfolio/veezpay/hero-section.webp',
    imageAlt: 'VeezPay digital payment platform for recurring bills, subscriptions, and mobile top-ups',
    overview: {
      title: 'A centralized mobile experience for everyday payments',
      paragraphs: [
        'VeezPay is a mobile-focused digital payment solution created to simplify the way users manage recurring bills, subscriptions, mobile top-ups, and other everyday payment activities.',
        'The platform brings frequently used payment services into one digital environment, allowing users to manage regular financial responsibilities without having to rely on separate platforms for each activity.',
        'The solution is designed for users who regularly manage multiple bills, subscriptions, recurring expenses, payment methods, and mobile top-ups.',
      ],
      facts: [
        { label: 'Industry', value: 'FinTech' },
        { label: 'Product Type', value: 'Digital Payment Platform / Mobile App' },
        { label: 'Focus', value: 'Payments, Recurring Bills, Subscriptions & Mobile Top-Ups' },
      ],
    },
    challenge: {
      title: 'Bringing fragmented payment responsibilities into one place',
      paragraphs: [
        'Managing recurring financial responsibilities can become difficult when different bills, subscriptions, payment methods, and mobile top-ups need to be handled separately.',
        'Users may need to remember multiple payment activities, manage recurring expenses across different services, and repeatedly perform payments that occur on a regular basis. This can make everyday payment management less organized and less convenient.',
        'The project therefore required a digital solution that could bring frequently used payment activities together within one accessible platform.',
      ],
      bullets: [
        'Bringing recurring bills into one environment',
        'Simplifying subscription payment management',
        'Supporting automatic payments',
        'Providing multiple payment methods',
        'Making mobile top-ups accessible from the same platform',
        'Creating a convenient mobile payment experience',
        'Supporting secure financial transactions',
        'Organizing recurring payment activities for users',
      ],
    },
    solution: {
      title: 'A connected platform for recurring and frequently used payments',
      paragraphs: [
        'MyCloudPulse contributed to the development of VeezPay as a centralized digital payment platform focused on recurring payment management and everyday financial activities.',
        'The solution combines recurring bills, subscriptions, automatic payments, payment methods, and mobile top-ups within one mobile-accessible environment.',
        'Instead of treating each payment activity as a separate process, VeezPay provides users with a single platform through which they can manage applicable recurring payments and frequently used payment services.',
      ],
      bullets: [
        'Managing recurring bills',
        'Managing subscriptions',
        'Setting up applicable automatic payments',
        'Adding and managing payment methods',
        'Performing mobile top-ups',
        'Accessing payment services through mobile devices',
        'Managing recurring payment activities in an organized way',
      ],
    },
    features: [
      {
        icon: 'autopay',
        title: 'Automatic Payments',
        description:
          'Supports automatic payments for applicable recurring subscriptions and other recurring payment requirements, reducing the need to manually handle every recurring transaction.',
      },
      {
        icon: 'bill',
        title: 'Recurring Bill Management',
        description:
          'Users can manage recurring bills through a centralized digital environment for a more organized way to handle regular payment obligations.',
      },
      {
        icon: 'subscription',
        title: 'Subscription Management',
        description:
          'Users can manage recurring subscription expenses and automatic payments for applicable subscriptions.',
      },
      {
        icon: 'mobile',
        title: 'Mobile Top-Ups',
        description:
          'Users can add airtime to their mobile phones directly through the platform alongside other payment services.',
      },
      {
        icon: 'wallet',
        title: 'Payment Method Management',
        description:
          'Users can add and manage available payment methods according to their transaction requirements.',
      },
      {
        icon: 'payments',
        title: 'Multiple Payment Options',
        description:
          'Bank transfers and mobile money are among the available payment methods, giving users flexibility when completing transactions.',
      },
      {
        icon: 'security',
        title: 'Secure Transactions',
        description:
          'Security measures protect customer information and support secure financial transactions throughout the platform.',
      },
      {
        icon: 'accessibility',
        title: 'Mobile Accessibility',
        description:
          'VeezPay is designed for mobile use, with the supplied project information stating availability across iOS and Android.',
      },
    ],
    experience: {
      title: 'A Centralized Payment Experience',
      subtitle: 'Frequently used payment activities should be accessible from one place.',
      paragraphs: [
        'The mobile-focused experience brings recurring bills, subscriptions, payment methods, automatic payments, and mobile top-ups into a connected environment.',
        'This reduces the need for users to move between different platforms when managing their regular payment responsibilities. The design approach focuses on convenience, accessibility, and reducing unnecessary complexity in everyday payment management.',
      ],
    },
    journey: [
      { title: 'Create an Account', description: 'Users create an account and set up their profile within the platform.' },
      { title: 'Add a Payment Method', description: 'Users can add and manage an available payment method.' },
      { title: 'Manage Bills & Subscriptions', description: 'Users can add or manage recurring bills and subscriptions.' },
      {
        title: 'Make or Schedule Payments',
        description: 'Users can make payments when required or configure automatic payments for applicable recurring requirements.',
      },
      { title: 'Manage Mobile Top-Ups', description: 'Users can add airtime to their mobile phones through the application.' },
      {
        title: 'Track Payment Activities',
        description: 'Users can manage their recurring payment activities through the centralized platform.',
      },
    ],
    technology: {
      intro: 'VeezPay uses a focused stack for secure digital payments, recurring bills, and mobile top-ups.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js'] },
        { title: 'Database', icon: 'records', items: ['PostgreSQL'] },
        { title: 'Payments & Security', icon: 'payments', items: ['Razorpay', 'JWT'] },
      ],
      closing: 'The technology architecture was focused on providing a reliable foundation for payment functionality while supporting a convenient mobile experience.',
    },
    process: [
      {
        title: 'Discovery & Requirements',
        description: 'Requirements centered around recurring bills, subscriptions, payment methods, mobile top-ups, and everyday payment management.',
      },
      {
        title: 'Strategy & Planning',
        description: 'The solution was structured around bringing frequently used payment activities into one centralized digital environment.',
      },
      {
        title: 'UI/UX Design',
        description: 'The experience was planned around mobile accessibility, convenience, and straightforward recurring payment management.',
      },
      {
        title: 'Development',
        description: 'Functionality covered payment processing, recurring payments, subscriptions, payment methods, mobile top-ups, and related services.',
      },
      {
        title: 'Testing & Quality Assurance',
        description: 'The approach considered reliability, secure transaction handling, authentication, and payment-workflow usability.',
      },
      {
        title: 'Deployment & Launch',
        description: 'The product was developed as a mobile-accessible solution stated to be available for iOS and Android.',
      },
      {
        title: 'Support & Optimization',
        description: 'The structure supports continued improvement of payment functionality, workflows, mobile usability, and related services.',
      },
    ],
    results: {
      title: 'A more organized approach to recurring payment activities',
      paragraphs: [
        'VeezPay brings multiple payment-related activities together within one centralized mobile-focused platform.',
        'By combining these functions within one platform, VeezPay addresses the need for a more convenient way to manage regular payment responsibilities.',
        'No specific numerical performance results were provided in the project source, so no percentage-based or numerical business impact has been added.',
      ],
      bullets: [
        'A centralized payment experience',
        'Easier recurring bill management',
        'Subscription payment management',
        'Automatic payment support',
        'Multiple payment options',
        'Mobile top-up functionality',
        'Mobile accessibility',
      ],
    },
    highlights: [
      { label: 'Project', value: 'VeezPay' },
      { label: 'Industry', value: 'FinTech' },
      { label: 'Product Type', value: 'Digital Payment Platform / Mobile App' },
      { label: 'Target Users', value: 'Users managing recurring payments and everyday financial activities' },
      { label: 'Core Function', value: 'Recurring Payment & Bill Management' },
      { label: 'Key Services', value: 'Bills, Subscriptions, Payments & Mobile Top-Ups' },
      { label: 'Payment Options', value: 'Bank Transfers, Mobile Money & Available Payment Methods' },
      { label: 'Platforms', value: 'iOS & Android' },
      { label: 'Focus', value: 'Convenience, Usability, Security & Payment Management' },
    ],
    faqs: [
      {
        q: 'What is VeezPay?',
        a: 'VeezPay is a digital payment platform designed to help users manage recurring bills, subscriptions, payments, and mobile top-ups from one centralized environment.',
      },
      {
        q: 'What is the main objective of VeezPay?',
        a: 'The main objective is to simplify recurring and frequently used payment activities by bringing them together within one convenient digital platform.',
      },
      {
        q: 'What payment activities does VeezPay support?',
        a: 'The platform supports recurring bills, subscription payments, automatic payments, payment method management, and mobile top-ups.',
      },
      {
        q: 'Can users manage recurring subscriptions?',
        a: 'Yes. VeezPay provides subscription management and supports automatic payments for applicable recurring subscriptions.',
      },
      {
        q: 'Does VeezPay support automatic payments?',
        a: 'Yes. Users can set up automatic payments for applicable recurring subscriptions and payment requirements.',
      },
      {
        q: 'Can users perform mobile top-ups?',
        a: 'Yes. VeezPay allows users to add airtime to their mobile phones through the platform.',
      },
      {
        q: 'What payment methods are supported?',
        a: 'The supplied project information identifies bank transfers and mobile money among the available payment methods.',
      },
      {
        q: 'Is VeezPay available on mobile devices?',
        a: 'Yes. The supplied project information states that the application is available on iOS and Android.',
      },
      {
        q: 'Who is VeezPay designed for?',
        a: 'VeezPay is designed for users who regularly manage recurring bills, subscriptions, mobile top-ups, and other everyday payment activities.',
      },
    ],
    finalCta: {
      title: 'Have a Similar FinTech Product in Mind?',
      description: "Let's turn your payment platform idea into a convenient and scalable digital solution.",
      button: 'Start Your Project',
    },
    seo: {
      title: 'VeezPay Digital Payment Platform Case Study',
      description:
        'Explore how MyCloudPulse contributed to VeezPay, a mobile-focused digital platform for recurring bills, subscriptions, payments, and mobile top-ups.',
    },
  },
  {
    slug: 'bhagwant-university',
    deviceFrame: false,
    route: '/bhagwant-university',
    name: 'Bhagwant University',
    label: 'Education · University Website & ERP',
    headline: 'A Complete Digital Platform & ERP for University Management',
    description:
      'Bhagwant University is an integrated digital platform and ERP system designed to bring academic, administrative, financial, faculty, student, and library operations together within one centralized environment.',
    contribution:
      'The solution combines a public-facing university website with an internal ERP structure tailored around institutional requirements and dedicated departmental modules.',
    heroCta: 'Explore Project',
    theme: 'education',
    logo: '/images/portfolio-logos/bhagwant-university-logo.webp',
    image: '/images/portfolio/bhagwant-university/hero-section.webp',
    imageAlt: 'Bhagwant University website and centralized ERP dashboard experience',
    overview: {
      title: 'One digital environment for university operations',
      paragraphs: [
        'Bhagwant University is a combined university website and ERP solution developed to provide the institution with a centralized digital environment for managing important academic and administrative activities.',
        'The platform brings together student registration, academic records, faculty management, accounting, role management, and library management within a structured ERP system. At the same time, the university website provides the institution with its public-facing digital presence.',
        'The solution supports administrators, students, faculty members, academic staff, finance teams, library departments, and other institutional users with defined responsibilities.',
      ],
      facts: [
        { label: 'Industry', value: 'Education' },
        { label: 'Product Type', value: 'University Website & ERP System' },
        { label: 'Focus', value: 'Student Management, Academic Records, Faculty, Accounting & Library Management' },
      ],
    },
    challenge: {
      title: 'Connecting departments without fragmenting university information',
      paragraphs: [
        'Universities manage information across multiple departments and user groups, including students, faculty, administration, academics, finance, and libraries. Completely separate processes can make institutional information difficult to organize and maintain.',
        'Bhagwant University required a solution that could bring important university functions together while allowing individual departments and users to work with information relevant to their responsibilities.',
        'The project therefore required a customized digital platform rather than isolated systems for individual university activities.',
      ],
      bullets: [
        'Centralizing university information',
        'Managing student registration',
        'Organizing academic records',
        'Managing faculty information',
        'Supporting accounting activities',
        'Organizing users and their roles',
        'Managing library resources and inventory',
        'Maintaining a public-facing university website',
        'Connecting departmental functions within one ERP environment',
      ],
    },
    solution: {
      title: 'A connected website and ERP tailored to institutional needs',
      paragraphs: [
        "MyCloudPulse contributed to the development of a combined university website and ERP platform designed around Bhagwant University's operational requirements.",
        "The solution connects the institution's public-facing website with an internal ERP structure supporting academic, administrative, financial, faculty, student, and library functions.",
        'Dedicated modules keep different institutional areas within one broader centralized environment, allowing each user group to access relevant functionality without separating every department into its own digital system.',
      ],
      bullets: [
        'University website',
        'User and role management',
        'Student registration',
        'Academic records',
        'Faculty management',
        'Accounting management',
        'Library management',
        'Centralized institutional information',
        'Department-specific functionality',
        'Connected ERP environment',
      ],
    },
    features: [
      { icon: 'website', title: 'University Website', description: 'A public-facing online presence connected to the broader university technology ecosystem.' },
      { icon: 'student', title: 'Student Registration', description: 'A centralized environment for recording and maintaining student registration information.' },
      { icon: 'records', title: 'Academic Records', description: 'Academic information management, including grades and course scheduling, within the centralized ERP.' },
      { icon: 'faculty', title: 'Faculty Management', description: 'Dedicated management of faculty information, including information related to faculty performance.' },
      { icon: 'accounting', title: 'Accounting Management', description: 'A focused environment for university financial information and accounting-related activities.' },
      { icon: 'roles', title: 'Role Management', description: 'Structured user access organized around responsibilities and access requirements across university operations.' },
      { icon: 'library', title: 'Library Management', description: 'Library resources, inventory, and access-related information within the centralized university ecosystem.' },
      { icon: 'institution', title: 'Centralized Institutional Information', description: 'Connected university functions and operational processes organized within one broader ERP structure.' },
    ],
    experience: {
      title: 'A Centralized Experience for Different Users',
      subtitle: 'Structured access for different responsibilities across the institution.',
      paragraphs: [
        "Bhagwant University's solution brings administrators, students, faculty members, academic staff, finance teams, library departments, and other institutional users into the same broader digital environment.",
        'Each area is organized around functionality relevant to its users. The experience centers on organization, role-based access, and easier management of information across multiple university departments.',
      ],
    },
    journey: [
      { title: 'Access the Platform', description: 'Users enter the public website or ERP environment according to their role and responsibilities.' },
      { title: 'Work in a Dedicated Module', description: 'Each institutional group accesses the functions and information relevant to its work.' },
      { title: 'Manage University Information', description: 'Student, academic, faculty, finance, role, and library information stays structured within the ERP.' },
      { title: 'Maintain Connected Operations', description: 'Departmental activity remains part of the broader centralized university environment.' },
    ],
    technology: {
      intro: 'Bhagwant University runs on a stack built for institutional websites and ERP modules.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js', 'Express.js'] },
        { title: 'Database', icon: 'records', items: ['MySQL'] },
        { title: 'Platform', icon: 'institution', items: ['REST APIs'] },
      ],
      closing: 'The development approach focused on connecting these functions through a broader ERP structure designed around the operational requirements of the university.',
    },
    process: [
      { title: 'Discovery & Requirements', description: "Requirements focused on managing the university's academic, administrative, financial, faculty, student, and library functions centrally." },
      { title: 'Strategy & Planning', description: 'The ERP architecture gave departments dedicated functionality while keeping them part of the broader system.' },
      { title: 'UI/UX Design', description: 'The experience was organized around different user groups, responsibilities, and structured information access.' },
      { title: 'Development', description: 'The website and ERP modules covered registration, records, faculty, accounting, roles, and library management.' },
      { title: 'Testing & Quality Assurance', description: 'Testing considered module interaction, user roles, departmental functions, and centralized information.' },
      { title: 'Deployment & Launch', description: 'The completed solution provides both a public website and an internal ERP environment.' },
      { title: 'Support & Optimization', description: 'The modular structure supports continued improvement as institutional requirements evolve.' },
    ],
    results: {
      title: 'A structured digital foundation for university management',
      paragraphs: [
        'The Bhagwant University platform brings essential academic and administrative functions together within one centralized digital environment.',
        'By connecting these areas within one system, the platform provides a structured digital foundation for managing university operations.',
        'No specific numerical performance results were provided in the source content, so no percentage-based or numerical results have been added.',
      ],
      bullets: [
        'Centralized university management',
        'Organized institutional information',
        'Structured role management',
        'Connected departmental operations',
        'Student registration and academic records management',
        'Faculty and accounting management',
        'Library management',
        'Integrated website and ERP functionality',
      ],
    },
    highlights: [
      { label: 'Project', value: 'Bhagwant University' },
      { label: 'Industry', value: 'Education' },
      { label: 'Product Type', value: 'University Website & ERP System' },
      { label: 'Users', value: 'Administrators, Students, Faculty, Academic Staff & Departments' },
      { label: 'Core Function', value: 'University & Institutional Management' },
      { label: 'Key Modules', value: 'Student, Academic, Faculty, Accounting, Role & Library Management' },
      { label: 'Platform', value: 'Web / ERP Environment' },
      { label: 'Focus', value: 'Centralized Information & University Operations' },
    ],
    faqs: [
      { q: 'What is the Bhagwant University digital platform?', a: 'It is a combined university website and ERP system designed to support academic, administrative, financial, faculty, student, and library operations.' },
      { q: 'What is the main objective of the platform?', a: 'The main objective is to bring important university functions together within one centralized digital environment.' },
      { q: 'Who can use the platform?', a: 'The platform supports administrators, students, faculty members, academic staff, finance teams, library departments, and other institutional users according to their responsibilities.' },
      { q: 'What student management functionality is included?', a: 'The platform includes student registration management and a centralized environment for maintaining student-related information.' },
      { q: 'Does the platform support academic records?', a: 'Yes. The ERP supports academic information management, including grades and course scheduling.' },
      { q: 'What does the faculty management module support?', a: 'It provides a structured environment for maintaining faculty information and information related to faculty performance.' },
      { q: 'Does the ERP include accounting management?', a: 'Yes. Accounting functionality is included within the broader ERP structure for managing financial and accounting-related information.' },
      { q: 'Does the platform include library management?', a: 'Yes. The library management module supports the organization of library resources, inventory, and access-related information.' },
      { q: 'Does Bhagwant University have a public-facing website?', a: 'Yes. The solution combines a public-facing university website with the internal ERP environment.' },
      { q: 'Why combine the website and ERP?', a: 'Combining them creates a broader digital ecosystem for the public online presence and important internal academic and administrative functions.' },
    ],
    finalCta: {
      title: 'Have a Similar Education ERP in Mind?',
      description: "Let's build a customized digital platform around your institution's academic and administrative requirements.",
      button: 'Launch Your Project',
    },
    seo: {
      title: 'Bhagwant University Website & ERP Case Study',
      description: 'Explore the Bhagwant University website and ERP platform for centralized academic, administrative, financial, faculty, student, and library operations.',
    },
  },
  {
    slug: 'boomflix',
    route: '/boomFlix',
    name: 'BoomFlix',
    label: 'Entertainment & Media · Digital Content Platform',
    headline: 'A Digital Entertainment Platform for Content Discovery & Engagement',
    description:
      'BoomFlix is a customized digital entertainment platform designed to connect users with digital content through a modern, accessible experience.',
    contribution:
      'The platform brings content discovery, organized presentation, convenient navigation, and user engagement together within one branded entertainment environment.',
    heroCta: 'Explore Project',
    theme: 'entertainment',
    logo: '/images/portfolio-logos/boomflix-logo.webp',
    image: '/images/portfolio/boomflix/hero-section.webp',
    imageAlt: 'BoomFlix OTT streaming platform project summary on desktop and mobile',
    overview: {
      title: 'A dedicated environment for discovering digital entertainment',
      paragraphs: [
        'BoomFlix is a digital entertainment platform developed for content-driven businesses that want to provide their audiences with a dedicated environment for discovering and accessing digital content.',
        'The platform brings content presentation, content discovery, organized navigation, and user engagement together within one unified digital experience.',
        'It helps businesses present entertainment offerings in a structured way while giving users a convenient environment for browsing and discovering content.',
      ],
      facts: [
        { label: 'Industry', value: 'Entertainment & Media' },
        { label: 'Product Type', value: 'Digital Entertainment Platform' },
        { label: 'Focus', value: 'Digital Content, Entertainment, User Engagement & Content Discovery' },
      ],
    },
    challenge: {
      title: 'Making entertainment content easier to find and explore',
      paragraphs: [
        'Digital entertainment platforms need to make content easy to discover while keeping the overall browsing experience simple and accessible.',
        'Simply presenting entertainment offerings is not enough. Users need a clear way to move through available content, identify offerings that interest them, and continue exploring the platform.',
      ],
      bullets: [
        'Present entertainment content in an organized way',
        'Improve content discoverability',
        'Provide straightforward navigation',
        'Create a dedicated branded digital experience',
        'Support convenient content access',
        'Encourage continued user engagement',
        'Adapt to changing content and audience requirements',
      ],
    },
    solution: {
      title: 'Content discovery and engagement in one connected experience',
      paragraphs: [
        'MyCloudPulse developed BoomFlix as a customized digital entertainment solution centered around content discovery and user engagement.',
        'The platform creates a dedicated environment where entertainment content can be organized and presented through an accessible interface, bringing content presentation and user interaction together.',
        'Development focused on a user-friendly interface, structured navigation, convenient access, and an experience that encourages continued exploration.',
        'The solution gives businesses a branded digital space where entertainment offerings can be presented consistently to their audiences.',
      ],
      bullets: [
        'Organized entertainment content',
        'Structured content discovery',
        'Straightforward navigation',
        'Convenient content access',
        'Branded platform experience',
        'Continued user engagement',
        'Responsive and scalable foundation',
      ],
    },
    features: [
      { icon: 'discover', title: 'Content Discovery', description: 'A structured environment for exploring available entertainment and identifying offerings that match user interests.' },
      { icon: 'play', title: 'Digital Content Experience', description: 'Convenient digital content access and interaction keep entertainment at the center of the experience.' },
      { icon: 'navigation', title: 'User-Friendly Navigation', description: 'Clear navigation lets users explore available offerings without unnecessary complexity.' },
      { icon: 'content', title: 'Content Organization', description: 'Organized presentation makes it easier to browse different entertainment content options.' },
      { icon: 'brand', title: 'Branded Digital Platform', description: 'A dedicated environment for presenting entertainment content through a unified brand experience.' },
      { icon: 'engagement', title: 'User Engagement', description: 'The platform encourages users to keep exploring and interacting with available entertainment.' },
      { icon: 'responsive', title: 'Responsive User Interface', description: 'A responsive interface provides a convenient experience across supported user environments.' },
      { icon: 'scale', title: 'Platform Scalability', description: 'A scalable foundation supports changing content requirements, evolving audiences, and digital growth.' },
      { icon: 'integration', title: 'Content-Related Service Integration', description: 'The platform supports integration with content-related services in the broader entertainment environment.' },
      { icon: 'performance', title: 'Performance-Focused Development', description: 'Development considered performance, usability, accessibility, and a convenient content-focused experience.' },
    ],
    experience: {
      title: 'An Experience Built Around Content Discovery',
      subtitle: 'Entertainment stays central while browsing remains simple and accessible.',
      paragraphs: [
        'Users can enter the platform, browse available offerings, explore different entertainment content, and access the content they are interested in.',
        'Organized content presentation and accessible navigation support a simple journey from browsing available offerings to discovering and accessing selected content.',
      ],
    },
    journey: [
      { title: 'Access the BoomFlix Platform', description: 'Users enter the dedicated digital entertainment environment.' },
      { title: 'Browse Available Content', description: 'Users navigate through entertainment offerings presented on the platform.' },
      { title: 'Discover Desired Content', description: 'The organized experience helps users identify entertainment that matches their interests.' },
      { title: 'Access Selected Content', description: 'Users access the content they choose to explore.' },
      { title: 'Continue Exploring', description: 'Users continue browsing and discovering other entertainment offerings.' },
    ],
    technology: {
      intro: 'BoomFlix uses technologies suited to content discovery, streaming delivery, and multi-device playback.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js'] },
        { title: 'Database', icon: 'records', items: ['MongoDB'] },
        { title: 'Media & Delivery', icon: 'play', items: ['AWS S3', 'CloudFront'] },
      ],
      closing: 'The technical approach focused on an accessible and adaptable digital entertainment environment capable of supporting evolving content and audience requirements.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Requirements centered on digital entertainment, discovery, engagement, accessibility, and content-driven businesses.' },
      { title: 'Strategy & Planning', description: 'The structure prioritized organized content, straightforward navigation, convenient access, and a branded experience.' },
      { title: 'UI/UX Design', description: 'The design kept digital content central while making browsing and discovery simple and accessible.' },
      { title: 'Development', description: 'Development covered content, navigation, engagement, responsiveness, scalability, and integration requirements.' },
      { title: 'Testing & Quality Assurance', description: 'Evaluation focused on usability, navigation, accessibility, responsiveness, and platform performance.' },
      { title: 'Deployment & Launch', description: 'The solution was prepared as a dedicated platform for presenting and accessing entertainment content.' },
      { title: 'Support & Optimization', description: 'The scalable foundation supports changing content, audience needs, and future business requirements.' },
    ],
    results: {
      title: 'One unified platform for content discovery and engagement',
      paragraphs: [
        'BoomFlix brings digital content discovery, organized presentation, intuitive navigation, and user engagement together within one unified entertainment platform.',
        'For users, it provides a structured environment to browse, discover, access, and continue exploring entertainment content. For businesses, it creates a dedicated digital connection between their offerings and audiences.',
        'No specific numerical business metrics or performance figures were provided, so no unsupported results or statistics have been added.',
      ],
      bullets: [
        'A dedicated digital entertainment environment',
        'Organized content presentation',
        'Improved content discoverability',
        'User-friendly navigation',
        'A branded digital experience',
        'Convenient content access',
        'A foundation for continued engagement',
        'A scalable platform structure',
      ],
    },
    highlights: [
      { label: 'Project', value: 'BoomFlix' },
      { label: 'Industry', value: 'Entertainment & Media' },
      { label: 'Product Type', value: 'Digital Entertainment Platform' },
      { label: 'Core Focus', value: 'Content Discovery & Engagement' },
      { label: 'Users', value: 'Content-driven businesses & audiences' },
      { label: 'Platform Focus', value: 'Digital Content, Navigation & User Engagement' },
    ],
    faqs: [
      { q: 'What is BoomFlix?', a: 'BoomFlix is a digital entertainment platform designed to provide users with a convenient environment for discovering and accessing digital content.' },
      { q: 'What is the main focus of BoomFlix?', a: 'The platform focuses on digital content, entertainment, content discovery, user engagement, organized presentation, and convenient navigation.' },
      { q: 'Who is BoomFlix designed for?', a: 'BoomFlix is designed for content-driven businesses that want to present entertainment offerings through a dedicated digital platform and connect them with their audiences.' },
      { q: 'What does BoomFlix provide for users?', a: 'It provides an organized environment where users can browse content, discover desired offerings, access selected content, and continue exploring.' },
      { q: 'Is content discovery a major part of BoomFlix?', a: 'Yes. Content discovery is one of the central aspects of the BoomFlix user experience.' },
      { q: 'How does BoomFlix support businesses?', a: 'It gives businesses a dedicated branded environment for presenting entertainment offerings and connecting them with audiences.' },
      { q: 'Does BoomFlix support user engagement?', a: 'Yes. Organized content and accessible navigation encourage users to explore and continue interacting with available entertainment.' },
      { q: 'Can BoomFlix adapt to changing content requirements?', a: 'The supplied project information describes a scalable foundation designed to support changing content, evolving audiences, and future business needs.' },
    ],
    finalCta: {
      title: 'Have a Digital Entertainment Platform in Mind?',
      description: 'Build a customized digital experience that makes content easier to discover, access, and engage with.',
      button: 'Start Your Project',
    },
    seo: {
      title: 'BoomFlix Digital Entertainment Platform Case Study',
      description: 'Explore BoomFlix, a customized digital entertainment platform for organized content discovery, accessible navigation, and user engagement.',
    },
  },
  {
    slug: 'caresyspro',
    deviceFrame: false,
    route: '/caresyspro',
    name: 'CareSysPro',
    label: 'Healthcare · Healthcare Management Platform',
    headline: 'A Connected Digital Healthcare Management Platform',
    description:
      'CareSysPro is a customized healthcare technology solution designed to organize healthcare services, information, user interactions, and administrative activities within one connected digital environment.',
    contribution:
      'The platform brings important healthcare functions together to create a more organized approach to healthcare management while providing convenient access to relevant services and information.',
    heroCta: 'Explore Project',
    theme: 'healthcare',
    logo: '/images/clients-logos/caresys-logo.webp',
    image: '/images/portfolio/caresyspro/hero-section.webp',
    imageAlt: 'CareSysPro connected digital healthcare management platform',
    overview: {
      title: 'One centralized environment for connected healthcare',
      paragraphs: [
        'CareSysPro is a healthcare management platform designed to bring healthcare services, information, user interactions, and administrative activities together within one centralized digital environment.',
        'The solution provides a structured foundation for managing healthcare-related activities and accessing relevant services and information.',
        'Rather than treating services, information, users, and administration as separate digital processes, CareSysPro connects these areas within a common platform.',
      ],
      facts: [
        { label: 'Industry', value: 'Healthcare' },
        { label: 'Product Type', value: 'Healthcare Management Platform' },
        { label: 'Focus', value: 'Digital Healthcare, Patient Services, Healthcare Management & Connected Experiences' },
      ],
    },
    challenge: {
      title: 'Connecting fragmented healthcare activities',
      paragraphs: [
        'Healthcare organizations manage multiple activities involving users, healthcare services, information, and administrative operations.',
        'When these activities are handled through disconnected processes, healthcare management becomes more difficult to organize and the digital experience becomes less consistent.',
        'The objective was to create a connected approach while keeping the experience accessible and organized.',
      ],
      bullets: [
        'Organize healthcare-related services',
        'Manage relevant healthcare information',
        'Support different users and their roles',
        'Provide convenient access to healthcare-related functions',
        'Centralize administrative activities',
        'Connect different healthcare workflows',
        'Provide a scalable foundation for evolving requirements',
      ],
    },
    solution: {
      title: 'Healthcare services, information, and operations in one platform',
      paragraphs: [
        'MyCloudPulse developed CareSysPro as a customized digital healthcare solution that brings services, information, users, and administrative activities together.',
        'The centralized environment helps healthcare organizations organize activities while giving users a more convenient way to interact with relevant services and information.',
        'By connecting these functions, CareSysPro establishes a unified digital foundation for more organized healthcare workflows.',
      ],
      bullets: [
        'Healthcare service management',
        'User management',
        'Healthcare information management',
        'Digital patient experience',
        'Administrative management',
        'Connected workflows',
        'Scalable digital healthcare capabilities',
      ],
    },
    features: [
      { icon: 'platform', title: 'Healthcare Service Management', description: 'An integrated environment for organizing healthcare-related activities and services within one platform.' },
      { icon: 'roles', title: 'User Management', description: 'Different users can interact with the system according to their respective requirements and roles.' },
      { icon: 'records', title: 'Healthcare Information Management', description: 'A structured environment makes relevant healthcare information easier to organize, access, and manage.' },
      { icon: 'mobile', title: 'Digital Patient Experience', description: 'Users can interact with healthcare-related services and functions through an accessible digital platform.' },
      { icon: 'accounting', title: 'Administrative Management', description: 'Healthcare organizations can organize relevant administrative activities and operational requirements centrally.' },
      { icon: 'integration', title: 'Connected Workflows', description: 'Services, users, information, and administration work together within the same digital environment.' },
      { icon: 'responsive', title: 'Responsive Digital Interactions', description: 'Accessible, responsive interactions are designed around the needs of healthcare users.' },
      { icon: 'scale', title: 'Scalable Application Foundation', description: 'The foundation supports changing healthcare requirements and additional digital capabilities.' },
    ],
    experience: {
      title: 'A More Organized Digital Healthcare Journey',
      subtitle: 'Straightforward interaction, organized information, and connected care.',
      paragraphs: [
        'CareSysPro is designed around making healthcare interactions more organized and accessible.',
        'Users can access healthcare-related information and services, while organizations manage relevant activities within the same connected environment.',
        'The experience focuses on clear interaction, organized information, and convenient access to healthcare-related functions.',
      ],
    },
    journey: [
      { title: 'Access the Platform', description: 'Users enter the CareSysPro environment and begin their required healthcare-related activity.' },
      { title: 'Manage Relevant Information', description: 'Relevant user and healthcare information can be managed within the platform.' },
      { title: 'Access Healthcare Services', description: 'Users interact with healthcare services and functions made available through the platform.' },
      { title: 'Manage Healthcare Activities', description: 'Organizations use the centralized environment to organize relevant activities.' },
      { title: 'Coordinate Information', description: 'Healthcare information stays structured and connected with services and activities.' },
      { title: 'Continue the Digital Journey', description: 'The scalable foundation supports evolving requirements and additional capabilities.' },
    ],
    technology: {
      intro: 'CareSysPro is built with technologies suited to healthcare operations, records, and secure access.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js'] },
        { title: 'Database', icon: 'records', items: ['PostgreSQL'] },
        { title: 'Security', icon: 'shield', items: ['JWT', 'HTTPS'] },
      ],
      closing: 'The development approach focused on a flexible healthcare platform capable of supporting the operational and digital requirements of healthcare organizations.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Requirements focused on healthcare services, information management, user interactions, administration, and connected workflows.' },
      { title: 'Strategy & Planning', description: 'The structure was planned as a centralized environment capable of bringing healthcare functions together.' },
      { title: 'UI/UX Design', description: 'The experience supports straightforward interaction, organized information, accessibility, and convenient service access.' },
      { title: 'Development', description: 'Development covered service, user, information, administrative, and connected workflow management.' },
      { title: 'Testing & Quality Assurance', description: 'Evaluation considered usability, accessibility, responsiveness, information handling, reliability, and performance.' },
      { title: 'Deployment & Launch', description: 'The completed solution was prepared as a connected environment for healthcare organizations and their users.' },
      { title: 'Support & Optimization', description: 'The scalable foundation can adapt to changing healthcare requirements and future capabilities.' },
    ],
    results: {
      title: 'A connected foundation for healthcare management',
      paragraphs: [
        'CareSysPro brings healthcare services, information, user interactions, and administrative activities together within one connected digital environment.',
        'Users gain a more organized way to access healthcare information and services, while organizations gain a structured foundation for managing activities and coordinating operations.',
        'No specific numerical performance or business metrics were provided, so no unsupported statistics have been added.',
      ],
      bullets: [
        'A centralized healthcare management environment',
        'Organized healthcare information',
        'Connected healthcare workflows',
        'User management capabilities',
        'Digital healthcare service access',
        'Centralized administrative activities',
        'A more consistent digital user experience',
        'A scalable foundation for future requirements',
      ],
    },
    highlights: [
      { label: 'Project', value: 'CareSysPro' },
      { label: 'Industry', value: 'Healthcare' },
      { label: 'Product Type', value: 'Healthcare Management Platform' },
      { label: 'Core Focus', value: 'Digital Healthcare & Connected Care' },
      { label: 'Users', value: 'Healthcare Organizations & Users' },
      { label: 'Key Capabilities', value: 'Service Management, User Management, Information & Administration' },
    ],
    faqs: [
      { q: 'What is CareSysPro?', a: 'CareSysPro is a healthcare management platform designed to organize healthcare services, information, user interactions, and administrative activities within a connected digital environment.' },
      { q: 'What type of solution is CareSysPro?', a: 'It is a customized healthcare technology solution focused on digital healthcare management, patient services, healthcare information, and connected experiences.' },
      { q: 'What are the main capabilities of CareSysPro?', a: 'The platform focuses on healthcare service management, user management, information management, digital patient experience, administration, and connected workflows.' },
      { q: 'How does CareSysPro support healthcare organizations?', a: 'It provides a centralized environment for organizing activities, managing information, supporting users, and coordinating administrative functions.' },
      { q: 'Is CareSysPro designed around user experience?', a: 'Yes. The platform focuses on convenient access, organized information, straightforward interaction, and a consistent digital healthcare journey.' },
      { q: 'Does CareSysPro support healthcare information management?', a: 'Yes. It provides a structured environment for organizing and accessing relevant healthcare information.' },
      { q: 'Can CareSysPro support administrative activities?', a: 'Yes. The platform helps healthcare organizations organize relevant administrative and operational activities.' },
      { q: 'Can the platform support evolving healthcare requirements?', a: 'CareSysPro has a scalable foundation that can adapt to changing digital requirements and additional healthcare capabilities.' },
    ],
    finalCta: {
      title: 'Have a Custom Healthcare Solution in Mind?',
      description: 'Build a connected digital healthcare platform that brings services, information, users, and management together.',
      button: 'Start Your Project',
    },
    seo: {
      title: 'CareSysPro Healthcare Management Platform Case Study',
      description: 'Explore CareSysPro, a connected healthcare management platform for services, information, users, administration, and digital patient experiences.',
    },
  },
  {
    slug: 'payloop',
    deviceFrame: false,
    route: '/payloop',
    name: 'Payloop',
    label: 'FinTech · Cashback & Loyalty Platform',
    headline: 'A Cashback & Loyalty Platform for Reward-Driven Customer Engagement',
    description:
      'Payloop connects customer transactions with cashback rewards, loyalty points, QR-based payment interactions, and reward tracking within one digital environment.',
    contribution:
      'The platform helps businesses create direct loyalty experiences around everyday transactions while giving customers convenient access to their accumulated rewards.',
    heroCta: 'Explore Project',
    theme: 'fintech',
    image: '/images/portfolio/payloop/hero-section.webp',
    imageAlt: 'Payloop cashback, loyalty points, QR payments, and reward tracking experience',
    overview: {
      title: 'Connecting eligible transactions with meaningful rewards',
      paragraphs: [
        'Payloop is a digital cashback and customer loyalty platform designed to help businesses build stronger customer relationships through reward-based interactions.',
        'It connects eligible transactions with cashback, loyalty points, QR-based interactions, and reward tracking, creating a unified experience where purchasing activity and customer rewards work together.',
        'Payloop is designed for businesses that want digital reward experiences around customer transactions and continued brand interaction.',
      ],
      facts: [
        { label: 'Industry', value: 'FinTech / Customer Loyalty' },
        { label: 'Product Type', value: 'Cashback & Loyalty Platform' },
        { label: 'Focus', value: 'Cashback Rewards, Loyalty Points, QR Payments & Customer Engagement' },
      ],
    },
    challenge: {
      title: 'Closing the gap between transactions and loyalty programs',
      paragraphs: [
        'Traditional loyalty programs can operate separately from the purchasing experience, creating a disconnect between customer transactions and their rewards.',
        'Businesses need a more connected way to provide rewards while keeping the customer experience convenient and understandable.',
      ],
      bullets: [
        'Connect transactions with customer rewards',
        'Provide cashback on eligible purchases',
        'Support loyalty points as a reward mechanism',
        'Enable convenient QR-based interactions',
        'Give customers visibility into accumulated rewards',
        'Create a structured digital loyalty environment',
        'Encourage continued customer engagement',
      ],
    },
    solution: {
      title: 'A unified cashback and customer loyalty environment',
      paragraphs: [
        'MyCloudPulse developed Payloop as a customized cashback and loyalty solution that connects customer transactions with reward-based interactions.',
        'Cashback, redeemable points, QR-based payment functionality, customer accounts, transaction information, and reward tracking come together within one digital environment.',
        'Instead of treating purchasing and loyalty as separate processes, Payloop connects eligible transactions directly with the associated rewards.',
      ],
      bullets: ['Cashback rewards', 'Redeemable loyalty points', 'QR-based payments', 'Customer accounts', 'Transaction-related information', 'Reward tracking', 'Business-side management'],
    },
    features: [
      { icon: 'wallet', title: 'Cashback Rewards', description: 'Businesses can provide cashback rewards on eligible transactions, adding value to qualifying purchases.' },
      { icon: 'engagement', title: 'Redeemable Loyalty Points', description: 'Flexible loyalty points support different customer incentive programs and reward experiences.' },
      { icon: 'payments', title: 'QR-Based Payments', description: 'QR-based functionality creates a convenient digital interaction during payment and reward activity.' },
      { icon: 'brand', title: 'Customer Loyalty', description: 'Purchases and rewards connect in an experience built around continued interaction with participating businesses.' },
      { icon: 'bill', title: 'Digital Transactions', description: 'Transaction activity connects with customer accounts and loyalty-related interactions.' },
      { icon: 'records', title: 'Reward Tracking', description: 'Customers gain visibility into accumulated cashback and loyalty points.' },
      { icon: 'roles', title: 'Customer Accounts', description: 'Transaction and reward activity is connected with customer accounts for a more organized experience.' },
      { icon: 'platform', title: 'Business-Side Management', description: 'Businesses can manage reward-focused customer engagement and related platform functionality.' },
    ],
    experience: {
      title: 'A Direct Connection Between Purchases and Rewards',
      subtitle: 'Everyday transactions become part of a straightforward digital reward experience.',
      paragraphs: [
        'Customers interact with a participating business and complete an applicable transaction or QR-based interaction. Eligible activity can then generate cashback or loyalty points.',
        'The platform keeps rewards connected with everyday purchasing and makes loyalty participation more direct and accessible.',
        'Customers can understand their activity and track rewards, while businesses create reward-based interactions around purchases.',
      ],
    },
    journey: [
      { title: 'Interact With the Business', description: 'The customer purchases from or interacts with a participating business.' },
      { title: 'Payment or QR Interaction', description: 'The transaction connects with the digital payment experience through QR-based functionality.' },
      { title: 'Reward Is Applied', description: 'Eligible transactions generate cashback or loyalty points according to the applicable structure.' },
      { title: 'Build Rewards', description: 'Cashback and loyalty points accumulate as customers complete eligible transactions.' },
      { title: 'Redeem Rewards', description: 'Customers redeem accumulated rewards or eligible points according to the loyalty program.' },
      { title: 'Continue Engaging', description: 'The reward experience encourages customers to continue interacting with the brand.' },
    ],
    technology: {
      intro: 'Payloop uses a payment-focused stack for transactions, cashback, and loyalty rewards.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js'] },
        { title: 'Database', icon: 'records', items: ['PostgreSQL'] },
        { title: 'Payments & Rewards', icon: 'payments', items: ['Razorpay', 'QR APIs'] },
      ],
      closing: 'The development approach focused on creating a seamless connection between customer transactions and their associated rewards.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Requirements covered digital transactions, cashback, points, QR interactions, tracking, engagement, and business-side functionality.' },
      { title: 'Strategy & Planning', description: 'The structure connected transaction activity with rewards instead of treating purchasing and loyalty separately.' },
      { title: 'UI/UX Design', description: 'Transaction interactions and reward tracking were designed to be straightforward and accessible.' },
      { title: 'Development', description: 'Development covered payments, QR interactions, cashback, points, accounts, tracking, and business management.' },
      { title: 'Testing & Quality Assurance', description: 'Evaluation focused on transaction flows, reward interactions, usability, navigation, and performance.' },
      { title: 'Deployment & Launch', description: 'The solution was prepared as a connected environment for businesses and customers using reward-based transactions.' },
      { title: 'Support & Optimization', description: 'The scalable foundation supports changing loyalty requirements and evolving engagement needs.' },
    ],
    results: {
      title: 'A connected relationship between transactions and digital rewards',
      paragraphs: [
        'Payloop gives customers a direct way to participate in loyalty programs, track accumulated rewards, and connect everyday purchases with reward activity.',
        'For businesses, it provides a digital mechanism for connecting eligible transactions with customer engagement and reward-based interactions.',
        'No specific numerical business metrics were provided, so no unsupported performance statistics have been added.',
      ],
      bullets: ['A unified cashback and loyalty environment', 'Transaction-linked rewards', 'Flexible cashback and point mechanisms', 'QR-based interactions', 'Customer engagement capabilities', 'Reward tracking', 'A structured digital loyalty foundation', 'A scalable platform environment'],
    },
    highlights: [
      { label: 'Project', value: 'Payloop' },
      { label: 'Industry', value: 'FinTech / Customer Loyalty' },
      { label: 'Product Type', value: 'Cashback & Loyalty Platform' },
      { label: 'Core Focus', value: 'Rewards & Customer Engagement' },
      { label: 'Users', value: 'Businesses & Customers' },
      { label: 'Key Capabilities', value: 'Cashback, Loyalty Points, QR Payments & Reward Tracking' },
    ],
    faqs: [
      { q: 'What is Payloop?', a: 'Payloop is a digital cashback and customer loyalty platform that connects transactions with cashback rewards, loyalty points, QR-based interactions, and reward tracking.' },
      { q: 'What type of platform is Payloop?', a: 'It is a cashback and loyalty platform focused on FinTech, digital transactions, rewards, and customer engagement.' },
      { q: 'What are the main features of Payloop?', a: 'The platform covers cashback, redeemable points, QR payments, digital transactions, customer loyalty, accounts, and reward tracking.' },
      { q: 'How does Payloop connect transactions with rewards?', a: 'Eligible transactions generate cashback or loyalty points according to the applicable reward structure.' },
      { q: 'Does Payloop support QR-based interactions?', a: 'Yes. QR-based functionality is part of the digital payment and reward interaction experience.' },
      { q: 'Can customers track their rewards?', a: 'Yes. Reward tracking provides visibility into accumulated cashback and loyalty points.' },
      { q: 'How can businesses use Payloop?', a: 'Businesses can create reward-based customer experiences, connect eligible purchases with rewards, and encourage continued engagement.' },
      { q: 'Does Payloop support different reward mechanisms?', a: 'Yes. It combines cashback rewards and redeemable loyalty points for flexible customer reward experiences.' },
    ],
    finalCta: { title: 'Have a FinTech or Loyalty Platform in Mind?', description: 'Build a digital platform that connects transactions, rewards, and customer engagement within one unified experience.', button: 'Launch Your Project' },
    seo: { title: 'Payloop Cashback & Loyalty Platform Case Study', description: 'Explore Payloop, a digital cashback and loyalty platform connecting transactions, rewards, QR interactions, and customer engagement.' },
  },
  {
    slug: 'tovride',
    route: '/tovride',
    name: 'TovRide',
    label: 'Transportation & Mobility · Ride Platform',
    headline: 'A Digital Mobility Solution for Connected Ride Experiences',
    description: 'TovRide connects transportation services with users through an integrated digital platform focused on convenient service access and customer interaction.',
    contribution: 'The solution gives users an accessible environment for ride and mobility services while providing transportation businesses with a dedicated digital presence.',
    heroCta: 'Explore Project',
    theme: 'mobility',
    logo: '/images/portfolio-logos/tovride-logo.webp',
    image: '/images/portfolio/tovride/hero-section.webp',
    imageAlt: 'TovRide connected ride and digital mobility platform screens',
    overview: {
      title: 'Transportation services and users in one connected environment',
      paragraphs: [
        'TovRide is a mobility-focused digital platform designed to bring transportation-related services and customer interactions together.',
        'Users gain a dedicated space for accessing available mobility services, while transportation businesses gain a structured platform for their digital presence.',
        'The experience is designed around accessibility, convenient interaction, ride service facilitation, and customer engagement.',
      ],
      facts: [
        { label: 'Industry', value: 'Transportation & Mobility' },
        { label: 'Product Type', value: 'Mobility / Ride Platform' },
        { label: 'Focus', value: 'Digital Mobility, Ride Services & User Experience' },
      ],
    },
    challenge: {
      title: 'Creating a consistent digital connection around mobility services',
      paragraphs: [
        'Transportation businesses need to provide convenient access to mobility services while maintaining a clear digital connection with customers.',
        'Disconnected touchpoints make it harder to create a consistent experience around transportation services and customer interactions.',
      ],
      bullets: ['Provide accessible mobility services', 'Create a dedicated digital channel', 'Support ride-related interaction', 'Connect businesses with customers', 'Organize mobility services in one platform', 'Adapt to changing business requirements', 'Support a consistent mobility experience'],
    },
    solution: {
      title: 'A connected framework for ride services and customer engagement',
      paragraphs: [
        'MyCloudPulse developed TovRide as a customized digital mobility solution connecting users with transportation and ride-related services.',
        'Users can access available mobility services, explore options, select a required service, and continue through the ride-related experience.',
        'For businesses, TovRide provides a framework for presenting mobility services and interacting with customers.',
      ],
      bullets: ['User-facing mobility access', 'Ride service facilitation', 'Business mobility management', 'Customer engagement', 'Unified mobility environment', 'Responsive digital experience', 'Scalable digital foundation'],
    },
    features: [
      { icon: 'mobile', title: 'Digital Mobility Experience', description: 'A dedicated digital environment for interacting with transportation and mobility services.' },
      { icon: 'navigation', title: 'User-Friendly Interface', description: 'Accessible, convenient interaction with available mobility services.' },
      { icon: 'integration', title: 'Ride Service Facilitation', description: 'A foundation for connecting users with ride-related services offered by transportation businesses.' },
      { icon: 'platform', title: 'Mobility Service Management', description: 'A connected framework for managing mobility services and a business digital presence.' },
      { icon: 'engagement', title: 'Customer Engagement', description: 'A direct digital channel for customer interaction around transportation services.' },
      { icon: 'brand', title: 'Unified Mobility Environment', description: 'Ride services and customer interactions come together within one connected framework.' },
      { icon: 'responsive', title: 'Responsive Digital Experience', description: 'Responsive interactions are designed around convenient access to mobility services.' },
      { icon: 'scale', title: 'Scalable Digital Foundation', description: 'A flexible foundation adapts as transportation services and digital requirements develop.' },
    ],
    experience: {
      title: 'A Straightforward Digital Mobility Journey',
      subtitle: 'Convenience and accessibility remain at the center of every interaction.',
      paragraphs: [
        'Users access the platform, explore available mobility services, select what matches their requirements, and continue through the ride experience.',
        'Straightforward interaction and accessibility let users engage with transportation services without leaving the connected environment.',
        'Transportation businesses gain a structured digital channel for presenting services and interacting with customers.',
      ],
    },
    journey: [
      { title: 'Access TovRide', description: 'Users enter the digital environment through the available application or interface.' },
      { title: 'Explore Services', description: 'Users interact with available transportation and mobility services.' },
      { title: 'Select a Service', description: 'Users choose the mobility service matching their transportation requirements.' },
      { title: 'Proceed With the Ride', description: 'The platform supports interaction with the selected transportation service.' },
      { title: 'Complete the Experience', description: 'Digital connectivity remains between the customer and the available service.' },
    ],
    technology: {
      intro: 'TovRide uses technologies built for ride booking, live tracking, and driver–rider coordination.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React Native', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js'] },
        { title: 'Database', icon: 'records', items: ['MongoDB'] },
        { title: 'Maps & Real-time', icon: 'navigation', items: ['Google Maps', 'Socket.io'] },
      ],
      closing: 'The approach established a technology foundation for mobility-related interactions while giving businesses a flexible digital platform.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Requirements focused on transportation services, user access, ride interactions, engagement, and business mobility.' },
      { title: 'Strategy & Planning', description: 'The structure connected users, transportation services, and businesses in one environment.' },
      { title: 'UI/UX Design', description: 'The experience provides accessible navigation and straightforward interaction with mobility services.' },
      { title: 'Development', description: 'Development covered mobility processes, service interaction, customer management, and unified functionality.' },
      { title: 'Testing & Quality Assurance', description: 'Evaluation covered usability, responsiveness, accessibility, reliability, and performance.' },
      { title: 'Deployment & Launch', description: 'The solution was prepared as a dedicated environment for transportation businesses and users.' },
      { title: 'Support & Optimization', description: 'The scalable foundation adapts as services and business requirements develop.' },
    ],
    results: {
      title: 'A dedicated digital channel for mobility services',
      paragraphs: [
        'TovRide establishes an environment where transportation businesses connect their mobility services with users.',
        'Users gain convenient access to available services, while businesses gain a structured channel for presentation and customer interaction.',
        'No specific numerical business metrics were provided, so no unsupported statistics have been added.',
      ],
      bullets: ['A dedicated digital mobility presence', 'Accessible service presentation', 'Direct customer interaction', 'Connected transportation processes', 'A unified mobility environment', 'Ride service facilitation', 'Flexible digital infrastructure', 'A scalable foundation'],
    },
    highlights: [
      { label: 'Project', value: 'TovRide' }, { label: 'Industry', value: 'Transportation & Mobility' }, { label: 'Product Type', value: 'Mobility / Ride Platform' }, { label: 'Core Focus', value: 'Digital Mobility & Ride Services' }, { label: 'Users', value: 'Transportation Businesses & Users' }, { label: 'Key Capabilities', value: 'Service Access, Ride Facilitation & Customer Engagement' },
    ],
    faqs: [
      { q: 'What is TovRide?', a: 'TovRide is a mobility-focused digital platform designed to connect users with transportation and ride-related services.' },
      { q: 'What type of platform is TovRide?', a: 'It is a mobility and ride platform focused on digital mobility, transportation services, customer interaction, and user experience.' },
      { q: 'Who can use a platform like TovRide?', a: 'It is designed for transportation and mobility businesses that want a connected digital environment for their services and users.' },
      { q: 'What are the main capabilities of TovRide?', a: 'The platform covers digital mobility interaction, ride facilitation, service management, customer engagement, and a scalable foundation.' },
      { q: 'How does TovRide support users?', a: 'Users can explore available mobility services, select a required service, and continue through the ride-related experience.' },
      { q: 'How does TovRide support transportation businesses?', a: 'It provides a framework for presenting mobility services, interacting with customers, and developing a digital mobility presence.' },
      { q: 'Does TovRide provide a scalable foundation?', a: 'Yes. The flexible foundation can support businesses as their services and digital requirements develop.' },
    ],
    finalCta: { title: 'Have a Mobility Platform in Mind?', description: 'Build a connected digital platform that brings transportation services, users, and customer interactions together.', button: 'Start Your Project' },
    seo: { title: 'TovRide Digital Mobility Platform Case Study', description: 'Explore TovRide, a connected mobility platform for ride services, customer interaction, and transportation business management.' },
  },
  {
    slug: 'supa',
    deviceFrame: false,
    route: '/Supa',
    name: 'Supa',
    label: 'Digital Technology · Customized Digital Product',
    headline: 'A Customized Digital Product Built Around Business Requirements',
    description: 'Supa is designed around specific business requirements, user needs, and project objectives rather than a generic software model.',
    contribution: 'Relevant functionality, usability, accessibility, and business workflows come together in one flexible digital product environment.',
    heroCta: 'Build Your Custom Digital Product',
    theme: 'product',
    image: '/images/portfolio/supa/hero-section.webp',
    imageAlt: 'Supa customized digital product and business workflow experience',
    overview: {
      title: 'A product shaped around its intended users and purpose',
      paragraphs: [
        'Supa is a customized digital product developed around specific business requirements and user needs.',
        'Instead of using a predefined structure, the solution focuses on the actual project requirements, intended users, and digital activities that need support.',
        'Relevant functionality is organized into a consistent, centralized experience with a flexible foundation for future requirements.',
      ],
      facts: [
        { label: 'Industry', value: 'Digital Technology' },
        { label: 'Product Type', value: 'Customized Digital Product' },
        { label: 'Focus', value: 'User Experience, Business Requirements & Digital Product Development' },
      ],
    },
    challenge: {
      title: 'Avoiding the limitations of generic software',
      paragraphs: [
        'Every business has its own workflows, users, objectives, and functional requirements.',
        'A generic product may not align with how a business operates or the experience its users require, while unnecessary functionality can add complexity without value.',
        'The challenge was to keep the product structure connected to the actual purpose and requirements of the project.',
      ],
      bullets: ['Specific business requirements', 'Intended user needs', 'Relevant functionality', 'Straightforward interaction', 'Accessibility', 'Centralized digital workflows', 'Product flexibility', 'Future adaptability'],
    },
    solution: {
      title: 'A requirement-driven product instead of a generic solution',
      paragraphs: [
        'MyCloudPulse approached Supa as a requirement-driven digital product, bringing relevant functionality into one dedicated environment.',
        'The product experience is shaped around intended users and business objectives while avoiding unnecessary complexity.',
        'The resulting foundation can adapt as business and user requirements evolve.',
      ],
      bullets: ['Access the platform', 'Navigate the product', 'Use required features', 'Complete digital activities', 'Continue using the platform'],
    },
    features: [
      { icon: 'responsive', title: 'Customized Interface', description: 'An interface designed around the requirements of the product and its intended users.' },
      { icon: 'roles', title: 'User-Centered Experience', description: 'The experience centers on the people using the platform and the activities they need to perform.' },
      { icon: 'platform', title: 'Business-Specific Functionality', description: 'Functionality follows established project requirements instead of unnecessary generic capabilities.' },
      { icon: 'integration', title: 'Centralized Digital Environment', description: 'Required digital interactions and functionality come together within one dedicated platform.' },
      { icon: 'navigation', title: 'Requirement-Driven Workflows', description: 'Digital activities are organized around workflows relevant to the intended use case.' },
      { icon: 'scale', title: 'Flexible Product Foundation', description: 'The foundation can be extended or adapted as business and user requirements develop.' },
    ],
    experience: {
      title: 'A User Experience Connected to the Product Purpose',
      subtitle: 'Access, navigate, use, complete, and continue without unnecessary complexity.',
      paragraphs: [
        'Users access the platform, move through relevant sections, and use the functionality provided for their particular activities.',
        'Clear navigation, relevant functionality, accessibility, and consistent journeys keep the experience focused.',
        'Rather than presenting unrelated features, the product remains connected to its defined requirements.',
      ],
    },
    journey: [
      { title: 'Access the Platform', description: 'Users enter the Supa environment through the available interface.' },
      { title: 'Navigate the Product', description: 'Users move through functionality organized around the product requirements.' },
      { title: 'Use Required Features', description: 'Users interact with features available for the intended product experience.' },
      { title: 'Complete Digital Activities', description: 'Relevant business or user activities take place within the centralized environment.' },
      { title: 'Continue Using the Platform', description: 'A consistent environment supports ongoing interaction according to the product purpose.' },
    ],
    technology: {
      intro: 'Supa uses a practical stack for custom business workflows and responsive product interfaces.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js'] },
        { title: 'Database', icon: 'records', items: ['PostgreSQL'] },
        { title: 'Integrations', icon: 'integration', items: ['REST APIs'] },
      ],
      closing: 'The technology approach translates defined requirements into a usable digital product while maintaining flexibility for future development.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Requirements were identified around objectives, users, functionality, and the expected digital experience.' },
      { title: 'Strategy & Planning', description: 'The structure followed defined requirements rather than a predefined generic software model.' },
      { title: 'UI/UX Design', description: 'The interface centered on users, activities, accessibility, and straightforward navigation.' },
      { title: 'Development', description: 'Defined business and user requirements were translated into digital functionality and application structure.' },
      { title: 'Testing & Quality Assurance', description: 'Testing covers user journeys, functionality, navigation, responsive behavior, and workflows.' },
      { title: 'Deployment & Launch', description: 'The completed product can be prepared for deployment with its required environment and services.' },
      { title: 'Support & Optimization', description: 'Future improvements can address usability, functionality, performance, and new requirements.' },
    ],
    results: {
      title: 'A focused digital environment built for its purpose',
      paragraphs: [
        'Supa establishes a dedicated digital product built around the specific requirements of its business and intended users.',
        'Functionality is organized around the defined project purpose, bringing business requirements and user expectations together.',
        'No specific numerical performance or business metrics were provided, so no numerical results are claimed.',
      ],
      bullets: ['Relevant functionality', 'User-centered experience', 'Business alignment', 'Centralized digital environment', 'Requirement-driven development', 'Flexible product foundation', 'Scope for future adaptation'],
    },
    highlights: [
      { label: 'Project', value: 'Supa' }, { label: 'Industry', value: 'Digital Technology' }, { label: 'Product Type', value: 'Customized Digital Product' }, { label: 'Core Focus', value: 'Business Requirements & User Experience' }, { label: 'Primary Approach', value: 'Requirement-Driven Development' }, { label: 'Key Capabilities', value: 'Customized Functionality, Digital Workflows & Centralized Experience' }, { label: 'User Experience', value: 'User-Focused & Accessible' }, { label: 'Development Focus', value: 'Product Architecture, Responsive Experience & Scalability' },
    ],
    faqs: [
      { q: 'What is Supa?', a: 'Supa is a customized digital product developed around specific business requirements, user needs, and project objectives.' },
      { q: 'What type of digital product is Supa?', a: 'It is a customized digital product focused on business-specific functionality, user experience, and requirement-driven development.' },
      { q: 'Why was Supa developed as a customized solution?', a: 'The product was designed around specific business and user requirements rather than following a generic software model.' },
      { q: 'What are the main characteristics of Supa?', a: 'It focuses on a customized interface, user experience, business-specific functionality, centralized digital functionality, and flexibility.' },
      { q: 'How does Supa approach user experience?', a: 'Supa provides a straightforward journey where users access and use functionality relevant to the product purpose.' },
      { q: 'Does Supa provide a centralized digital environment?', a: 'Yes. Required digital interactions and functionality are brought together within one dedicated environment.' },
      { q: 'Can Supa adapt to future requirements?', a: 'Yes. The flexible foundation can be extended or adapted as business and user requirements develop.' },
      { q: 'What technology was used to develop Supa?', a: 'The source does not specify exact languages, frameworks, databases, or cloud technologies, so a stack is not assumed.' },
      { q: 'What was the development approach for Supa?', a: 'The approach was requirement-driven, focusing on objectives, users, relevant functionality, experience, and adaptability.' },
      { q: 'What business problems can a customized digital product address?', a: 'It can align digital functionality with specific workflows, user requirements, business objectives, and operational needs.' },
    ],
    finalCta: { title: 'Build a Digital Product Around Your Business Requirements', description: 'Have a digital product idea that requires functionality built specifically around your business and users? MyCloudPulse can help transform those requirements into a structured, user-focused digital product.', button: 'Start Your Project' },
    seo: { title: 'Supa Customized Digital Product Case Study', description: 'Explore Supa, a requirement-driven digital product built around specific business workflows, user needs, and future adaptability.' },
  },
  {
    slug: 'jcchaudary',
    route: '/jcchaudary',
    name: 'JCChaudary',
    label: 'Digital Business Solution · Customized Digital Product',
    headline: 'A Customized Digital Solution Designed Around Business Needs',
    description: 'JCChaudary provides an exclusive online experience built around specific business requirements, digital objectives, and user expectations.',
    contribution: 'Business information, digital services, usability, accessibility, and user interaction come together within one dedicated environment.',
    heroCta: 'Explore Project',
    theme: 'product',
    logo: '/images/portfolio-logos/jcchaudhary-logo.webp',
    image: '/images/portfolio/jcchaudary/hero-section.webp',
    imageAlt: 'JCChaudary customized digital business solution screens',
    overview: {
      title: 'A dedicated online environment aligned with the business',
      paragraphs: [
        'JCChaudary is a customized digital product developed around specific business requirements, digital objectives, and user expectations.',
        'The solution provides a dedicated environment where relevant business information and services can be presented and explored.',
        'Instead of a generalized structure, the platform centers on the particular requirements of the business and its target users.',
      ],
      facts: [
        { label: 'Industry', value: 'Digital Business Solution' },
        { label: 'Product Type', value: 'Customized Digital Product' },
        { label: 'Focus', value: 'Business Requirements, Digital Experience & User Accessibility' },
      ],
    },
    challenge: {
      title: 'Representing a specific business without a generic user journey',
      paragraphs: [
        'Every business has its own objectives, audience, information, services, and expectations from its digital presence.',
        'A generalized product may not provide the flexibility required to represent a specific business or its user journey.',
      ],
      bullets: ['Present business information clearly', 'Provide access to available services', 'Support business-specific functionality', 'Create a convenient user experience', 'Provide responsive access', 'Align with business objectives', 'Allow for future requirements'],
    },
    solution: {
      title: 'A focused, accessible digital business presence',
      paragraphs: [
        'MyCloudPulse developed JCChaudary as a customized solution built around the requirements of the business and its intended users.',
        'Business information, digital services, customized functionality, and user interactions come together within one dedicated environment.',
        'The practical, accessible experience avoids unnecessary generic functionality and gives users a clear way to navigate content and services.',
      ],
      bullets: ['Customized digital presence', 'Organized business information', 'Accessible digital services', 'Business-centric functionality', 'User-focused navigation', 'Responsive interaction', 'Flexible product foundation'],
    },
    features: [
      { icon: 'responsive', title: 'Customized Interface', description: 'A tailored interface based on project requirements and the users who interact with it.' },
      { icon: 'platform', title: 'Business-Centric Functionality', description: 'Functionality stays aligned with the particular objectives of the business.' },
      { icon: 'content', title: 'Business Information', description: 'Relevant information is centralized in an organized environment for users to explore.' },
      { icon: 'integration', title: 'Digital Services', description: 'Users can access and interact with services supported by the product.' },
      { icon: 'roles', title: 'User-Focused Experience', description: 'Organized, convenient interactions support navigation through information and services.' },
      { icon: 'mobile', title: 'Responsive Experience', description: 'Responsive access supports convenient interaction across different devices.' },
      { icon: 'scale', title: 'Flexible Product Foundation', description: 'The product can accommodate future business requirements and further development.' },
    ],
    experience: {
      title: 'A Focused Online Journey for Users',
      subtitle: 'Business requirements and user expectations work together in one experience.',
      paragraphs: [
        'Users access the platform, explore available information and services, and interact with supported functionality without an unnecessarily complicated journey.',
        'Accessibility and organization keep online interaction aligned with the purpose of the business.',
        'The experience balances how the business is represented with how users navigate, access information, and interact with services.',
      ],
    },
    journey: [
      { title: 'Access the Platform', description: 'Users enter the JCChaudary digital environment through the online platform.' },
      { title: 'Explore the Experience', description: 'Users navigate the digital space and explore available information or services.' },
      { title: 'Interact With Content', description: 'Users explore content and interact with available functionality.' },
      { title: 'Complete Activities', description: 'Users use the available features to complete relevant supported activities.' },
      { title: 'Continue the Journey', description: 'A consistent environment supports continued engagement between the business and users.' },
    ],
    technology: {
      intro: 'JCChaudary is built with a lean web stack tailored to brand-specific digital experiences.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js'] },
        { title: 'Database', icon: 'records', items: ['MySQL'] },
        { title: 'Integrations', icon: 'integration', items: ['REST APIs'] },
      ],
      closing: 'The technology foundation focused on fulfilling the product requirements while maintaining convenience and accessibility for intended users.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Requirements covered objectives, information, services, intended users, and digital presence.' },
      { title: 'Strategy & Planning', description: 'The structure created a dedicated environment aligned with the business scenario and user expectations.' },
      { title: 'UI/UX Design', description: 'The journey emphasized accessibility, organized information, responsive interaction, and navigation.' },
      { title: 'Development', description: 'The product was built around customized functionality, business requirements, services, and user experience.' },
      { title: 'Testing & Quality Assurance', description: 'Evaluation covered usability, responsiveness, accessibility, navigation, and reliability.' },
      { title: 'Deployment & Launch', description: 'The customized solution was prepared as a dedicated environment for the business and users.' },
      { title: 'Support & Optimization', description: 'The flexible foundation can adapt as requirements change and further development becomes necessary.' },
    ],
    results: {
      title: 'One platform for business information, services, and interaction',
      paragraphs: [
        'JCChaudary establishes a focused environment where business information, services, functionality, and user interaction coexist.',
        'The business gains a dedicated presence aligned with its requirements, while users gain a structured way to explore and interact.',
        'No specific numerical business or performance metrics were provided, so no unsupported statistics have been added.',
      ],
      bullets: ['A customized digital business presence', 'Business-specific functionality', 'Organized information access', 'Direct digital user interaction', 'Responsive accessibility', 'A structured user journey', 'A flexible product foundation', 'Scope for future development'],
    },
    highlights: [
      { label: 'Project', value: 'JCChaudary' }, { label: 'Industry', value: 'Digital Business Solution' }, { label: 'Product Type', value: 'Customized Digital Product' }, { label: 'Core Focus', value: 'Business Requirements & Digital Experience' }, { label: 'Primary Users', value: 'Business & Users' }, { label: 'Key Capabilities', value: 'Business Information, Digital Services, User Experience & Responsive Access' },
    ],
    faqs: [
      { q: 'What is JCChaudary?', a: 'JCChaudary is a customized digital product designed around specific business requirements, digital objectives, and user expectations.' },
      { q: 'What type of solution is JCChaudary?', a: 'It is a customized digital product focused on business requirements, digital experience, and user accessibility.' },
      { q: 'Why was JCChaudary developed as a customized solution?', a: 'It was designed around the particular business requirements instead of a predefined generic product structure.' },
      { q: 'What are the main features of JCChaudary?', a: 'The solution includes a customized interface, business-centric functionality, information, services, responsive design, and flexibility.' },
      { q: 'How does JCChaudary support users?', a: 'Users can explore information and services, interact with supported functionality, and continue their digital journey.' },
      { q: 'Does JCChaudary provide a responsive experience?', a: 'Yes. The responsive digital experience supports convenient interaction across different devices.' },
      { q: 'Can the product accommodate future requirements?', a: 'Yes. The flexible foundation can adapt as business requirements change and further development becomes necessary.' },
    ],
    finalCta: { title: 'Have a Custom Digital Product in Mind?', description: 'Build a dedicated digital solution shaped around your business requirements, services, and user expectations.', button: 'Start Your Project' },
    seo: { title: 'JCChaudary Customized Digital Product Case Study', description: 'Explore JCChaudary, a custom digital business solution for organized information, accessible services, and responsive user experiences.' },
  },
  {
    slug: 'circo',
    route: '/circo',
    name: 'Circo',
    label: 'Digital Technology · Customized Digital Product',
    headline: 'A Customized Digital Product Designed Around Business Requirements',
    description: 'Circo is developed around specific business requirements and user needs, bringing relevant functionality, objectives, and user experience into one organized environment.',
    contribution: 'Its flexible approach keeps the product focused on the specific use case while maintaining a practical, accessible, and user-centered digital experience.',
    heroCta: 'Explore Project',
    theme: 'product',
    logo: '/images/portfolio-logos/circo-logo.webp',
    image: '/images/portfolio/circo/hero-section.webp',
    imageAlt: 'Circo customized digital product interface and experience',
    overview: {
      title: 'A digital environment aligned with a specific business use case',
      paragraphs: [
        'Circo is designed around the particular requirements of a business and the users it serves instead of a predefined structure intended for a general audience.',
        'The product brings relevant functionality, business objectives, and user interaction together within one centralized platform.',
        'Its practical digital experience remains flexible enough to accommodate evolving requirements.',
      ],
      facts: [
        { label: 'Industry', value: 'Digital Technology' },
        { label: 'Product Type', value: 'Customized Digital Product' },
        { label: 'Focus', value: 'Business Requirements, User Experience & Digital Product Development' },
      ],
    },
    challenge: {
      title: 'Shaping a product around a particular business scenario',
      paragraphs: [
        'Businesses have different processes, objectives, user expectations, and digital requirements. Standard products may not provide the right structure for every scenario.',
        'Circo needed to be shaped around a specific use case rather than relying on a generic product model.',
        'The solution had to connect business requirements with user interaction while keeping functionality relevant and organized.',
      ],
      bullets: ['Business-aligned product structure', 'Relevant functionality', 'Clear user interaction', 'Organized digital processes', 'Responsive experience', 'Accessible navigation', 'Flexible future foundation'],
    },
    solution: {
      title: 'A Digital Product Shaped Around a Specific Use Case',
      paragraphs: [
        'MyCloudPulse developed Circo as a customized digital solution based on the requirements of the business and its intended users.',
        'Relevant digital interactions come together within one dedicated environment, creating a consistent experience while keeping functionality connected to the product purpose.',
        'A tailored interface, business-specific capabilities, centralized platform, and flexible foundation support the complete solution.',
      ],
      bullets: ['Customized digital interface', 'Business-specific functionality', 'Centralized digital platform', 'User-centered experience', 'Responsive access', 'Flexible product foundation'],
    },
    features: [
      { icon: 'responsive', title: 'Customized Interface', description: 'A tailored interface designed around the requirements of the product and its intended users.' },
      { icon: 'roles', title: 'User-Centered Experience', description: 'Convenient, understandable interaction helps users move through available functionality.' },
      { icon: 'platform', title: 'Business-Specific Functionality', description: 'Capabilities are organized around the particular use case instead of unrelated features.' },
      { icon: 'integration', title: 'Centralized Digital Platform', description: 'Relevant digital interactions come together within one consistent environment.' },
      { icon: 'mobile', title: 'Responsive Experience', description: 'Practical, accessible interaction remains convenient across supported devices.' },
      { icon: 'scale', title: 'Flexible Architecture', description: 'The foundation supports changing business and product requirements as the solution evolves.' },
    ],
    experience: {
      title: 'A Structured Journey Built Around the User',
      subtitle: 'Navigation and engagement remain connected to the broader business purpose.',
      paragraphs: [
        'Circo follows a user-centered approach organized around the expectations and requirements of its intended users.',
        'Relevant information and functionality are brought together so users can follow a structured journey rather than move through unrelated functions.',
        'The design considers usability and accessibility alongside the broader business purpose of the product.',
      ],
    },
    journey: [
      { title: 'Access the Platform', description: 'Users begin by entering the Circo digital environment through the provided interface.' },
      { title: 'Explore the Experience', description: 'Users explore available information, interface elements, and functionality.' },
      { title: 'Access Required Functionality', description: 'Users reach the capabilities relevant to their intended journey.' },
      { title: 'Complete Digital Activities', description: 'Users perform the activities supported by the product according to their requirements.' },
      { title: 'Continue Using the Platform', description: 'The centralized structure provides a consistent environment for relevant activities.' },
    ],
    technology: {
      intro: 'Circo uses a focused stack for its custom digital product workflows and user experience.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js'] },
        { title: 'Database', icon: 'records', items: ['MongoDB'] },
        { title: 'Integrations', icon: 'integration', items: ['REST APIs'] },
      ],
      closing: 'The development approach remained connected to actual product requirements, creating a foundation suitable for the use case and potential future development.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Product requirements, objectives, users, and the specific use case established the foundation.' },
      { title: 'Strategy & Planning', description: 'The structure and relevant functionality followed business requirements rather than a generic model.' },
      { title: 'UI/UX Design', description: 'The interface supports convenient navigation, accessibility, and interaction with available functionality.' },
      { title: 'Development', description: 'The product was developed around defined functionality, business requirements, and product structure.' },
      { title: 'Testing & Quality Assurance', description: 'The experience was considered for usability, accessibility, responsiveness, and reliable interaction.' },
      { title: 'Deployment & Launch', description: 'The completed product was prepared as a dedicated environment for supported functionality.' },
      { title: 'Support & Optimization', description: 'The flexible foundation provides scope for continued adaptation as requirements evolve.' },
    ],
    results: {
      title: 'A focused product where business requirements and user needs work together',
      paragraphs: [
        'Circo establishes a dedicated digital environment where business requirements and user needs can work together within a customized product.',
        'Relevant functionality and interactions come together in a more focused, centralized structure.',
        'No specific numerical performance metrics were provided, so no quantitative results are being assumed.',
      ],
      bullets: ['Business-aligned digital product structure', 'Dedicated environment for relevant activities', 'User-focused interaction', 'Centralized digital functionality', 'Structured user journey', 'Responsive digital experience', 'Flexible foundation for future requirements'],
    },
    highlights: [
      { label: 'Project', value: 'Circo' }, { label: 'Industry', value: 'Digital Technology' }, { label: 'Product Type', value: 'Customized Digital Product' }, { label: 'Core Focus', value: 'Business Requirements, User Experience & Digital Product Development' }, { label: 'Users', value: 'Intended business users and customers' }, { label: 'Key Capabilities', value: 'Customized Interface, Business-Specific Functionality, Centralized Platform, Responsive Experience & Flexible Architecture' },
    ],
    faqs: [
      { q: 'What is Circo?', a: 'Circo is a customized digital product developed around specific business requirements, user needs, and a particular product use case.' },
      { q: 'What type of product is Circo?', a: 'Circo is a customized digital product focused on business requirements, user experience, and digital product development.' },
      { q: 'Why was Circo developed as a customized solution?', a: 'It was designed around a particular business case instead of a fixed structure intended for a general audience.' },
      { q: 'What are the main features of Circo?', a: 'The solution includes a customized interface, user experience, business-specific functionality, centralized platform, responsiveness, and flexible architecture.' },
      { q: 'How does Circo approach user experience?', a: 'The journey is organized around intended users, keeping navigation and interaction structured and accessible.' },
      { q: 'Does Circo support different business requirements?', a: 'Yes. The product follows a specific use case and has a flexible foundation for changing requirements.' },
      { q: 'Can Circo adapt to future requirements?', a: 'Yes. Its flexible product foundation provides scope for adapting the digital environment as requirements evolve.' },
      { q: 'What was the development focus for Circo?', a: 'The focus included customization, business-specific functionality, user experience, process organization, responsiveness, architecture, scalability, accessibility, usability, and reliability.' },
    ],
    finalCta: { title: 'Have a Custom Digital Product in Mind?', description: 'Build a digital product around your specific business requirements, user expectations, and product goals with a structured and flexible approach.', button: 'Start Your Project' },
    seo: { title: 'Circo Customized Digital Product Case Study', description: 'Explore Circo, a customized digital product combining business-specific functionality, a centralized platform, and a flexible user experience.' },
  },
  {
    slug: 'erp-system',
    route: '/erp-system',
    name: 'ERP System',
    label: 'Enterprise · ERP Software Solution',
    headline: 'A Centralized Digital Platform for Managing Business Operations',
    description:
      'ERP System is a tailored enterprise resource planning solution designed to bring business activities together within one connected digital environment. The platform centralizes processes, information, users, and operational workflows instead of relying on separate tools. It provides businesses with a structured and scalable digital foundation for managing everyday operations and supporting future growth.',
    contribution:
      'MyCloudPulse developed ERP System as a centralized enterprise software solution designed around the operational requirements of the organization.',
    heroCta: 'Explore Project',
    secondaryCta: 'Start Your Project',
    theme: 'product',
    deviceFrame: false,
    image: '/images/portfolio/erp-system/hero-section.webp',
    imageAlt: 'ERP System centralized business operations platform',
    overview: {
      title: 'An integrated digital platform for business operations',
      paragraphs: [
        'ERP System is a custom-developed enterprise resource planning solution designed to support business operations through an integrated digital platform.',
        'The solution brings business processes, operational information, users, and workflows together within one centralized environment. Its structure can be adapted according to an organization\'s functional requirements, allowing the ERP environment to reflect how the business manages its internal processes.',
        'The platform is designed for organizations that need a centralized approach to business management, including small and medium-sized businesses, growing enterprises, service-based organizations, operations-focused companies, and businesses managing multiple departments.',
      ],
      facts: [
        { label: 'Industry', value: 'Enterprise / Business Management' },
        { label: 'Product Type', value: 'ERP Software Solution' },
        { label: 'Focus', value: 'Business Operations, Process Management, Centralized Data & Workflow Management' },
      ],
    },
    challenge: {
      title: 'Connecting departments that depend on separate tools',
      paragraphs: [
        'Organizations often manage multiple departments and business functions, with each area responsible for different operational activities. When these functions depend on separate tools and working methods, information can become fragmented and coordination can become more difficult.',
        'Businesses may also need to manage users, processes, operational information, administrative activities, and workflows across different areas of the organization.',
        'The requirement was to create a connected digital environment that could bring these activities together instead of relying entirely on isolated business tools. The ERP solution therefore needed to provide centralized information, structured workflows, role-based access, and a scalable foundation while remaining practical for different business users.',
      ],
      bullets: [
        'Centralized information',
        'Structured workflows',
        'Role-based access',
        'A scalable foundation',
        'Practical for different business users',
      ],
    },
    solution: {
      title: 'One Platform for Connected Enterprise Operations',
      paragraphs: [
        'MyCloudPulse developed ERP System as a centralized enterprise software solution designed around the operational requirements of the organization.',
        'The solution brings core business activities and related information into one integrated environment, allowing organizations to manage processes, users, workflows, and administrative activities through a shared digital platform.',
      ],
      bullets: [
        'Business Process Management — The platform provides a structured environment for organizing and managing different business workflows, creating a more consistent digital approach to routine operational procedures.',
        'Centralized Data Management — Business-related information can be maintained within a shared system, allowing relevant information to be accessed by authorized users according to their responsibilities.',
        'User & Role Management — Users can be organized according to their duties, with role-based access helping establish appropriate boundaries around the information and functionality available to different users.',
        'Workflow Management — Digital workflows provide a structured way to organize recurring business procedures and connect activities that may otherwise be handled separately.',
        'Reporting & Information Access — Centralized information can support reporting and provide users with access to the business information required for their respective responsibilities.',
        'Administrative Management — The ERP environment provides digital infrastructure for organizing administrative and related operational activities within the organization.',
      ],
    },
    features: [
      { icon: 'platform', title: 'Centralized Business Management', description: 'Business activities and related information can be brought together within a shared digital environment rather than being managed through completely separate tools.' },
      { icon: 'records', title: 'Process Organization', description: 'Business processes can be structured within the ERP environment, providing a more organized approach to routine operational activities.' },
      { icon: 'content', title: 'Information Management', description: 'Centralized business information provides a structured foundation for storing and accessing operational data.' },
      { icon: 'roles', title: 'User & Access Management', description: 'Users can be configured according to their responsibilities, helping organizations manage access based on individual roles.' },
      { icon: 'integration', title: 'Connected Workflows', description: 'Workflows allow related activities to be organized digitally so that different business functions can operate within the same environment.' },
      { icon: 'accounting', title: 'Administrative Operations', description: 'The platform supports the digital organization of business administration and related operational activities.' },
      { icon: 'performance', title: 'Reporting & Business Information', description: 'Centralized information provides a structured foundation for accessing business information and supporting reporting requirements.' },
    ],
    experience: {
      title: 'A Connected Approach to Business Operations',
      subtitle: 'A central environment for the tools and information relevant to each role.',
      paragraphs: [
        'ERP System is designed around the needs of organizations that manage multiple departments and operational functions.',
        'Instead of requiring employees to move between separate systems, the ERP provides a central environment for accessing the tools and information relevant to their work.',
        'The experience focuses on making business processes and information easier to access within the broader organizational environment. User roles help ensure that individuals can work with the information and functionality relevant to their responsibilities.',
      ],
    },
    journey: [
      { title: 'Set Up the Organization', description: 'The business establishes its digital environment and configures the ERP according to its operational requirements.' },
      { title: 'Create Users and Roles', description: 'Users are organized according to their responsibilities, with access structured around their respective roles.' },
      { title: 'Configure Business Workflows', description: 'Relevant business processes and operational procedures are established within the ERP environment.' },
      { title: 'Manage Business Information', description: 'Teams work with the information required for their respective business activities through the centralized system.' },
      { title: 'Coordinate Departments', description: 'Connected workflows provide a shared environment where relevant teams and departments can coordinate their activities.' },
      { title: 'Monitor Business Activities', description: 'Centralized information provides the organization with a structured view of processes and related business activities.' },
    ],
    technology: {
      intro: 'The ERP System uses technologies suited to multi-module business operations and role-based access.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js', 'Express.js'] },
        { title: 'Database', icon: 'records', items: ['PostgreSQL'] },
        { title: 'Platform', icon: 'platform', items: ['REST APIs', 'JWT'] },
      ],
      closing: 'The technology foundation should be selected according to the organization\'s specific requirements and the accessibility needs of different stakeholders. The development approach focuses on creating an ERP environment capable of supporting connected business operations while maintaining usability, security, reliability, and organizational requirements.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Business processes, organizational requirements, users, departments, and operational needs are considered to establish the foundation of the ERP solution.' },
      { title: 'Strategy & Planning', description: 'The ERP structure and functional areas are planned around the organization\'s operational requirements, with emphasis on connecting business activities.' },
      { title: 'UI/UX Design', description: 'The interface is structured to provide users with accessible navigation and relevant functionality according to their responsibilities and workflows.' },
      { title: 'Development', description: 'The ERP environment is developed around business process management, centralized information, user roles, workflows, and administrative requirements.' },
      { title: 'Testing & Quality Assurance', description: 'The solution is evaluated with consideration for usability, reliability, security, accessibility, and the connected nature of business processes.' },
      { title: 'Deployment & Launch', description: 'The completed ERP environment is prepared as a centralized platform for managing the organization\'s business operations and information.' },
      { title: 'Support & Optimization', description: 'The scalable foundation provides scope for continued adaptation as business requirements, operational complexity, and digital needs evolve.' },
    ],
    results: {
      title: 'A centralized approach to organizational operations',
      paragraphs: [
        'ERP System establishes a centralized approach to managing organizational operations, processes, users, and business information.',
        'The solution helps create a more connected operational environment by bringing previously separated business functions under one framework.',
        'No specific numerical performance metrics were provided in the project information, so no quantitative results are being assumed.',
      ],
      bullets: [
        'Centralized business management',
        'More structured process organization',
        'Improved access to relevant business information',
        'Reduced dependence on disconnected business tools',
        'Connected workflows across business functions',
        'Better coordination between relevant departments',
        'Scalable foundation for increasing operational complexity',
      ],
    },
    highlights: [
      { label: 'Project', value: 'ERP System' },
      { label: 'Industry', value: 'Enterprise / Business Management' },
      { label: 'Product Type', value: 'ERP Software Solution' },
      { label: 'Core Focus', value: 'Business Operations, Process Management, Centralized Data & Workflow Management' },
      { label: 'Users', value: 'Business users, teams, departments & administrators' },
      { label: 'Key Capabilities', value: 'Business Process Management, Centralized Data, User & Role Management, Workflows, Reporting, Administrative Management' },
    ],
    faqs: [
      { q: 'What is an ERP System?', a: 'ERP System is a custom-developed enterprise resource planning solution designed to bring business operations, processes, information, users, and workflows together within one centralized digital environment.' },
      { q: 'Who can use an ERP solution?', a: 'ERP software can be relevant for small and medium-sized businesses, growing enterprises, service-based organizations, operations-focused companies, and organizations managing multiple departments.' },
      { q: 'What does ERP System manage?', a: 'The solution focuses on business process management, centralized data, users and roles, workflows, reporting, information access, and administrative operations.' },
      { q: 'Can ERP System be customized?', a: 'Yes. The solution is designed around the functional requirements of the organization, allowing the ERP environment to be configured according to business needs.' },
      { q: 'How does ERP System support business operations?', a: 'The ERP connects business processes and information within one system, providing a more structured environment for managing day-to-day operational activities.' },
      { q: 'How does ERP System manage user access?', a: 'Users can be organized according to their responsibilities, with role-based access helping determine the information and functionality available to different users.' },
      { q: 'Can ERP System support multiple departments?', a: 'Yes. The centralized environment is designed to connect relevant teams and departments through shared information and connected workflows.' },
      { q: 'Is ERP suitable for growing businesses?', a: 'An ERP system can provide a scalable digital foundation that supports increasing operational complexity as an organization develops.' },
    ],
    finalCta: {
      title: 'Need a Customized ERP Solution for Your Business?',
      description: 'Build a centralized digital environment around your organization\'s processes, users, information, and operational requirements.',
      button: 'Start Your Project',
    },
    seo: {
      title: 'ERP System — A Centralized Digital Platform for Managing Business Operations',
      description: 'ERP System is a tailored enterprise resource planning solution designed to bring business activities together within one connected digital environment.',
    },
  },
  {
    slug: 'loanly',
    route: '/loanly',
    name: 'Loanly',
    label: 'FinTech · Digital Lending Platform',
    headline: 'A Digital Lending Solution for Streamlining Loan Management',
    description:
      'Lonaly is a digital lending platform designed to organize loan-related activities within a centralized online environment. The solution brings lending workflows, applications, borrower information, documents, and related processes together in one connected system. It provides businesses with a structured operational foundation while creating an accessible digital channel for customers interacting with lending services.',
    contribution:
      'MyCloudPulse developed Lonaly as a centralized digital lending solution designed around the operational requirements of lending businesses.',
    heroCta: 'Explore Project',
    secondaryCta: 'Start Your Project',
    theme: 'fintech',
    deviceFrame: false,
    image: '/images/portfolio/loanly/hero-section.webp',
    imageAlt: 'Loanly digital lending platform for loan management',
    overview: {
      title: 'A custom digital lending solution for the loan journey',
      paragraphs: [
        'Lonaly is a custom digital lending solution developed around the operational requirements of businesses in the loan and finance sector.',
        'The platform provides digital infrastructure for managing activities across the loan journey, from capturing applicant information to maintaining loan-related records and managing associated processes.',
        'It is designed for lending companies, financial service providers, digital lending businesses, FinTech startups, loan management businesses, credit-focused organizations, and businesses looking to digitize their lending workflows.',
      ],
      facts: [
        { label: 'Industry', value: 'FinTech / Lending' },
        { label: 'Product Type', value: 'Digital Lending Platform' },
        { label: 'Focus', value: 'Loan Management, Lending Workflows, Applications & Digital Financial Services' },
      ],
    },
    challenge: {
      title: 'Lending activities spread across separate systems and manual procedures',
      paragraphs: [
        'Lending processes involve multiple interactions, information requirements, documents, and operational stages. When these activities are handled through separate systems or manual procedures, managing applications and related information can become more fragmented.',
        'Lending organizations also need to maintain borrower information, manage loan applications, organize supporting documents, and coordinate different stages of the lending workflow.',
        'The requirement was to create a centralized digital environment that could bring these activities together while also providing customers with a more accessible channel for interacting with lending services.',
      ],
      bullets: [
        'A centralized digital environment',
        'Loan activities brought together',
        'A more accessible channel for customers',
      ],
    },
    solution: {
      title: 'One Digital Environment for the Loan Journey',
      paragraphs: [
        'MyCloudPulse developed Lonaly as a centralized digital lending solution designed around the operational requirements of lending businesses.',
        'The platform brings loan applications, borrower information, documents, lending workflows, users, and loan-related records together within one connected environment.',
      ],
      bullets: [
        'Loan Application Management — The platform provides a digital environment for handling loan applications and managing the information associated with them throughout the lending process.',
        'Borrower Information Management — Relevant borrower information can be maintained within the centralized lending environment, providing an organized foundation for managing customer-related lending data.',
        'Loan Workflow Management — Different activities associated with lending can be structured into digital workflows, allowing organizations to manage the stages of their lending operations in a more systematic manner.',
        'Document & Information Handling — Supporting information and documentation can be handled through the centralized platform as part of the broader lending process.',
        'User & Role Management — Users can be organized according to their responsibilities, helping lending organizations maintain a structured working environment based on different functions.',
        'Centralized Loan Information — The system provides a central environment for maintaining information connected with lending activities and the loan process.',
      ],
    },
    features: [
      { icon: 'bill', title: 'Digital Loan Applications', description: 'Customers can submit required loan information through the digital platform, reducing dependence on entirely manual application procedures.' },
      { icon: 'records', title: 'Centralized Borrower Information', description: 'Borrower-related information can be maintained within the lending system, providing the organization with a structured source for relevant lending records.' },
      { icon: 'integration', title: 'Structured Lending Workflows', description: 'The lending process can be organized through digital workflows so different operational activities can follow a more systematic structure.' },
      { icon: 'content', title: 'Document Management', description: 'Supporting information and documentation can be handled through the centralized platform as part of the lending workflow.' },
      { icon: 'roles', title: 'Role-Based Operations', description: 'User and role management provides a way to organize access and responsibilities according to the functions performed by different users.' },
      { icon: 'accounting', title: 'Centralized Loan Records', description: 'Loan-related information can be maintained within the same digital environment, helping keep lending activities organized.' },
    ],
    experience: {
      title: 'A More Connected Lending Experience',
      subtitle: 'Customer-facing activity and business-side workflow in one environment.',
      paragraphs: [
        'Lonaly brings the lending journey into a single digital environment.',
        'For customers, this creates an accessible channel for submitting required information and interacting with the lending process. For lending organizations, it provides a centralized operational environment for managing applications, borrower information, and related lending activities.',
        'The experience focuses on connecting the customer-facing process with the business-side workflow instead of treating them as completely separate systems.',
      ],
    },
    journey: [
      { title: 'Access the Platform', description: 'Customers or authorized users access the digital lending environment to begin the relevant lending activity.' },
      { title: 'Submit Loan Information', description: 'The user provides the required information through the digital loan process.' },
      { title: 'Manage the Application', description: 'Submitted application information can be handled within the lending platform as it moves through the organization\'s process.' },
      { title: 'Continue the Lending Workflow', description: 'The application proceeds through the relevant workflow established by the lending organization.' },
      { title: 'Maintain Loan Information', description: 'Relevant loan and borrower information remains organized within the centralized system.' },
      { title: 'Manage the Lending Journey', description: 'The platform provides a digital environment for managing the relevant activities and information associated with the lending process.' },
    ],
    technology: {
      intro: 'Loanly uses a FinTech stack for loan applications, borrower records, and lending workflows.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js'] },
        { title: 'Database', icon: 'records', items: ['PostgreSQL'] },
        { title: 'Security & Docs', icon: 'shield', items: ['JWT', 'AWS S3'] },
      ],
      closing: 'The technology foundation needs to align with the requirements of the lending organization while maintaining a convenient experience for users interacting with the platform.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'The lending model, operational requirements, users, application processes, borrower information, and related business needs are considered to establish the foundation of the solution.' },
      { title: 'Strategy & Planning', description: 'The lending journey and its related workflows are structured to bring customer activities and business-side operations into one connected environment.' },
      { title: 'UI/UX Design', description: 'The interface is designed to provide users with an accessible and structured experience when submitting information and interacting with lending services.' },
      { title: 'Development', description: 'The platform is developed around loan applications, borrower information, lending workflows, documents, users, roles, and centralized loan-related information.' },
      { title: 'Testing & Quality Assurance', description: 'The solution is evaluated with attention to usability, information handling, reliability, responsiveness, and the requirements of a digital lending environment.' },
      { title: 'Deployment & Launch', description: 'The completed platform is prepared as a centralized digital environment through which customers and authorized users can interact with lending services.' },
      { title: 'Support & Optimization', description: 'The scalable foundation provides scope for continued adaptation as the lending organization\'s operational requirements develop.' },
    ],
    results: {
      title: 'A unified environment for lending operations',
      paragraphs: [
        'Lonaly provides a unified environment for managing lending applications, borrower information, loan-related records, documents, and operational workflows.',
        'By moving these activities into a centralized digital platform, the solution supports a more systematic approach to lending management while providing customers with a dedicated digital channel for interacting with the service.',
        'No specific numerical performance metrics were provided in the project information, so no quantitative results are being assumed.',
      ],
      bullets: [
        'Centralized loan management',
        'More structured lending workflows',
        'Better organization of borrower information',
        'Digital loan application management',
        'Centralized loan-related records',
        'More accessible customer interaction',
        'Reduced dependence on fragmented manual procedures',
        'Scalable digital lending infrastructure',
      ],
    },
    highlights: [
      { label: 'Project', value: 'Lonaly' },
      { label: 'Industry', value: 'FinTech / Lending' },
      { label: 'Product Type', value: 'Digital Lending Platform' },
      { label: 'Core Focus', value: 'Loan Management, Lending Workflows, Applications & Digital Financial Services' },
      { label: 'Users', value: 'Borrowers, lending teams & authorized users' },
      { label: 'Key Capabilities', value: 'Digital Loan Applications, Borrower Information, Lending Workflows, Document Management, User & Role Management, Centralized Loan Records' },
    ],
    faqs: [
      { q: 'What is Lonaly?', a: 'Lonaly is a digital lending platform designed to centralize loan applications, borrower information, lending workflows, documents, and related lending activities.' },
      { q: 'Who can use Lonaly?', a: 'The solution can be relevant for lending companies, financial service providers, digital lending businesses, FinTech startups, loan management businesses, and credit-focused organizations.' },
      { q: 'What does Lonaly manage?', a: 'The platform focuses on loan applications, borrower information, lending workflows, documents, users and roles, and centralized loan-related information.' },
      { q: 'Can Lonaly be customized?', a: 'Yes. The solution can be adapted according to the lending model and operational requirements of the organization.' },
      { q: 'How does Lonaly improve the lending process?', a: 'By bringing lending activities into a centralized digital environment, the platform provides a more structured way to manage applications, information, and workflows while giving customers an accessible online channel.' },
      { q: 'Does Lonaly support borrower information management?', a: 'Yes. Relevant borrower information can be maintained within the centralized lending environment as part of the overall loan management process.' },
      { q: 'Does the platform support document management?', a: 'Yes. Supporting information and documentation can be handled through the centralized platform as part of the broader lending process.' },
      { q: 'Can Lonaly support growing lending operations?', a: 'The platform provides a scalable digital foundation that can be adapted as the operational requirements of a lending organization develop.' },
    ],
    finalCta: {
      title: 'Build a Digital Lending Solution Around Your Business',
      description: 'Create a centralized lending platform designed around your loan processes, customer experience, operational workflows, and financial service requirements.',
      button: 'Start Your Project',
    },
    seo: {
      title: 'Loanly — A Digital Lending Solution for Streamlining Loan Management',
      description: 'Lonaly is a digital lending platform designed to organize loan-related activities within a centralized online environment.',
    },
  },
  ...addedPortfolioProjects,
  ...morePortfolioProjects,
  ...batchPortfolioProjects,
  ...continuedPortfolioProjects,
  ...newPortfolioCaseStudies,
];

export function getPortfolioDetail(slug: string) {
  return portfolioDetailProjects.find((project) => project.slug === slug);
}
