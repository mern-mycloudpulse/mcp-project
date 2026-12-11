/** Header mega-menu content — edit labels/links here for marketing updates. */

import { digitalNav } from '@/data/digital/nav';
import { portfolioProjects, type PortfolioProject } from '@/data/portfolio/showcase';

export { portfolioProjects };
export type { PortfolioProject };

export type MegaLink = { label: string; href?: string; icon?: string };

export type MegaResource = {
  title: string;
  href: string;
  image?: string;
  imageAlt?: string;
  icon?: string;
  description?: string;
};

export type MegaPanel = {
  id: string;
  label: string;
  href: string;
  links: MegaLink[];
  heading?: string;
  viewAll?: { label: string; href: string };
  resources?: MegaResource[];
};

export type MegaColumn = {
  id: string;
  links: MegaLink[];
};

export type MegaPromo = {
  title: string;
  titleAccent: string;
  button: string;
  href: string;
  image: string;
  imageAlt: string;
};

export type MegaItem = {
  id: string;
  label: string;
  href: string;
  layout?: 'default' | 'columns' | 'columns-featured' | 'portfolio' | 'resources';
  panels: MegaPanel[];
  columns?: MegaColumn[];
  projects?: PortfolioProject[];
  promo?: MegaPromo;
  cta?: { text: string; button: string; href: string };
  featured: {
    eyebrow: string;
    title: string;
    description?: string;
    href: string;
    linkLabel: string;
    image: string;
    imageAlt: string;
  };
};

const pulseAiLinks: MegaLink[] = [
  { label: 'AI Agent Development', href: '/ai-agent-development', icon: 'bot' },
  { label: 'AI and ML Consulting', href: '/ai-ml-consulting-services', icon: 'brain' },
  { label: 'AI Chatbot Development', href: '/ai-chatbot-development-services', icon: 'messages' },
  { label: 'AI Consulting Services', href: '/ai-development', icon: 'sparkles' },
  { label: 'AI Deployment Services', href: '/ai-deployment-services', icon: 'upload' },
  { label: 'AI Integration Services', href: '/ai-integration-services', icon: 'plug' },
  { label: 'AI Model Development', href: '/ai-model-development', icon: 'network' },
  { label: 'AI Software Development', href: '/ai-software-development-services', icon: 'code' },
  { label: 'AI-Powered Mobile App Development', href: '/ai-mobile-app-development-services', icon: 'smartphone' },
  { label: 'Generative AI Development', href: '/generative-ai-development', icon: 'wand' },
  { label: 'LLM Development Services', href: '/llm-development-services', icon: 'book' },
  { label: 'Prompt Coding', href: '/prompt-coding-services', icon: 'terminal' },
  { label: 'Video Coding Development', href: '/video-coding-services', icon: 'video' },
];

const dataAnalyticsLink: MegaLink = { label: 'Data Analytics', href: '/data-science-analytics-services', icon: 'chart' };

const serviceLinks: MegaLink[] = [
  { label: 'Product Development Services', href: '/product-development-services', icon: 'box' },
  { label: 'UI/UX Design', href: '/ui-ux-design', icon: 'pen' },
  { label: 'Application Development', href: '/application-development', icon: 'smartphone' },
  { label: 'Software Development', href: '/software-development', icon: 'code' },
  { label: 'QA and Testing', href: '/qa-and-testing', icon: 'shieldCheck' },
  { label: 'DevOps', href: '/devops', icon: 'git' },
  { label: 'Product Management', href: '/digital-product-management', icon: 'clipboard' },
  { label: 'Managed IT Services', href: '/managed-it-services', icon: 'server' },
  { label: 'IT Outsourcing', href: '/it-outsourcing', icon: 'users' },
  { label: 'Cloud', href: '/cloud-services', icon: 'cloud' },
  { label: 'Cybersecurity', href: '/cybersecurity-services', icon: 'shield' },
  { label: 'Blockchain', href: '/blockchain-app-development', icon: 'link' },
  { label: 'Digital Marketing', href: '/digital-marketing-services', icon: 'chart' },
  { label: 'Web Development', href: '/web-development', icon: 'code' },
  { label: 'IoT', href: '/iot-app-development', icon: 'cpu' },
  { label: 'AR/VR', href: '/ar-vr-app-development', icon: 'glasses' },
  { label: 'IT Consulting', href: '/it-consulting-services', icon: 'briefcase' },
  { label: 'Software Consulting', href: '/software-development-consulting', icon: 'messages' },
  { label: 'FinTech Consulting', href: '/fintech-consulting-services', icon: 'landmark' },
  { label: 'Mobile Consulting', href: '/mobile-app-consulting-services', icon: 'smartphone' },
  { label: 'Big Data', href: '/big-data-services', icon: 'database' },
  dataAnalyticsLink,
];

