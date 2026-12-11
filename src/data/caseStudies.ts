export type CaseStudy = {
  slug: string;
  title: string;
  tab: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { value: string; label: string }[];
  image: string;
  logo?: string;
  tint: string;
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'yuvaastro',
    title: 'YuvaAstro',
    tab: 'YuvaAstro',
    industry: 'Astrology',
    summary:
      'A scalable digital astrology platform connecting users with verified astrologers through real-time chat and calls, personalized Kundali insights, horoscope guidance, and seamless access to Vedic astrology services.',
    challenge:
      'QPay needed a trustworthy wallet that could handle growth, settle quickly, and stay resilient under peak load.',
    solution:
      'MyCloudPulse delivered wallet management, realtime transactions, and cloud scalability with enterprise-grade security controls.',
    metrics: [
      { value: '80%', label: 'Faster astrologer discovery and consultation experience' },
      { value: '5X', label: 'Increase in concurrent chat and consultation sessions' },
    ],
    image: '/images/portfolio-list/astrology.webp',
    logo: '/images/clients-logos/yuvaastro-logo.webp',
    tint: '#f3ead2',
    featured: true,
  },
  {
    slug: 'js-nummerro',
    title: 'JC Nummerro',
    tab: 'JC Nummerro',
    industry: 'Astrology',
    summary:
      'A scalable digital numerology platform delivering personalized predictions, daily and monthly insights, Lo Shu analysis, and expert consultations through an intuitive and performance-ready user experience.',
    challenge:
      'The client wanted more than radio streaming: high availability, discovery, and concurrent listeners across devices.',
    solution:
      'We engineered low-latency live streaming, curated discovery, and a backend that expands with content and audience.',
    metrics: [
      { value: '85%', label: 'Faster access to personalized numerology insights' },
      { value: '4X', label: 'Increase in concurrent prediction and consultation sessions' },
    ],
    image: '/images/portfolio-list/jcchaudary.webp',
    logo: '/images/clients-logos/jclogo.webp',
    tint: '#d9f1f4',
    featured: true,
  },
  {
    slug: 'circo',
    title: 'Circo',
    tab: 'Circo',
    industry: 'Media',
    summary:
      'Connect, discover, and engage with a seamless social experience designed to bring people closer.',
    challenge:
      'The brand needed a mobile experience that felt premium on the shelf and reliable at checkout.',
    solution:
      'Our design and engineering team shipped an app-first commerce journey with catalog, personalization, and order tracking.',
    metrics: [
      { value: '90%', label: 'Faster app performance with optimized user experience' },
      { value: '5X', label: 'Increase in user engagement and concurrent interactions' },
    ],
    image: '/images/portfolio-list/circo.webp',
    logo: '/images/clients-logos/circo-logo.svg',
    tint: '#f7d7a8',
    featured: true,
  },
  {
    slug: 'boomflix',
    title: 'BoomFlix',
    tab: 'BoomFlix',
    industry: 'Media',
    summary:
      'Stream, discover, and enjoy endless entertainment with a next-generation digital streaming experience.',
    challenge:
      'Clinics needed an assistant that speeds documentation and patient routing without putting records at risk.',
    solution:
      'MyCloudPulse built a React AI copilot with guarded retrieval, appointment context, and telemedicine-ready handoff.',
    metrics: [
      { value: '95%', label: 'Faster video streaming performance with a seamless viewing experience' },
      { value: '10X', label: 'Increase in user engagement through personalized entertainment features' },
    ],
    image: '/images/portfolio-list/boomflix.webp',
    logo: '/images/clients-logos/boomflix.webp',
    tint: '#e8f1ff',
    featured: true,
  },
  {
    slug: 'tovride',
    title: 'TovRide',
    tab: 'TovRide',
    industry: 'Media',
    summary:
      'A smart ride-booking platform that connects passengers and drivers with fast, reliable, and seamless transportation solutions.',
    challenge:
      'Revenue teams were losing qualified interest in inboxes and spreadsheets before a human could respond.',
    solution:
      'We shipped scoring, enrichment, and next-best-action flows that sit on top of CRM and web capture.',
    metrics: [
      { value: '95%', label: 'Faster ride booking experience with optimized app performance' },
      { value: '5%', label: 'Improvement in user connectivity between riders and drivers' },
    ],
    image: '/images/portfolio-list/tovride.webp',
    tint: '#e7f6ee',
    featured: true,
  },
  {
    slug: 'parthremedies',
    title: 'Parth Remedies',
    tab: 'Parth Remedies',
    industry: 'Media',
    summary:
      'Discover trusted healthcare and wellness products with a modern digital platform designed for a seamless shopping experience.',
    challenge:
      'The team wanted TikTok-like creation and discovery, with a feed that actually learns what people watch.',
    solution:
      'MyCloudPulse delivered recording, editing, social loops, and recommendation models in one mobile experience.',
    metrics: [
      { value: '95%', label: 'Simplified access to healthcare and wellness products online' },
      { value: '6X', label: 'Enhanced user experience with smooth ordering and digital interactions' },
    ],
    image: '/images/portfolio-list/parth-remedies.webp',
    tint: '#fde8f0',
    featured: true,
  },
  {
    slug: 'qpay',
    title: 'QPay',
    tab: 'QPay',
    industry: 'Finance',
    summary:
      'A secure, scalable eWallet for fast digital payments across India, with realtime processing and compliance-ready architecture.',
    challenge:
      'Care teams were stitching together intake, follow-ups, and records across tools that did not match how they work.',
    solution:
      'We engineered a React product around real clinic routines, with room to layer AI assistance later.',
    metrics: [
      { value: '92%', label: 'Faster transaction processing & payment success' },
      { value: '4X', label: 'Increase in platform scale and active users' },
    ],
    image: '/images/portfolio-list/davypay.webp',
    logo: '/images/clients-logos/qpay-logo.webp',
    tint: '#eef6ea',
    featured: true,
  },
];
