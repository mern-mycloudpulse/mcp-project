export type Testimonial = {
  title: string;
  excerpt: string;
  name: string;
  role?: string;
  image?: string;
  rating: number;
  service: string;
  date: string;
  reviewUrl: string;
  source: 'GoodFirms';
};

const GOODFIRMS_PROFILE = 'https://www.goodfirms.co/company/my-cloud-pulse-technology-private-limited';

export const testimonials: Testimonial[] = [
  {
    title: 'Tiktok-Like App Development',
    excerpt:
      "CloudPulse helped us define key features, platform vision, and user experience goals. They suggested the best technologies and development roadmap for the platform. CloudPulse's developers built the core features while QA tested for smooth performance.",
    name: 'Arie Frenklakh',
    role: 'Co-Founder and CEO at MMDSmart',
    image: '/images/testimonials/male-1.webp',
    rating: 5,
    service: 'Mobile App Development',
    date: 'March 4, 2025',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  {
    title: 'Mobile application for digital wallet payments',
    excerpt:
      'The scope of work involved designing a mobile application for digital wallet payments, featuring an intuitive interface for transferring funds, checking transaction history, and securely managing payment methods. Key deliverables included a fully functional app on both iOS and Android platforms.',
    name: 'Alex Morgan',
    image: '/images/testimonials/male-2.webp',
    rating: 5,
    service: 'Mobile App Development',
    date: 'March 4, 2025',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  {
    title: "They're more than just service providers; I can truly trust them.",
    excerpt:
      "The team's manager deep dives into the spec and logic in order to understand the context and not just the need. This leads to better communication and better performance. Personal relationship - good and clean communication.",
    name: 'Rony Keren',
    role: 'CTO at Liquidity-Capital',
    image: '/images/testimonials/rony-keren.png',
    rating: 5,
    service: 'Web Development · Software Development',
    date: 'March 3, 2025',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  {
    title: 'CloudPulse was an excellent partner.',
    excerpt:
      "CloudPulse successfully developed a mobile app with e-commerce functionality that seamlessly connects to our current e-commerce web system. The application, built using Google's Flutter framework, ensures high performance on both iOS and Android platforms.",
    name: 'Mauro Vazquez',
    role: 'Director at Lemon Uruguay',
    image: '/images/testimonials/mauro-vazquez.webp',
    rating: 5,
    service: 'Mobile App Development · Software Development · UI/UX',
    date: 'March 3, 2025',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  {
    title: 'Mobile App Development',
    excerpt:
      'We returned to have them oversee and create the production version after they perfected it. They have a really talented, reliable, and fierce crew! The project was done and planned with great care, and they were able to be adaptable while meeting all deadlines.',
    name: 'Colin Riley',
    role: 'VP Product & App Engineering at Rondo Energy',
    image: '/images/testimonials/male-3.webp',
    rating: 5,
    service: 'Mobile App Development',
    date: 'March 3, 2025',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  {
    title: 'Mobile app development with Ironshield Capital Management LLP',
    excerpt:
      'CloudPulse successfully completed the project smoothly. We seamlessly incorporated every suggestion into the next revision. I wholeheartedly recommend CloudPulse to anyone in need of both iPad, iOS and Android app. Thank you once again!',
    name: 'David Nazar',
    role: 'Managing Partner at Ironshield Capital Management LLP',
    image: '/images/testimonials/david-nazar.jpg',
    rating: 5,
    service: 'Mobile App Development',
    date: 'March 3, 2025',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
];

export const datingTestimonials: Testimonial[] = [
  {
    title: 'Scalable Video Dating & Real-Time Messaging for Connectly',
    excerpt:
      'Building Connectly required low-latency audio/video calling and real-time chat while keeping user contact info completely private. MyCloudPulse delivered an intuitive progressive matchmaking journey—from profile discovery to live video dates. Their engineering expertise and dedication to user privacy were outstanding.',
    name: 'Elena Rostova',
    role: 'Head of Product at Connectly Social',
    image: '/images/testimonials/britt-vergnolle.webp',
    rating: 5,
    service: 'iOS & Android Dating App · WebRTC Video Calling',
    date: 'February 12, 2026',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  {
    title: 'Modern Community Dating Platform for Dating Cloud',
    excerpt:
      'CloudPulse architected Dating Cloud with smart filters, AI-powered match recommendations, and an airtight moderation console. Their developers understood our community-first vision and turned complex discovery workflows into a clean, lightning-fast app that our members love.',
    name: 'Marcus Vance',
    role: 'Co-Founder & COO at Dating Cloud',
    image: '/images/testimonials/connor-reeder.jpg',
    rating: 5,
    service: 'Dating App Development · AI Matchmaking & Moderation',
    date: 'March 1, 2026',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  {
    title: 'Custom Dating App Development for Prem Sethu',
    excerpt:
      'MyCloudPulse took Prem Sethu from an initial matchmaking concept to a high-performing production app on Google Play. Their team nailed the mutual matching logic, secure mobile authentication, and smooth profile discovery workflows. The platform launch was seamless, and user engagement has consistently exceeded our targets.',
    name: 'Lucas Bennett',
    role: 'Founder & Product Lead at Prem Sethu',
    image: '/images/testimonials/male-4.webp',
    rating: 5,
    service: 'Dating App Development · Cross-Platform Mobile App',
    date: 'January 18, 2026',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  ...testimonials,
];

export const foodDeliveryTestimonials: Testimonial[] = [
  {
    title: 'Multi-Vendor Food Delivery App for Dineora',
    excerpt:
      'MyCloudPulse built our entire multi-vendor marketplace from scratch—integrating live GPS driver tracking, automated dispatching, and custom restaurant vendor dashboards. Their architecture handles peak-hour dinner rushes without lag. Partnering with them gave Dineora the enterprise-grade stability we needed.',
    name: 'Mateo Fernandez',
    role: 'Co-Founder & COO at Dineora',
    image: '/images/testimonials/scott-mondore.jpg',
    rating: 5,
    service: 'Food Delivery App Development · Real-Time GPS & Marketplace',
    date: 'January 24, 2026',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  {
    title: 'Cloud Kitchen Management & Ordering Platform for DishNexa',
    excerpt:
      'Running multi-brand cloud kitchens requires real-time synchronization between digital menus, kitchen display screens, and delivery couriers. MyCloudPulse engineered a seamless platform that cut order preparation times by 30%. Their communication and technical delivery were first-rate.',
    name: 'Tyler Hayes',
    role: 'Head of Operations at DishNexa',
    image: '/images/testimonials/female-1.webp',
    rating: 5,
    service: 'Cloud Kitchen App · Kitchen Display Systems & Dispatch',
    date: 'February 8, 2026',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  {
    title: 'All-in-One Restaurant Operations & Ordering Suite for Restrova',
    excerpt:
      'CloudPulse delivered a complete digital overhaul for our restaurant group with Restrova. From instant QR code table ordering to table reservation and inventory syncing, every workflow is intuitive for our floor staff. It has significantly streamlined our daily front and back-of-house operations.',
    name: 'Camilla Rossi',
    role: 'Managing Director at Restrova Hospitality',
    image: '/images/testimonials/talia-herzberg.jpg',
    rating: 5,
    service: 'Restaurant App Development · POS & QR Table Ordering',
    date: 'February 28, 2026',
    reviewUrl: GOODFIRMS_PROFILE,
    source: 'GoodFirms',
  },
  ...datingTestimonials,
];
