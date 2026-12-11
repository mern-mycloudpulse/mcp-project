export type PortfolioProject = {
  name: string;
  initials: string;
  logo?: string;
  description: string;
  href?: string;
  category: string;
  image: string;
  imageAlt: string;
  accent: 'blue' | 'violet' | 'rose' | 'green' | 'amber' | 'cyan';
};

export const portfolioProjects: PortfolioProject[] = [
  {
    name: 'Tovride',
    initials: 'T',
    logo: '/images/portfolio-logos/tovride-logo.webp',
    description:
      'A smart ride-booking platform that connects passengers and drivers with fast, reliable, and seamless transportation solutions.',
    href: '/tovride',
    category: 'Mobility',
    image: '/images/portfolio-list/tovride.webp',
    imageAlt: 'Tovride passenger and driver mobile application screens',
    accent: 'blue',
  },
  {
    name: 'CarePulse',
    initials: 'CP',
    description:
      'Digital healthcare solution designed to connect users with intuitive and accessible care experiences.',
    category: 'Healthcare',
    image: '/images/solutions/healthcare.svg',
    imageAlt: 'CarePulse digital healthcare experience',
    accent: 'cyan',
  },
  {
    name: 'Boomflix',
    initials: 'B',
    logo: '/images/portfolio-logos/boomflix-logo.webp',
    description:
      'Stream, discover, and enjoy endless entertainment with a next-generation digital streaming experience.',
    href: '/boomFlix',
    category: 'Media & Entertainment',
    image: '/images/portfolio-list/boomflix.webp',
    imageAlt: 'Boomflix entertainment and streaming mobile application screens',
    accent: 'rose',
  },
  {
    name: 'ParthRemedies',
    initials: 'PR',
    logo: '/images/portfolio-logos/parthremedies-logo.webp',
    description:
      'Discover trusted healthcare and wellness products with a modern digital platform designed for a seamless shopping experience.',
    href: '/parth-remedies',
    category: 'Healthcare Commerce',
    image: '/images/portfolio-list/parth-remedies.webp',
    imageAlt: 'Parth Remedies healthcare commerce mobile application screens',
    accent: 'green',
  },
  {
    name: 'Bhagwat University',
    initials: 'BU',
    logo: '/images/portfolio-logos/bhagwant-university-logo.webp',
    description:
      'Digital education platform supporting learning, academic resources, and student engagement.',
    href: '/bhagwant-university',
    category: 'Education',
    image: '/images/portfolio-logos/bhagwant-university-logo.webp',
    imageAlt: 'Bhagwant University identity',
    accent: 'amber',
  },
  {
    name: 'Jcchaudhary',
    initials: 'JC',
    logo: '/images/portfolio-logos/jcchaudhary-logo.webp',
    description:
      'Digital platform delivering professional services, information, and streamlined user experiences.',
    href: '/jcchaudary',
    category: 'Digital Advisory',
    image: '/images/portfolio-list/jcchaudary.webp',
    imageAlt: 'Jcchaudhary personalized guidance mobile application screens',
    accent: 'violet',
  },
  {
    name: 'TaanaBaana',
    initials: 'TB',
    logo: '/images/portfolio-logos/tanaabaana-logo.webp',
    description:
      'Digital textile and fashion platform built around products, collections, and industry experiences.',
    category: 'Retail & Fashion',
    image: '/images/solutions/tanaabaana.webp',
    imageAlt: 'TaanaBaana digital product experience',
    accent: 'rose',
  },
  {
    name: 'Circo',
    initials: 'C',
    logo: '/images/portfolio-logos/circo-logo.webp',
    description:
      'Connect, discover, and engage with a seamless social experience designed to bring people closer.',
    href: '/circo',
    category: 'Social Media',
    image: '/images/portfolio-list/circo.webp',
    imageAlt: 'Circo social content mobile application screens',
    accent: 'violet',
  },
];