const elearningLink: MegaLink = { label: 'E-Learning', href: '/elearning-app-development', icon: 'graduation' };

const industryLinks: MegaLink[] = [
  { label: 'Wearables', href: '/wearable-devices-app-development', icon: 'watch' },
  { label: 'Fitness', href: '/fitness-app-development-services', icon: 'dumbbell' },
  { label: 'On-Demand', href: '/on-demand-app-development', icon: 'clock' },
  { label: 'Restaurant', href: '/restaurant-app-development', icon: 'utensils' },
  { label: 'Construction', href: '/construction-software-development-services', icon: 'hardHat' },
  { label: 'Politics', href: '/political-app-development', icon: 'landmark' },
  { label: 'EMobility', href: '/emobility-technology-solutions', icon: 'ev' },
  { label: 'Logistics', href: '/logistics-software-development-services', icon: 'truck' },
  { label: 'Agriculture', href: '/agriculture-software-development-services', icon: 'sprout' },
  { label: 'Automotive', href: '/automotive-software-development-services', icon: 'car' },
  { label: 'Finance', href: '/finance', icon: 'wallet' },
  { label: 'Entertainment', href: '/entertainment-app-development', icon: 'clapper' },
  { label: 'Education', href: '/education-app-development', icon: 'graduation' },
  { label: 'Events', href: '/event-app-development', icon: 'calendar' },
  { label: 'Manufacturing', href: '/manufacturing-it-services', icon: 'factory' },
  { label: 'Energy', href: '/energy', icon: 'zap' },
  { label: 'OTT', href: '/ott-app-development', icon: 'play' },
  { label: 'Food Delivery', href: '/food-delivery-app-development', icon: 'bike' },
  { label: 'Supply Chain', href: '/supply-chain-services', icon: 'package' },
  { label: 'Gaming', href: '/mobile-game-app-development-services', icon: 'gamepad' },
  { label: 'Ecommerce', href: '/ecommerce', icon: 'cart' },
  { label: 'Travel', href: '/travel-app-development', icon: 'plane' },
  { label: 'Real Estate', href: '/real-estate-app-development', icon: 'building' },
  { label: 'Magazine & Newspaper', href: '/magazine-and-newspaper-app-development', icon: 'newspaper' },
  { label: 'Social Media', href: '/social-media-app-development', icon: 'users' },
  { label: 'Aviation', href: '/aviation-software-development-services', icon: 'plane' },
  { label: 'CSR', href: '/csr-technology-services', icon: 'handHeart' },
  { label: 'Retail', href: '/retail-software-development', icon: 'store' },
  { label: 'Telecom', href: '/telecom-software-development', icon: 'radio' },
  { label: 'Startup', href: '/startup-app-development', icon: 'rocket' },
  { label: 'Healthcare', href: '/healthcare', icon: 'heartPulse' },
  { label: 'Dating', href: '/dating-app-development', icon: 'heart' },
  { label: 'ERP', href: '/erp-software-development', icon: 'briefcase' },
  { label: 'Astrology', href: '/astrology-app-development', icon: 'sparkles' },
  { label: 'Taxi Booking', href: '/taxi-booking-app-development', icon: 'car' },
  { label: 'Telemedicine', href: '/telemedicine-app-development', icon: 'heartPulse' },
  elearningLink,
  { label: 'Grocery', href: '/grocery-app-development', icon: 'cart' },
  { label: 'Hotel', href: '/hotel-app-development', icon: 'building' },
  { label: 'Marketplace', href: '/marketplace-app-development', icon: 'store' },
];

