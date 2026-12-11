/** MyCloudPulse Digital page content — marketing arm landing */

const BADGE = 'https://mycloudpulse.com/assets/images/badges';

export const digitalPage = {
  seo: {
    title: 'MyCloudPulse Digital | Market your product with us',
    description:
      'MyCloudPulse Digital is the marketing arm of MyCloudPulse. We combine MarTech expertise and growth strategies to turn your technical foundation into a market-leading brand.',
  },

  hero: {
    eyebrow: 'MyCloudPulse Digital',
    titleLines: ['Marketing', 'That Delivers', 'Measurable Growth'],
    lead: 'From brand narrative to paid acquisition and MarTech — we turn product engineering into market authority.',
    ctaLabel: 'Explore the Website',
    ctaHref: '#growth-engine',
    secondaryCta: { label: 'Start a Conversation', href: '#digital-contact' },
    awards: [
      { name: 'Clutch', image: `${BADGE}/clutch-badge.png` },
      { name: 'GoodFirms', image: `${BADGE}/goodfirms-badge.png` },
      { name: 'DesignRush', image: `${BADGE}/designrush-badge.png` },
      { name: 'Top Developers', image: `${BADGE}/top-developers-badge.png` },
    ],
  },

  brand: {
    title: 'Build an Industry-Leading Brand',
    lead: 'Tell us where you are today — we will map the growth path that fits your product, market, and pipeline goals.',
    points: [
      'Product + marketing under one roof',
      'NDA-ready discovery in under 5 minutes',
      'Campaigns wired to revenue metrics',
    ],
  },

  roles: [
    'An existing MyCloudPulse client looking to scale my reach alongside development',
    'A past MyCloudPulse client looking to enhance my brand’s digital reach',
    'A product owner looking for both development and 360° marketing services',
    'A global enterprise seeking high-stakes digital infrastructure and visibility',
  ],

  powerhouse: {
    eyebrow: 'Our Full-Cycle Marketing Powerhouse',
    title: 'MyCloudPulse Digital is the marketing arm of our product engineering team.',
    text: 'We combine MarTech expertise and growth strategies to turn your technical foundation into a market-leading brand — not vanity metrics, but measurable share of voice, pipeline, and retention.',
    stats: [
      { value: '120%', label: 'Surge in Share of Voice' },
      { value: '30+', label: 'Countries Reached' },
      { value: '50+', label: 'Marketing Experts' },
      { value: '100+', label: 'Brands Amplified' },
      { value: '93%', label: 'Client Retention' },
    ],
  },

  services: {
    eyebrow: 'What We Deliver',
    title: 'A complete growth stack for digital products',
    lead: 'Strategy, creative, media, and measurement — orchestrated as one operating system for demand.',
    items: [
      {
        title: 'Brand & Positioning',
        text: 'Category narrative, visual identity systems, and messaging frameworks that earn trust with buyers and investors.',
        icon: '◈',
      },
      {
        title: 'Performance Media',
        text: 'Search, social, and programmatic campaigns optimized for CAC, LTV, and qualified pipeline — not just clicks.',
        icon: '◉',
      },
      {
        title: 'SEO & Content Systems',
        text: 'Technical SEO, content engines, and thought leadership that compound organic demand month over month.',
        icon: '◇',
      },
      {
        title: 'Conversion Experiences',
        text: 'Landing pages, funnels, and CRO experiments that turn traffic into demos, trials, and revenue.',
        icon: '▣',
      },
      {
        title: 'Lifecycle & CRM',
        text: 'Email, automation, and nurture journeys that keep customers engaged after the first conversion.',
        icon: '◎',
      },
      {
        title: 'Analytics & Attribution',
        text: 'Dashboards and attribution models so every rupee of spend maps back to product and sales outcomes.',
        icon: '⬡',
      },
    ],
  },

  process: {
    eyebrow: 'How We Work',
    title: 'From brief to market authority in four stages',
    steps: [
      {
        num: '01',
        title: 'Discover',
        text: 'Deep-dive into product, ICP, competitors, and current funnel health. We define the growth thesis before spend.',
      },
      {
        num: '02',
        title: 'Architect',
        text: 'Build the channel mix, creative system, and MarTech wiring — with clear KPIs for each horizon.',
      },
      {
        num: '03',
        title: 'Activate',
        text: 'Launch campaigns, content, and experiences. Weekly optimization loops keep CAC and quality in check.',
      },
      {
        num: '04',
        title: 'Scale',
        text: 'Double down on winners, expand markets, and hand sales a predictable, attributable pipeline.',
      },
    ],
  },

  impact: {
    title: 'Driving Impact on a Global Scale and National Stage',
    tabs: [
      {
        id: 'enterprise',
        label: 'Enterprise',
        logos: [
          { name: 'itvott', image: '/images/clients-logos/itvott-logo.webp' },
          { name: 'Capital Numbers', image: '/images/clients-logos/capital-numbers.svg' },
          { name: 'Veezpay', image: '/images/clients-logos/veezpay-logo.svg' },
          { name: 'CareSys Pro', image: '/images/clients-logos/caresys-logo.webp' },
          { name: 'BoomFlix', image: '/images/clients-logos/boomflix.webp' },
          { name: '1R FM', image: '/images/clients-logos/1rfm-logo-colored.svg' },
          { name: 'Circo', image: '/images/clients-logos/circo-logo.svg' },
          { name: 'QPay', image: '/images/clients-logos/qpay-logo.webp' },
        ],
      },
      {
        id: 'public',
        label: 'Public',
        logos: [
          { name: 'Bhagwant University', image: '/images/clients-logos/bhagwant-university.webp' },
          { name: '1R FM', image: '/images/clients-logos/1rfm-logo-colored.svg' },
          { name: 'itvott', image: '/images/clients-logos/itvott-logo.webp' },
          { name: 'Circo', image: '/images/clients-logos/circo-logo.svg' },
          { name: 'Capital Numbers', image: '/images/clients-logos/capital-numbers.svg' },
          { name: 'BoomFlix', image: '/images/clients-logos/boomflix.webp' },
        ],
      },
    ],
  },

  growthEngine: {
    id: 'growth-engine',
    eyebrow: 'our',
    title: '360°',
    titleAccent: 'growth engine',
    ctaLabel: 'Tell Us What You’re Looking For',
    ctaHref: '#digital-contact',
    pillars: [
      {
        title: 'Brand Strategy',
        text: 'Positioning, narrative, and market authority that make your product impossible to ignore.',
        image: '/images/hero-office.webp',
      },
      {
        title: 'Performance Marketing',
        text: 'Paid acquisition engines tuned for CAC efficiency and measurable pipeline growth.',
        image: '/images/solutions/ai-bg.webp',
      },
      {
        title: 'Content & SEO',
        text: 'Technical search architecture and content systems that compound organic demand.',
        image: '/images/ai-lab-compressed.webp',
      },
      {
        title: 'MarTech Stack',
        text: 'CRM, automation, and analytics wired so every campaign feeds product and sales.',
        image: '/images/case-fintech.webp',
      },
    ],
  },

  work: {
    eyebrow: 'Selected Outcomes',
    title: 'Growth stories engineered with product teams',
    items: [
      {
        title: 'QPay eWallet',
        category: 'Fintech · Acquisition',
        result: '3.2× lift in qualified installs',
        text: 'Performance creative + funnel CRO for a digital wallet competing in a crowded payments market.',
        image: '/images/portfolio-list/davypay.webp',
        href: '/case-study-qpay',
      },
      {
        title: '1R FM Platform',
        category: 'Media · Audience Growth',
        result: '2× organic session growth',
        text: 'SEO architecture and content engines that turned listeners into a durable owned audience.',
        image: '/images/solutions/1rfm-screen.webp',
        href: '/1rfm',
      },
      {
        title: 'AI Product Launch',
        category: 'SaaS · Go-to-Market',
        result: 'Pipeline in 45 days',
        text: 'Positioning, landing system, and paid social that put a new AI product in front of enterprise buyers.',
        image: '/images/solutions/ai-bg.webp',
        href: '/portfolio',
      },
    ],
  },

  industries: {
    eyebrow: 'The Industries We Serve',
    lead: 'We run these verticals as one integrated force so your growth maneuvers the algorithm and achieves market authority.',
    chips: ['Healthcare', 'FinTech', 'EdTech', 'Real Estate', 'E-Commerce', 'SaaS', 'Media', 'Logistics'],
    items: [
      {
        title: 'Healthcare & HealthTech',
        text: 'Expanding patient acquisition and engagement across digital medical networks through compliant, high-trust growth architectures.',
        image: '/images/industries/healthcare.svg',
      },
      {
        title: 'Public Sector & Governance',
        text: 'Delivering high-stakes digital infrastructure that scales citizen engagement for initiatives that shape the nation.',
        image: '/images/industries/education.svg',
      },
      {
        title: 'Fintech & Financial Services',
        text: 'Capturing consumer wallet share and accelerating customer acquisition for digital-first banking and payment solutions.',
        image: '/images/industries/finance.svg',
      },
      {
        title: 'SaaS & Global Tech',
        text: 'Scaling complex technology brands through technical precision and international market dominance.',
        image: '/images/industries/on-demand.svg',
      },
      {
        title: 'E-commerce & Consumer Retail',
        text: 'Removing every point of friction from the digital path to purchase for ambitious consumer brands.',
        image: '/images/industries/ecommerce.svg',
      },
      {
        title: 'Real Estate & Landmarks',
        text: 'Engineering digital presence for landmark properties with technical search and demand-generation systems.',
        image: '/images/industries/real-estate.svg',
      },
      {
        title: 'Media, EdTech & Publishing',
        text: 'Elevating authority and narrative reach for voices in digital learning and thought leadership.',
        image: '/images/industries/education.svg',
      },
      {
        title: 'Logistics & On-Demand',
        text: 'Building always-on acquisition loops for mobility, delivery, and marketplace platforms.',
        image: '/images/industries/transport.svg',
      },
    ],
  },

  testimonials: {
    eyebrow: 'Client Voices',
    title: 'Why product teams trust MyCloudPulse Digital',
    items: [
      {
        quote:
          'Project was done wisely by the team head and delivered as per the expectations and timelines.',
        name: 'Magdalena B',
        role: 'CEO at TraCert OU',
        image: 'https://mycloudpulse.com/assets/images/clients-images/magdalena-b.jpg',
      },
      {
        quote: 'Excellent Development Work, Communication and Project Management',
        name: 'Gloria Luna',
        role: 'Director at ENG',
        image: 'https://mycloudpulse.com/assets/images/clients-images/gloria-luna.jpg',
      },
      {
        quote: 'UI/UX Design & Web Dev for Financial Agency — outcomes that exceeded expectations.',
        name: 'Rony Keren',
        role: 'CTO at Liquidity-Capital',
        image: 'https://mycloudpulse.com/assets/images/clients-images/rony-keren.png',
      },
    ],
  },

  contact: {
    id: 'digital-contact',
    title: "Let's Map Out Your Market Authority.",
    lead: 'Share a few details — our Digital specialists respond with a tailored growth outline.',
    email: 'digital@mycloudpulse.com',
    responseLabel: 'Response Time',
    responseText: 'Typically within 5 minutes.',
  },
} as const;
