/**
 * ============================================================================
 * HOMEPAGE CONTENT — edit this file to update marketing copy & SEO
 * ============================================================================
 * Marketing team: change titles, paragraphs, CTAs, lists, and SEO here.
 * Components read from this file — no React edits needed for copy changes.
 *
 * Related list data (edit those files for item-level updates):
 * - src/data/testimonials.ts  → client quotes
 * - src/data/industries.ts    → industries we serve cards
 * - src/data/caseStudies.ts   → solutions / case study cards
 * - src/data/company.ts       → phone, email, address, site name
 */

import { COMPANY_LEGAL, SITE_NAME, SITE_URL } from '@/data/company';

const PARTNER = '/images/partner-img';

export const homePage = {
  seo: {
    title: 'MyCloudPulse: Top IT Solutions, Mobile App, Web & Software',
    description:
      'MyCloudPulse Technology Pvt. Ltd. delivers cutting-edge IT solutions including mobile app, web development, software development, and more. Experience digital transformation.',
    keywords: [
      'MyCloudPulse Technology',
      'software development company',
      'IT consulting company',
      'custom software development',
      'mobile app development company',
      'web development company',
      'AI development services',
      'artificial intelligence solutions',
      'enterprise software development',
      'SaaS development company',
      'cloud solutions provider',
      'managed IT services',
      'IT staff augmentation services',
      'dedicated development team',
      'custom app development',
      'iOS app development',
      'Android app development',
      'Flutter app development',
      'React Native development',
      'full stack development services',
      'web application development',
      'software development company India',
      'IT company Jaipur',
      'technology solutions provider',
      'digital transformation services',
      'business automation solutions',
      'healthcare software development',
      'fintech software development',
      'ecommerce development services',
      'on demand app development',
      'enterprise application development',
      'API development services',
      'UI UX design services',
      'software consulting services',
    ],
    authors: [COMPANY_LEGAL],
    canonical: SITE_URL,
    openGraphUrl: `${SITE_URL}/`,
    siteName: SITE_NAME,
    locale: 'en_US',
    robots: { index: true, follow: true },
  },

  clients: [
    // tone: 'light' = mostly white logo (light chip + invert); 'dark' = colored logo (dark chip, no invert)
    { name: 'itvott', image: '/images/clients-logos/itvott-logo.webp', tone: 'dark' as const },
    { name: 'Capital Numbers', image: '/images/clients-logos/capital-numbers.svg', tone: 'dark' as const },
    { name: 'Veezpay', image: '/images/clients-logos/veezpay-logo.svg', tone: 'dark' as const },
    { name: 'Bhagwant University', image: '/images/clients-logos/bhagwant-university.webp', tone: 'light' as const },
    { name: 'CareSys Pro', image: '/images/clients-logos/caresys-logo.webp', tone: 'dark' as const },
    { name: 'BoomFlix', image: '/images/clients-logos/boomflix.webp', tone: 'dark' as const },
    { name: '1R FM', image: '/images/clients-logos/1rfm-logo-colored.svg', tone: 'dark' as const },
    { name: 'Circo', image: '/images/clients-logos/circo-logo.svg', tone: 'dark' as const },
  ],

  hero: {
    ariaLabel: 'Featured services',
    slidesAriaLabel: 'Hero slides',
    slides: [
      {
        label: '01',
        name: 'Agentic AI',
        kicker: 'Agentic AI',
        title: 'Agentic AI & AI Agents',
        text: 'Sales agents, support agents, HR agents, workflow agents, AI assistants',
        cta: 'Explore Agentic AI & AI Agents',
        href: '/ai-development',
        image: '/images/hero-images/agentic-ai-and-ai-agents.webp',
      },
      {
        label: '02',
        name: 'Generative AI',
        kicker: 'Generative AI',
        title: 'Generative AI Development',
        text: 'Enterprise chatbots, RAG, document AI, knowledge assistants',
        cta: 'Explore AI Development',
        href: '/ai-development',
        image: '/images/hero-images/generative-ai-development.webp',
      },
      {
        label: '03',
        name: 'AI Automation',
        kicker: 'AI Automation',
        title: 'AI Automation',
        text: 'Automate CRM, email, customer support, operations, finance workflows',
        cta: 'Explore AI Automation',
        href: '/ai-development',
        image: '/images/hero-images/ai-automation.webp',
      },
      {
        label: '04',
        name: 'AI Integration',
        kicker: 'AI Integration',
        title: 'AI Integration Services',
        text: 'Integrate LLMs/AI into existing web, mobile, CRM and ERP systems',
        cta: 'Explore AI Services',
        href: '/ai-development',
        image: '/images/hero-images/ai-integration-services.webp',
      },
      {
        label: '05',
        name: 'Mobile App',
        kicker: 'Mobile App',
        title: 'Mobile App Development',
        text: 'Build fast, secure, and scalable mobile apps with seamless user experiences across iOS, Android, and cross-platform platforms.',
        cta: 'Explore App Development',
        href: '/application-development',
        image: '/images/hero-images/mobile-app-development.webp',
      },
      {
        label: '06',
        name: 'ERP & CRM',
        kicker: 'ERP & CRM',
        title: 'ERP & CRM Development',
        text: 'Streamline business operations with customized ERP and CRM solutions designed to improve productivity, automation, and customer management.',
        cta: 'Explore ERP & CRM Development',
        href: '/erp-software-development',
        image: '/images/hero-images/erp-and-crm-development.webp',
      },
      {
        label: '07',
        name: 'AI Apps',
        kicker: 'AI Powered App',
        title: 'AI Powered App Development',
        text: 'Create intelligent applications with AI-driven automation, personalization, and advanced data-powered experiences.',
        cta: 'Explore AI App Development',
        href: '/ai-development',
        image: '/images/hero-images/ai-powered-app-development.webp',
      },
      {
        label: '08',
        name: 'Low-Code',
        kicker: 'Low-Code No-Code',
        title: 'Low-Code No-Code Development',
        text: 'Build scalable applications faster with flexible low-code and no-code platforms that reduce development time and costs.',
        cta: 'Explore Low-Code No-Code Development',
        href: '/web-development',
        image: '/images/hero-images/low-code-no-code-development.webp',
      },
    ],
    caps: [
      {
        slug: 'agentic-ai',
        title: 'Agentic AI & AI Agents',
        text: 'Sales agents, support agents, HR agents, workflow agents, AI assistants.',
        viewLabel: 'Explore Agentic AI & AI Agents',
        href: '/ai-development',
      },
      {
        slug: 'generative-ai',
        title: 'Generative AI Development',
        text: 'Enterprise chatbots, RAG, document AI, knowledge assistants.',
        viewLabel: 'Explore AI Development',
        href: '/ai-development',
      },
      {
        slug: 'ai-automation',
        title: 'AI Automation',
        text: 'Automate CRM, email, customer support, operations, finance workflows.',
        viewLabel: 'Explore AI Automation',
        href: '/ai-development',
      },
      {
        slug: 'ai-integration',
        title: 'AI Integration Services',
        text: 'Integrate LLMs/AI into existing web, mobile, CRM and ERP systems.',
        viewLabel: 'Explore AI Services',
        href: '/ai-development',
      },
      {
        slug: 'mobile-app-development',
        title: 'Mobile App Development',
        text: 'Build fast, secure, and scalable mobile apps with seamless user experiences across iOS, Android, and cross-platform platforms.',
        viewLabel: 'Explore Mobile Development',
        href: '/application-development',
      },
      {
        slug: 'erp-and-crm-development',
        title: 'ERP & CRM Development',
        text: 'Streamline business operations with customized ERP and CRM solutions designed to improve productivity, automation, and customer management.',
        viewLabel: 'Explore ERP & CRM',
        href: '/erp-software-development',
      },
      {
        slug: 'ai-powered-app-development',
        title: 'AI Powered App Development',
        text: 'Create intelligent applications with AI-driven automation, personalization, and advanced data-powered experiences.',
        viewLabel: 'Explore AI App Development',
        href: '/ai-development',
      },
      {
        slug: 'low-code-no-code-development',
        title: 'Low-Code No-Code',
        text: 'Build scalable applications faster with flexible low-code and no-code platforms that reduce development time and costs.',
        viewLabel: 'Explore LC & NC Development',
        href: '/web-development',
      },
    ],
  },

  transform: {
    titleLine1: 'Beyond development.',
    titleLine2: 'We deliver transformation.',
    viewAllLabel: 'View all services',
    viewAllHref: '/services',
    items: [
      {
        id: 'consult',
        title: 'UI/UX Design',
        text: 'Create user-centric digital experiences with intuitive interfaces, seamless user journeys, and modern designs that improve usability, engagement, and business performance.',
        href: '/ui-ux-design',
        cta: 'Explore UI/UX Design',
      },
      {
        id: 'product',
        title: 'Software Development',
        text: 'Build powerful, reliable, and customized software solutions that help businesses automate, scale, and innovate.',
        href: '/web-development',
        cta: 'Explore Software Development',
      },
      {
        id: 'ai',
        title: 'Managed IT Services',
        text: 'Optimize your technology infrastructure with end-to-end IT management, support, and solutions that keep your business running smoothly.',
        href: '/ai-development',
        cta: 'Explore Managed IT Services',
      },
      {
        id: 'cloud',
        title: 'Digital Transformations',
        text: 'Transform your business with innovative digital solutions that improve efficiency, automation, and customer experiences.',
        href: '/cloud-services',
        cta: 'Explore Digital Transformations',
      },
    ],
  },

  solutions: {
    title: 'Innovation, engineered by MyCloudPulse.',
    lead: 'Custom-built software and ready-made solutions, shipped for production.',
    viewAllLabel: 'View all solutions',
    viewAllHref: '/portfolio',
  },

  industries: {
    title: 'Industries We Serve',
    lead: 'Being a leading IT services provider, we offer custom IT solutions for a wide range of industries, including:',
    viewAllLabel: 'View all industries',
    viewAllHref: '/industries',
  },

  lifeAt: {
    title: 'Life @ MyCloudPulse',
    linkLabel: 'Cloudpulsers Life',
    linkHref: '/about',
    hangoutTitle: 'Hangout Time',
    quote: '“ A Milestone Achieved, and Many More to Follow... ”',
    anniversaryTitleBefore: 'Celebrating',
    anniversaryHighlight: '1st Work Anniversary',
    anniversaryTitleAfter: '2025',
    anniversaryImage: '/images/life/celebration.svg',
    anniversaryImageAlt: '1st Work Anniversary',
    columns: [
      {
        kind: 'photos' as const,
        shots: [
          { src: '/images/life/life3.webp', alt: 'MyCloudPulse team hangout' },
          { src: '/images/life/two_men_event_photo.webp', alt: 'Cloudpulsers at an event' },
        ],
      },
      {
        kind: 'photos' as const,
        shots: [
          { src: '/images/life/group_photo_five_women.webp', alt: 'MyCloudPulse team celebration' },
          { src: '/images/life/three_girls_selfie.webp', alt: 'Life at MyCloudPulse' },
        ],
      },
      { kind: 'hangout' as const, src: '/images/life/two_friends_table_photo.webp', alt: 'Hangout time at MyCloudPulse' },
      {
        kind: 'photos' as const,
        shots: [
          { src: '/images/life/life1.webp', alt: 'MyCloudPulse Code Create Connect' },
          { src: '/images/life/life2.webp', alt: 'Office culture at MyCloudPulse' },
        ],
      },
      { kind: 'anniv' as const },
    ],
  },

  whyHire: {
    title: 'Why Hire Dedicated Programmers for Your Next Project?',
    lead: 'Choosing a dedicated development team for hire brings various benefits to your business.',
    items: [
      {
        title: 'Hire Dedicated Developers',
        text: 'Partner with skilled dedicated developers who understand your business goals and deliver customized software solutions. Get access to experienced professionals who focus exclusively on your project, ensuring better communication, faster development, and high-quality results. Build scalable, secure, and reliable digital products with a team aligned with your vision and long-term objectives.',
      },
      {
        title: 'Hire Mobile App Developers',
        text: 'Create powerful and engaging mobile applications with experienced iOS, Android, and cross-platform developers. Our experts build feature-rich apps with modern technologies, intuitive interfaces, and seamless performance. From initial concept to deployment, dedicated mobile developers help you deliver secure, user-friendly, and scalable applications that enhance customer engagement and business growth.',
      },
      {
        title: 'Hire Full Stack Developers',
        text: 'Build complete web applications with full stack developers skilled in frontend, backend, databases, APIs, and cloud technologies. They handle every aspect of development, from designing responsive interfaces to creating powerful backend systems. Get flexible expertise to develop scalable, secure, and high-performing solutions that support your business requirements and digital transformation goals.',
      },
      {
        title: 'Hire AI & Machine Learning Developers',
        text: 'Develop intelligent applications with AI and machine learning experts who create smart, automated, and data-driven solutions. Our developers help integrate AI capabilities such as predictive analytics, automation, natural language processing, and intelligent recommendations. Transform your business operations with advanced technologies designed to improve efficiency, decision-making, and customer experiences.',
      },
      {
        title: 'Hire Cloud & DevOps Engineers',
        text: 'Optimize your digital infrastructure with experienced cloud and DevOps engineers who specialize in deployment, automation, security, and scalability. They help businesses build reliable cloud environments, streamline development workflows, and improve application performance. Achieve faster releases, better system stability, and efficient operations with modern cloud and DevOps practices.',
      },
      {
        title: 'Hire UI/UX & QA Experts',
        text: 'Create exceptional digital experiences with skilled UI/UX designers and QA specialists focused on usability and quality. Designers build intuitive interfaces that improve user engagement, while QA experts ensure your applications are secure, reliable, and bug-free. Deliver polished digital products with better performance, smooth functionality, and enhanced user satisfaction.',
      },
    ],
    ctas: [
      { label: 'Schedule a Free Consultation', variant: 'primary' as const },
      { label: 'Explore AI Services', href: '/ai-development', variant: 'outline' as const },
    ],
  },

  partners: {
    title: 'Our Partners',
    lead: 'We understand trusting a third party to upscale your in-house team and work on your projects is difficult.',
    items: [
      { name: 'Fastpix', image: `${PARTNER}/fastpix.svg`, tone: 'dark' as const },
      { name: 'Agile-Labs', image: `${PARTNER}/agile-labs.webp`, tone: 'light' as const },
      { name: 'Sale Assist', image: `${PARTNER}/saleassist.svg`, tone: 'dark' as const },
    ],
  },

  hireDevelopers: {
    title: 'Hire Developers to Meet Your Tech Needs',
    lead: 'Find it difficult to keep pace with the evolving technology? We have a team of developers who can meet your technological needs. From HTML, CSS, to Artificial Intelligence, Machine Learning, you can connect with us to outsource your project.',
    tech: [
      { name: 'Kotlin', icon: '/images/industries/food-delivery/stack/kotlin.svg' },
      { name: 'Java', icon: '/images/industries/food-delivery/stack/java.svg' },
      { name: 'Dart', icon: '/images/technology-logos/dart.webp' },
      { name: 'React Native', icon: '/images/industries/food-delivery/stack/react.svg' },
      { name: 'JavaScript', icon: '/images/technology-logos/javascript.webp' },
      { name: 'Python', icon: '/images/industries/food-delivery/stack/python.svg' },
      { name: 'Salesforce', icon: '/images/technology-logos/salesforce.webp' },
      { name: 'Django', icon: '/images/technology-logos/django.webp' },
      { name: 'PHP', icon: '/images/technology-logos/php.webp' },
      { name: 'Ruby', icon: '/images/technology-logos/ruby.webp' },
      { name: 'C#', icon: '/images/technology-logos/csharp.webp' },
      { name: 'Next.Js', icon: '/images/industries/food-delivery/stack/nextjs.svg' },
      { name: 'AngularJS', icon: '/images/technology-logos/angular.webp' },
      { name: 'WordPress', icon: '/images/technology-logos/wordpress.webp' },
      { name: 'Blockchain', icon: '/images/technology-logos/blockchain.webp' },
      { name: 'Magento', icon: '/images/technology-logos/magento.webp' },
      { name: 'Node Js', icon: '/images/industries/food-delivery/stack/nodejs.svg' },
      { name: 'Flutter', icon: '/images/technology-logos/flutter.webp' },
      { name: 'Shopify', icon: '/images/technology-logos/shopify.webp' },
      { name: 'AWS', icon: '/images/industries/food-delivery/stack/aws.svg' },
      { name: '.Net', icon: '/images/industries/food-delivery/stack/dotnet.svg' },
    ],
  },

  excellence: {
    leftTitle: 'Where Excellence Meets Recognition',
    leftLead:
      'Consistently Recognized as an Industry Leader for Our Commitment to Excellence. Join Our Journey of Distinction',
    meetLine1: 'Meet',
    meetLine2: 'MyCloudPulse',
    badges: [
      { name: 'Clutch', image: '/images/excellence/clutch-badge.png' },
      { name: 'DesignRush', image: '/images/excellence/designrush-badge.png' },
      { name: 'GoodFirms', image: '/images/excellence/goodfirms-badge.png' },
      { name: 'Top Developers', image: '/images/excellence/top-developers-badge.png' },
    ],
    stats: [
      { value: '18+ Yrs', label: 'Experienced Team', icon: '/images/icons/experienced-development-team.svg' },
      { value: '50+', label: 'Happy Clients', icon: '/images/icons/happy-customers.svg' },
      { value: '2500+', label: 'No. of Coffee Sips with Clients', icon: '/images/icons/coffee.svg' },
      { value: '12,97,000+', label: 'Lines of Logic and Breakthroughs', icon: '/images/icons/code.svg' },
      { value: '24x7', label: 'Dedicated Support', icon: '/images/icons/dedicated-support-meeting.svg' },
      { value: '20+', label: 'Active Accounts', icon: '/images/icons/active-accounts.svg' },
      { value: '100+', label: 'Projects Completed', icon: '/images/icons/projects-completed.svg' },
      { value: '90+', label: 'Training Programs Conducted', icon: '/images/icons/training-programs.svg' },
      { value: '95%', label: 'Customer Retention Rate', icon: '/images/icons/customer-retention.svg' },
    ],
  },

  engagement: {
    title: 'Flexible Engagement Models to Suit Your Needs',
    lead: 'Find the Perfect Solution for Your Project, Whether You Need a Fully Managed Team, Staff Augmentation, or a Fixed-Price Approach.',
    ctaLabel: 'Get Quote',
    ctaHref: '/contact',
    models: [
      {
        title: 'Managed Team',
        badge: 'Best for long-term products',
        text: 'Dedicated, skilled team managed by MyCloudPulse delivering end-to-end project execution.',
        points: [
          'Complete project ownership and accountability',
          'Seamless communication with a single point of contact',
          'Flexible resource scaling as per project needs',
          'Faster delivery with proven processes',
        ],
      },
      {
        title: 'Staff Augmentation',
        badge: 'Best for speed & flexibility',
        text: 'Extend your in-house capabilities with our expert IT professionals on-demand.',
        points: [
          'Quick access to skilled talent',
          'Full control over team operations',
          'Cost-effective alternative to full-time hiring',
          'Rapid scalability for short or long-term needs',
          'Zero recruitment and training hassle',
        ],
      },
      {
        title: 'Fixed Cost',
        badge: 'Best for defined scope',
        text: 'Predefined project scope and timeline with transparent, predictable pricing structure.',
        points: [
          'Clear budget and cost certainty',
          'Defined deliverables and timelines',
          'Minimal client supervision required',
          'Ideal for well-defined projects',
          'Ensures accountability and performance',
        ],
      },
    ],
  },

  clientWords: {
    title: 'Encouraging Words from our Clients',
    lead: 'Words that motivate us to work hard and deliver exceptional outcomes...',
  },

  latestStories: {
    title: 'Latest Stories',
    viewAllLabel: 'View all stories',
    viewAllHref: '/blog',
    items: [
      {
        title: 'How to Choose the Right AI Model for Your Business: A Complete Selection Guide',
        category: 'AI',
        date: '2026-08-18',
        displayDate: 'August 18, 2026',
        href: 'https://mycloudpulse.com/blog/how-to-choose-the-right-ai-model-for-your-business/',
        image: 'https://mycloudpulse.com/blog/wp-content/uploads/2026/08/how_to_choose_the_right_ai_model_750x392.jpg',
      },
      {
        title: 'AI-Powered Business Integration: Technologies, Use Cases & Implementation Guide',
        category: 'AI',
        date: '2026-08-17',
        displayDate: 'August 17, 2026',
        href: 'https://mycloudpulse.com/blog/ai-powered-business-integration-technologies/',
        image: 'https://mycloudpulse.com/blog/wp-content/uploads/2026/08/ai_powered_business_integration_750x392.jpg',
      },
      {
        title: 'A Complete Guide to HR Management Software Development',
        category: 'Software Development',
        date: '2026-08-13',
        displayDate: 'August 13, 2026',
        href: 'https://mycloudpulse.com/blog/hr-management-software-development/',
        image:
          'https://mycloudpulse.com/blog/wp-content/uploads/2026/08/ai_hr_management_software_development_750x3921.jpg',
      },
    ],
  },

  footerContact: {
    formTitle: "Let's start a new project together!",
    formLead: 'Reach out and we will get in touch within 15 min.',
    visitEyebrow: 'Come See Us',
    visitTitle: "Let's build a Masterpiece Together!!",
    officeLabel: 'Corporate Office',
    writeLabel: 'Write us at',
    callLabel: 'Call us at',
    phoneDisplay: '+91 - 890 581 7413',
    followTitle: 'Follow Us',
    trustLead:
      'Empowering startups, SMEs and enterprises with AI-powered, scalable and future-ready digital solutions.',
    trustPoints: [
      'NDA-Protected Consultation',
      'Dedicated Technology Experts',
      'Global Delivery Capabilities',
    ],
  },
} as const;

/** Convenience re-exports used across the site */
export const clients = homePage.clients;
export const latestStories = homePage.latestStories.items;