const digitalLinks: MegaLink[] = digitalNav.map(({ label, href, icon }) => ({ label, href, icon }));

const INDUSTRY_COLUMN_COUNT = 4;
const INDUSTRY_COLUMN_SIZE = 8;
const industryColumnIds = ['industries-one', 'industries-two', 'industries-three', 'industries-four'] as const;

function industryMegaColumns(): MegaColumn[] {
  const columnLinks = industryLinks.filter((link) => link !== elearningLink);
  const base = columnLinks.slice(0, INDUSTRY_COLUMN_COUNT * INDUSTRY_COLUMN_SIZE);
  const extras = columnLinks.slice(INDUSTRY_COLUMN_COUNT * INDUSTRY_COLUMN_SIZE);

  const columns = industryColumnIds.map((id, columnIndex) => ({
    id,
    links: [
      ...base.slice(columnIndex * INDUSTRY_COLUMN_SIZE, (columnIndex + 1) * INDUSTRY_COLUMN_SIZE),
      ...extras.filter((_, extraIndex) => extraIndex % INDUSTRY_COLUMN_COUNT === columnIndex),
    ],
  }));

  const magIndex = columns[2].links.findIndex((l) => l.href === '/magazine-and-newspaper-app-development');
  if (magIndex !== -1) {
    const [magLink] = columns[2].links.splice(magIndex, 1);
    columns[3].links.push(magLink);
  }

  const movedLink = columns[3].links.shift();
  if (movedLink) {
    columns[2].links.push(movedLink);
  }

  return columns.map((column) => ({
    ...column,
    links: column.links.flatMap((link) =>
      link.href === '/telemedicine-app-development' ? [link, elearningLink] : [link],
    ),
  }));
}

/** Menu-sized logos (160px) — full-size originals stay for project pages. */
const portfolioMenuProjects: PortfolioProject[] = [
  {
    name: 'AllyHealth', initials: 'AH', logo: '/images/portfolio-logos/menu/allyhealth-logo.webp',
    description: 'A connected digital healthcare experience focused on accessible patient services.', href: '/allyhealth',
    category: 'Healthcare', image: '/images/portfolio/allyhealth/hero-section.webp', imageAlt: 'AllyHealth digital healthcare platform', accent: 'cyan',
  },
  {
    name: 'TovRide', initials: 'TR', logo: '/images/portfolio-logos/menu/tovride-logo.webp',
    description: 'A connected ride and mobility experience for businesses and users.', href: '/tovride',
    category: 'Mobility', image: '/images/portfolio-list/tovride.webp', imageAlt: 'TovRide mobility platform', accent: 'blue',
  },
  {
    name: 'Circo', initials: 'C', logo: '/images/portfolio-logos/menu/circo-logo.webp',
    description: 'A flexible digital product aligned with a specific business use case.', href: '/circo',
    category: 'Digital Product', image: '/images/portfolio-list/circo.webp', imageAlt: 'Circo customized digital product', accent: 'rose',
  },
  {
    name: 'MedHarmony', initials: 'MH', logo: '/images/portfolio-logos/menu/medharmony-logo.webp',
    description: 'An AI healthcare solution for smarter patient interactions and guided digital workflows.',
    href: '/med-harmony',
    category: 'Healthcare', image: '/images/portfolio/med-harmony/hero-section.webp', imageAlt: 'MedHarmony AI healthcare interaction platform', accent: 'cyan',
  },
  {
    name: 'Payloop', initials: 'PL', logo: '/images/portfolio-logos/menu/payloop-logo.webp',
    description: 'Cashback, loyalty points, QR interactions, and customer reward tracking.', href: '/payloop',
    category: 'FinTech', image: '/images/solutions/qpay-bg.webp', imageAlt: 'Payloop loyalty and cashback experience', accent: 'green',
  },
  {
    name: 'BoomFlix', initials: 'B', logo: '/images/portfolio-logos/menu/boomflix-logo.webp',
    description: 'A digital entertainment platform for content discovery and audience engagement.', href: '/boomFlix',
    category: 'Entertainment', image: '/images/portfolio-list/boomflix.webp', imageAlt: 'BoomFlix entertainment platform', accent: 'rose',
  },
];

const portfolioLinks: MegaLink[] = portfolioMenuProjects.map(({ name, href }) => ({
  label: name,
  href,
}));

/** Full category link lists — footer uses a truncated subset with See more. */
export const megaCategoryLinks = {
  pulseai: {
    label: 'Pulse AI',
    href: '/ai-development',
    links: pulseAiLinks,
  },
  services: {
    label: 'Services',
    href: '/services',
    links: serviceLinks,
  },
  industries: {
    label: 'Industries',
    href: '/industries',
    links: industryLinks,
  },
  digital: {
    label: 'Digital',
    href: '/digital',
    links: digitalLinks,
  },
} as const;

export const megaNav: MegaItem[] = [
  {
    id: 'pulseai',
    label: 'PulseAI',
    href: '/ai-development',
    layout: 'columns-featured',
    columns: [
      {
        id: 'pulseai-strategy',
        links: pulseAiLinks.slice(0, 5),
      },
      {
        id: 'pulseai-engineering',
        links: pulseAiLinks.slice(5, 9),
      },
      {
        id: 'pulseai-generative',
        links: pulseAiLinks.slice(9),
      },
    ],
    panels: [
      {
        id: 'pulseai-services',
        label: 'PulseAI Services',
        href: '/ai-development',
        links: pulseAiLinks,
      },
    ],
    cta: {
      text: "See what's possible when AI empowers your enterprise",
      button: "Let's Discuss AI",
      href: '/contact',
    },
    featured: {
      eyebrow: 'Featured Insight',
      title: 'Leader in AI-First Product Engineering',
      href: '/ai-development',
      linkLabel: 'Explore AI Consulting',
      image: '/images/solutions/ai-bg.webp',
      imageAlt: 'AI product engineering workspace',
    },
  },
  {
    id: 'about',
    label: 'About',
    href: '/about',
    panels: [
      {
        id: 'company',
        label: 'Company',
        href: '/about',
        links: [
          { label: 'About MyCloudPulse', href: '/about' },
          { label: 'How We Work', href: '/how-we-work' },
          { label: 'Life @ MyCloudPulse', href: '/life-at-mycloudpulse' },
          { label: 'Our Core Team', href: '/our-core-team' },
          { label: 'Career', href: '/career' },
          { label: 'Contact Us', href: '/contact' },
        ],
      },
      {
        id: 'trust',
        label: 'Trust & Recognition',
        href: '/about',
        links: [
          { label: 'Client Testimonials', href: '/client-testimonials' },
          { label: 'Partners', href: '/partners' },
        ],
      },
    ],
    cta: {
      text: 'Partner with a team that builds products ready for production.',
      button: 'Talk to Us',
      href: '/contact',
    },
    featured: {
      eyebrow: 'Featured Insight',
      title: 'Digital Solutions That Fit Every Business',
      description: 'We work with brands of all sizes-adapting to your needs, goals, and growth.',
      href: '/about',
      linkLabel: 'Code | Create | Connect',
      image: '/images/about/hero-team.webp',
      imageAlt: 'MyCloudPulse team members',
    },
  },
  {
    id: 'services',
    label: 'Services',
    href: '/services',
    layout: 'columns-featured',
    columns: [
      {
        id: 'services-product',
        links: [...serviceLinks.slice(0, 7), dataAnalyticsLink],
      },
      {
        id: 'services-infrastructure',
        links: serviceLinks.slice(7, 14),
      },
      {
        id: 'services-consulting',
        links: serviceLinks.slice(14).filter((link) => link !== dataAnalyticsLink),
      },
    ],
    promo: {
      title: 'Request For',
      titleAccent: 'SERVICE',
      button: 'Click Here...',
      href: '/contact',
      image: '/images/team-engineering.webp',
      imageAlt: 'MyCloudPulse support and delivery team ready to help',
    },
    panels: [
      {
        id: 'services-current',
        label: 'Services',
        href: '/services',
        links: serviceLinks,
      },
    ],
    cta: {
      text: "Didn't find what you're looking for? Tell us your needs and we'll tailor a solution.",
      button: 'Schedule Free Consultation',
      href: '/contact',
    },
    featured: {
      eyebrow: 'Request For Service',
      title: 'Talk to our delivery team',
      href: '/contact',
      linkLabel: 'Click Here...',
      image: '/images/team-engineering.webp',
      imageAlt: 'MyCloudPulse support and delivery team',
    },
  },
  {
    id: 'industries',
    label: 'Industries',
    href: '/industries',
    layout: 'columns-featured',
    columns: industryMegaColumns(),
    panels: [
      {
        id: 'industries-all',
        label: 'Industries We Serve',
        href: '/industries',
        links: industryLinks,
      },
    ],
    cta: {
      text: 'Domain-ready teams that understand your industry workflows and constraints.',
      button: 'Discuss Your Industry',
      href: '/contact',
    },
    featured: {
      eyebrow: 'Featured Insight',
      title: 'Custom IT Solutions Across Verticals',
      href: '/industries',
      linkLabel: 'View Industries',
      image: '/images/case-fintech.webp',
      imageAlt: 'Fintech and industry solutions',
    },
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    href: '/portfolio',
    layout: 'portfolio',
    projects: portfolioMenuProjects,
    panels: [
      {
        id: 'selected-work',
        label: 'Selected work',
        href: '/portfolio',
        links: portfolioLinks,
      },
    ],
    cta: {
      text: 'Explore digital products designed and engineered by MyCloudPulse.',
      button: 'View Portfolio',
      href: '/portfolio',
    },
    featured: {
      eyebrow: 'Featured Insight',
      title: 'MyCloudPulse Recognized Among GoodFirms 2025 Most Emerging Companies',
      href: '/blog/goodfirms-2025-most-emerging-companies',
      linkLabel: 'Read Insight',
      image: '/images/blog/goodfirms-2025-award-mega.webp',
      imageAlt: 'MyCloudPulse Technology recognized among GoodFirms 2025 Most Emerging Companies',
    },
  },
  {
    id: 'resources',
    label: 'Resources',
    href: '/blog',
    layout: 'resources',
    // Recent + featured posts are hydrated at runtime from the WordPress blog API.
    panels: [
      {
        id: 'recent-left',
        label: 'Recent Blogs',
        href: '/blog',
        heading: 'Recent Blogs',
        viewAll: { label: 'View All Blogs', href: '/blog' },
        links: [],
        resources: [],
      },
      {
        id: 'recent-mid',
        label: 'More Recent Blogs',
        href: '/blog',
        links: [],
        resources: [],
      },
    ],
    featured: {
      eyebrow: 'Featured Insight',
      title: '',
      href: '/blog',
      linkLabel: 'Read Full Article',
      image: '',
      imageAlt: '',
    },
  },
];
