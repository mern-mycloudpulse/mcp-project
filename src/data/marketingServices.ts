/** Marketing service landing pages — live SEO + content for /managed-it-services and siblings */

export type MarketingItem = { title: string; text: string; icon?: string };

export type MarketingServicePage = {
  slug: string;
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    image: string;
    chips?: string[];
    fit?: 'cover' | 'contain';
  };
  intro: {
    eyebrow: string;
    title: string;
    text: string;
    asideTitle: string;
    asideText: string;
  };
  offerings: {
    eyebrow: string;
    title: string;
    lead: string;
    items: MarketingItem[];
  };
  benefits: {
    eyebrow: string;
    title: string;
    lead: string;
    items: MarketingItem[];
  };
  process?: {
    eyebrow: string;
    title: string;
    items: MarketingItem[];
  };
  whyUs?: {
    eyebrow: string;
    title: string;
    items: MarketingItem[];
  };
  midCta: { title: string; text: string; button: string; href: string };
  cta: { title: string; text: string };
};

export const MARKETING_STATS = [
  { value: '18+', label: 'Years Of Experience' },
  { value: '250+', label: 'Happy Customers' },
  { value: '20+', label: 'Active Accounts' },
  { value: '300+', label: 'Projects Done' },
  { value: '100+', label: 'Expert Members' },
  { value: '27+', label: 'Countries' },
] as const;

const MIT = '/images/services/managed-it-services';
const ODS = '/images/services/on-demand-solutions';
const EWA = '/images/services/ewallet-app-development';
const SVA = '/images/services/short-video-app-development';
const ELS = '/images/services/elearning-solutions';
const BCA = '/images/services/blockchain-app-development';
const TMS = '/images/services/telemedicine-software-development';
const SaaS = '/images/services/saas-development-company';
const MES = '/images/services/media-entertainment-solutions';
const SPG = '/images/services/sports-prediction-game-development';
const DMS = '/images/services/digital-marketing-services';

export const marketingServices: MarketingServicePage[] = [
  {
    slug: 'managed-it-services',
    navLabel: 'Managed IT Services',
    seoTitle: 'Managed IT Services - MyCloudPulse: Your Trusted IT Partner',
    seoDescription:
      'Outsource your IT management to MyCloudPulse Technology Pvt. Ltd.. Enjoy seamless operations and focus on your core business.',
    hero: {
      eyebrow: 'Managed IT Services',
      title: 'Elevate Your Business with Comprehensive Managed IT Services',
      lead: 'Outsource infrastructure, support, and cloud operations so your team can focus on growth.',
      image: `${MIT}/managed-it-operations-hero.webp`,
      chips: ['Infrastructure', 'Cybersecurity', 'Cloud', 'Help Desk'],
    },
    intro: {
      eyebrow: 'Managed IT',
      title: 'Boost Your Business with Managed IT Services',
      text: 'Managing IT infrastructure can be complicated and time-consuming. Managed IT at MyCloudPulse is a one-stop way to streamline, secure, and optimize your technology so you can focus on growing the business while we handle the tech.',
      asideTitle: 'Let us handle the tech so you can focus on growth.',
      asideText:
        'We take ownership of your IT with monitoring, maintenance, and security so systems stay available and protected—without you hiring a full in-house IT team.',
    },
    offerings: {
      eyebrow: 'Services',
      title: 'Managed IT Services to Meet Your Business Needs',
      lead: 'From infrastructure to daily operations, we tailor managed IT to keep your business running smoothly.',
      items: [
        {
          title: 'IT Infrastructure',
          text: 'Manage networks, servers, and hardware for maximum uptime, performance, and security.',
        },
        {
          title: 'Cybersecurity',
          text: 'Protect data and systems with monitoring, hardening, and threat response.',
        },
        {
          title: 'Cloud Services',
          text: 'Migrate, optimize, and manage cloud workloads for efficiency and scalability.',
        },
        {
          title: 'IT Support and Help Desk',
          text: 'Get responsive help-desk support to assist, troubleshoot, and resolve issues quickly.',
        },
        {
          title: 'IT Consulting',
          text: 'Strategic guidance that aligns technology decisions with your business goals.',
        },
        {
          title: 'IT Staff Augmentation',
          text: 'Add skilled professionals on demand to fill project gaps and skill shortages.',
        },
        {
          title: 'Reactive Support',
          text: 'Rapid response when issues arise—ideal for immediate problems that need fixing now.',
        },
        {
          title: 'Proactive Support',
          text: 'Monitoring, maintenance, and updates that prevent downtime before users feel it.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Why MyCloudPulse',
      title: 'Why MyCloudPulse for Managed IT Services?',
      lead: 'Experience the managed IT difference and unlock steadier operations.',
      items: [
        {
          title: 'Improved Efficiency and Productivity',
          text: 'Optimized infrastructure removes IT bottlenecks so teams focus on core work.',
          icon: `${MIT}/improved-efficiency-and-productivity.webp`,
        },
        {
          title: 'Enhanced Security and Data Protection',
          text: 'Robust security practices protect systems and data from evolving cyber threats.',
          icon: `${MIT}/enhanced-security-and-data-protection.webp`,
        },
        {
          title: 'Cost Savings',
          text: 'Predictable monthly fees replace surprise hardware, software, and emergency staffing costs.',
          icon: `${MIT}/cost-savings.webp`,
        },
        {
          title: 'Scalability and Flexibility',
          text: 'Managed solutions scale with growth so capacity keeps pace with demand.',
          icon: `${MIT}/scalability-and-flexibility.webp`,
        },
        {
          title: 'Focus on Core Business',
          text: 'Hand off day-to-day IT so leadership time stays on products, customers, and revenue.',
          icon: `${MIT}/focus-on-core-business.webp`,
        },
        {
          title: 'Access to IT Expertise',
          text: 'Tap a team of certified professionals and current best practices without full-time hiring.',
          icon: `${MIT}/access-to-it-expertise.webp`,
        },
      ],
    },
    process: {
      eyebrow: 'How We Work',
      title: 'Partnership Built on Clarity and Delivery',
      items: [
        {
          title: 'Contact Us',
          text: 'Talk with our team about your IT needs, environment, and goals.',
        },
        {
          title: 'Initial Consultation',
          text: 'A free consultation reviews your infrastructure and spots improvement opportunities.',
        },
        {
          title: 'Customized Solution',
          text: 'We design a managed IT plan tailored to your needs and budget.',
        },
        {
          title: 'Partnership and Implementation',
          text: 'We implement, manage, and support the solution with ongoing maintenance.',
        },
      ],
    },
    midCta: {
      title: 'Discover What Fully Managed IT Feels Like',
      text: 'Support, security, and updates—all handled for you.',
      button: 'Talk to Us',
      href: '/contact',
    },
    cta: {
      title: 'Make MyCloudPulse your trusted IT partner',
      text: 'Outsource IT management, reclaim focus for growth, and keep systems ready for what comes next.',
    },
  },

  {
    slug: 'on-demand-solutions',
    navLabel: 'On Demand Solutions',
    seoTitle: 'MyCloudPulse: On-Demand IT Solutions for Your Business',
    seoDescription:
      'Access flexible IT solutions from MyCloudPulse Technology Pvt. Ltd. Scale your operations effortlessly.',
    hero: {
      eyebrow: 'On-Demand Solutions',
      title: 'On Demand Mobile App Development',
      lead: 'Launch marketplace, delivery, booking, and service platforms that match users with providers in real time.',
      image: `${ODS}/hero.webp`,
      chips: ['Grocery', 'Food Delivery', 'Taxi', 'Marketplace'],
    },
    intro: {
      eyebrow: 'On Demand',
      title: 'Revolutionize Your Business with On Demand App Development',
      text: 'Consumers expect convenience now. MyCloudPulse builds scalable, secure, user-friendly on-demand apps for ride-sharing, food delivery, healthcare, home services, and more.',
      asideTitle: 'From idea to a market-ready on-demand product.',
      asideText:
        'Dedicated developers, designers, and strategists map your audience and vision, then ship solutions that drive growth and customer satisfaction—with NDA-backed collaboration.',
    },
    offerings: {
      eyebrow: 'Solutions Suite',
      title: 'On-Demand Solutions in Our Development Suite',
      lead: 'Partner with our experts for technologically advanced, user-centric apps that make an impact.',
      items: [
        {
          title: 'Grocery Delivery',
          text: 'Product listing, ordering, real-time tracking, and payment integration for grocery shopping.',
        },
        {
          title: 'Food Delivery',
          text: 'Connect diners with restaurants through menus, customization, payments, and live tracking.',
        },
        {
          title: 'Taxi Booking',
          text: 'Match passengers with drivers using requests, fare estimates, payments, and fleet tools.',
        },
        {
          title: 'Handyman Services',
          text: 'Book technicians with profiles, real-time tracking, and secure payment processing.',
        },
        {
          title: 'Pest Control',
          text: 'Service booking, treatment plans, technician profiles, and customer reviews in one app.',
        },
        {
          title: 'Car Wash',
          text: 'Location-based booking, payments, and loyalty programs for on-demand car care.',
        },
        {
          title: 'Multi Vendor Marketplace',
          text: 'Connect multiple sellers and buyers with listings, order management, and secure checkout.',
        },
        {
          title: 'Courier Delivery',
          text: 'Order tracking, real-time updates, delivery management, and proof of delivery.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Growth',
      title: 'Grow Your Business with On-Demand Apps',
      lead: 'On-demand applications change consumer behavior—and become a lasting business asset.',
      items: [
        {
          title: 'Enhanced Customer Experience',
          text: 'Real-time tracking, easy booking, and flexible payments build loyalty.',
          icon: `${ODS}/customer-experience.webp`,
        },
        {
          title: 'Increased Efficiency',
          text: 'Automation and optimized workflows cut costs while raising productivity.',
          icon: `${ODS}/increased-efficiency.webp`,
        },
        {
          title: 'Expanded Reach',
          text: 'Reach more customers through on-demand access, marketing, and store visibility.',
          icon: `${ODS}/expanded-reach.webp`,
        },
        {
          title: 'Data-Driven Insights',
          text: 'Understand preferences and trends so you can refine services with confidence.',
          icon: `${ODS}/data-driven-insights.webp`,
        },
        {
          title: 'Competitive Advantage',
          text: 'Differentiate with features and UX that put convenience first.',
          icon: `${ODS}/competitive-advantage.webp`,
        },
        {
          title: 'Increased Revenue',
          text: 'Grow through premium services, in-app purchases, ads, and referral models.',
          icon: `${ODS}/increased-revenue.webp`,
        },
      ],
    },
    process: {
      eyebrow: 'Engagement',
      title: 'How We Assemble the Best Dedicated Development Team',
      items: [
        {
          title: 'Project Blueprint',
          text: 'We gather requirements and create a blueprint that fits your needs.',
        },
        {
          title: 'Proposal Sharing',
          text: 'We shortlist the right developers and share proposals for your screening.',
        },
        {
          title: 'Team Onboarding',
          text: 'After interviews, we onboard remote, onsite, or hybrid as you prefer.',
        },
        {
          title: 'Cooperation Start',
          text: 'Developers start immediately and coordinate with your existing team.',
        },
      ],
    },
    midCta: {
      title: 'Transform Your Business with Our On-Demand App',
      text: 'Looking for trusted partners for a credible, customer-focused solution? We are a click away.',
      button: 'Get Started',
      href: '/contact',
    },
    cta: {
      title: 'Scale operations with on-demand technology',
      text: 'Partner with MyCloudPulse to launch flexible solutions that grow as customer demand grows.',
    },
  },

  {
    slug: 'ewallet-app-development',
    navLabel: 'E-Wallet App Development',
    seoTitle: 'eWallet App Development Company | Digital Wallet App Development',
    seoDescription:
      'MyCloudPulse Technology Pvt. Ltd. is the leading eWallet app development company offering secured and feature-rich digital wallet app development services.',
    hero: {
      eyebrow: 'eWallet App Development',
      title: 'Custom E-wallet App Development Company',
      lead: 'Go Digital with Innovative Ewallet Solutions Designed to Ease User-Experience',
      image: `${EWA}/hero.webp`,
      chips: ['P2P', 'Cross Border', 'POS', 'DeFi'],
    },
    intro: {
      eyebrow: 'Digital Payments',
      title: 'Build the Future of Payment',
      text: 'Partner with seasoned eWallet developers to craft safe, secure, user-centric payment apps—from simple peer-to-peer transfers to complex cross-border flows in one product.',
      asideTitle: 'Feature-rich wallets users trust.',
      asideText:
        'MyCloudPulse delivers top-notch digital wallet solutions with modern stacks, fraud controls, and experiences designed for everyday payments.',
    },
    offerings: {
      eyebrow: 'Services',
      title: 'Digital Wallet App Development for Seamless Transactions',
      lead: 'Redefining digital payments anytime, anywhere.',
      items: [
        {
          title: 'Custom Ewallet',
          text: 'Tailored wallets with multi-currency support, fees, reconciliation, and settlement.',
        },
        {
          title: 'Blockchain Wallet',
          text: 'Secure apps to send, receive, and manage digital assets with transparent ledgers.',
        },
        {
          title: 'Contactless Payment',
          text: 'NFC and QR flows for quick in-store payments that reduce fraud risk.',
        },
        {
          title: 'Cross Border Payments',
          text: 'International payment apps so users transact globally without friction.',
        },
        {
          title: 'POS App Development',
          text: 'Vendor-ready POS experiences for local and global merchants of any size.',
        },
        {
          title: 'Payment Gateway',
          text: 'Integrate PayPal, Stripe, and regional gateways for seamless checkout.',
        },
        {
          title: 'DeFi Wallet',
          text: 'Non-custodial wallets where users control keys and manage on-chain assets.',
        },
        {
          title: 'NFT Wallet',
          text: 'Secure wallets built to store, manage, and trade non-fungible tokens.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Why Us',
      title: 'Fortified Digital Wallet Solutions',
      lead: 'Advanced security meets seamless transactions—trim the noise, keep what matters.',
      items: [
        {
          title: 'Automatic Conversion',
          text: 'Auto conversion for major currencies speeds cross-border payments.',
        },
        {
          title: 'Enhanced Privacy',
          text: 'Multilayer security keeps user data protected against theft and misuse.',
        },
        {
          title: 'OTC Trading',
          text: 'Optional trading features to build portfolios and track investments.',
        },
        {
          title: 'Security Compliance',
          text: 'Solutions aligned with local, national, and international security rules.',
        },
        {
          title: 'NDA Confidentiality',
          text: 'We protect your IP and product details with clear confidentiality practices.',
        },
        {
          title: 'User-Centric Apps',
          text: 'Flexible engagement models and UX that make everyday payments effortless.',
        },
      ],
    },
    midCta: {
      title: 'Want to Create a Payment Revolution That Fits in a Palm?',
      text: 'Connect with our digital wallet developers today.',
      button: 'Talk to Experts',
      href: '/contact',
    },
    cta: {
      title: 'Build a digital wallet users trust',
      text: 'Talk to MyCloudPulse about secured, feature-rich eWallet app development for your market.',
    },
  },

  {
    slug: 'short-video-app-development',
    navLabel: 'Short Video App Development',
    seoTitle: 'Short Video App Development | Build App Like TikTok',
    seoDescription:
      'MyCloudPulse provides short video app development services. Want to develop an app like TikTok, we can build a feature-rich application.',
    hero: {
      eyebrow: 'Short Video Apps',
      title: 'Get a Feature-Packed Short Video App to Boost Engagement',
      lead: 'Build TikTok-style experiences with feeds, creator tools, live, moderation, and growth loops.',
      image: `${SVA}/hero.webp`,
      chips: ['Feeds', 'Live', 'Creators', 'Moderation'],
      fit: 'contain',
    },
    intro: {
      eyebrow: 'Short-Form Video',
      title: 'Cutting-Edge Short Video Apps Tailored to Your Needs',
      text: 'Short video apps help talent shine and brands capture attention. MyCloudPulse builds easy-to-use, robust iOS and Android apps that make your investment worthwhile.',
      asideTitle: 'Flexible, transparent, cost-efficient delivery.',
      asideText:
        'Seasoned developers ship engaging, highly responsive video-sharing products with the features your audience expects.',
    },
    offerings: {
      eyebrow: 'Features',
      title: 'Features We Integrate into Short Video Applications',
      lead: 'Cutting-edge capabilities that lure users and raise engagement.',
      items: [
        {
          title: 'Admin Panel',
          text: 'Centralized control for users, content, security, and engagement analytics.',
        },
        {
          title: 'Profile Creation',
          text: 'Personalized profiles with avatars, bios, social links, and follower metrics.',
        },
        {
          title: 'Video Sharing',
          text: 'Upload and share with hashtags, descriptions, and audience controls.',
        },
        {
          title: 'Notifications',
          text: 'Custom push alerts for uploads, likes, comments, and interactions.',
        },
        {
          title: 'Live Sharing',
          text: 'Real-time sharing with chat and reactions that energize audiences.',
        },
        {
          title: 'Consistent Uploading',
          text: 'Reliable high-quality uploads with drafts and scheduling for steady content.',
        },
        {
          title: 'Live Streaming',
          text: 'Intuitive live interfaces with comments, reactions, and virtual gifts.',
        },
        {
          title: 'Data Management',
          text: 'Secure data practices for accessibility, compliance, and operational insight.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Reasons',
      title: 'Reasons to Opt for Short Video App Development',
      lead: 'Bite-sized video drives reach, monetization, and brand visibility.',
      items: [
        {
          title: 'Increase Engagement',
          text: 'Interactive, bite-sized content keeps audiences liking, sharing, and commenting.',
        },
        {
          title: 'High Marketing Potential',
          text: 'Showcase products and brand messages through dynamic creative formats.',
        },
        {
          title: 'Maximize Brand Reach',
          text: 'Distribute content beyond traditional channels to grow global audiences.',
        },
        {
          title: 'Enhance Visibility',
          text: 'Post regularly to stay top-of-mind with the people you want to win.',
        },
        {
          title: 'Creator-Ready Tooling',
          text: 'Music, filters, and editing flows that make daily posting effortless.',
        },
        {
          title: 'Monetization Pathways',
          text: 'Ads, gifts, and creator programs designed into the product architecture.',
        },
      ],
    },
    whyUs: {
      eyebrow: 'Why MyCloudPulse',
      title: 'Why MyCloudPulse for Short Video App Development',
      items: [
        {
          title: 'Group of Seasoned Developers',
          text: 'Experienced builders who craft interactive short-video products that fit your goals.',
          icon: `${SVA}/group-of-seasoned-developers.webp`,
        },
        {
          title: 'Flexible Work Approach',
          text: 'Adapt to project needs with iterative changes and client input at every stage.',
          icon: `${SVA}/flexible-work-approach.webp`,
        },
        {
          title: 'On-Time Project Delivery',
          text: 'Proven delivery rhythms with milestones, updates, and transparent communication.',
          icon: `${SVA}/on-time-project-delivery.webp`,
        },
        {
          title: 'Advanced Technology Integration',
          text: 'Real-time streaming, AI recommendations, and strong security protocols.',
          icon: `${SVA}/advanced-technology-integration.webp`,
        },
        {
          title: 'Cross-Platform Compatibility',
          text: 'Flawless experiences on iOS and Android to reach a broader audience.',
          icon: `${SVA}/cross-platform-compatibility.webp`,
        },
        {
          title: 'Post-Launch Support',
          text: 'Updates, enhancements, and bug fixes that keep the app running smoothly.',
          icon: `${SVA}/post-launch-support.webp`,
        },
      ],
    },
    process: {
      eyebrow: 'Process',
      title: 'Process We Follow for Short Video App Development',
      items: [
        {
          title: 'Requirement Gathering',
          text: 'Deep consultations cover business goals, audience, and must-have features.',
        },
        {
          title: 'Tech Selection',
          text: 'Choose stacks that support scalability and performance for media-heavy apps.',
        },
        {
          title: 'Designing',
          text: 'Craft intuitive UI with prototypes and wireframes that win at first glance.',
        },
        {
          title: 'Development',
          text: 'Clean front-end and back-end coding for responsive, reliable experiences.',
        },
        {
          title: 'Testing',
          text: 'Usability, functionality, and performance checks across devices and OS versions.',
        },
        {
          title: 'Deployment',
          text: 'Store-ready submission for Google Play and the App Store with approval confidence.',
        },
      ],
    },
    midCta: {
      title: 'It’s Time to Launch Your Short Video App',
      text: 'All-in-one streaming solutions to manage, stream, and measure short-form content.',
      button: 'Talk to a Specialist',
      href: '/contact',
    },
    cta: {
      title: 'Want to develop a short video app?',
      text: 'MyCloudPulse builds feature-rich short video platforms ready for creators and viral growth.',
    },
  },

  {
    slug: 'elearning-solutions',
    navLabel: 'E-Learning Solutions',
    seoTitle: 'MyCloudPulse Technology Pvt. Ltd. : Transforming Education with Technology',
    seoDescription:
      'MyCloudPulse offers innovative eLearning and education solutions. Create engaging learning experiences.',
    hero: {
      eyebrow: 'eLearning',
      title: 'Elearning and Education Solutions',
      lead: 'Create engaging, interactive learning experiences—from course content to full LMS platforms.',
      image: `${ELS}/hero.webp`,
      chips: ['LMS', 'Mobile Learning', 'Assessments', 'Kids Ed'],
    },
    intro: {
      eyebrow: 'EdTech',
      title: 'Empowering Learning with Cutting-Edge eLearning Solutions',
      text: 'Learning is changing fast. MyCloudPulse builds accessible, flexible, personalized experiences that help learners retain knowledge and achieve outcomes.',
      asideTitle: 'Pedagogy meets modern product craft.',
      asideText:
        'Instructional designers, content developers, and technologists collaborate on immersive learning—including simulations, gamification, and virtual classrooms.',
    },
    offerings: {
      eyebrow: 'Solutions',
      title: 'eLearning Apps Across Audiences',
      lead: 'Flexible products for learners, institutes, corporates, and EdTech startups.',
      items: [
        {
          title: 'On-demand Elearning',
          text: 'Course libraries with progress tracking and certifications on any schedule.',
        },
        {
          title: 'Language Learning',
          text: 'Interactive practice with speech recognition and real-world conversation drills.',
        },
        {
          title: 'Kids Education',
          text: 'Fun, informative apps covering maths, science, language arts, and creativity.',
        },
        {
          title: 'Exam Prep',
          text: 'Practice tests, study plans, and performance tracking for exam success.',
        },
        {
          title: 'Skill Learning',
          text: 'Expert-led courses and hands-on projects for career-ready skills.',
        },
        {
          title: 'Video-based Learning',
          text: 'Instructor videos, interactive lessons, and quizzes that reinforce mastery.',
        },
        {
          title: 'Cloud LMS',
          text: 'Cloud-powered learning management accessible from any device, anytime.',
          icon: `${ELS}/cloud-powered-lms.webp`,
        },
        {
          title: 'Assessment Engine',
          text: 'Quizzes, exams, and simulations that measure knowledge gain with clarity.',
          icon: `${ELS}/assessment-engine.webp`,
        },
      ],
    },
    benefits: {
      eyebrow: 'Outcomes',
      title: 'Get Better Learning Outcomes with Our eLearning',
      lead: 'Technology, pedagogy, and support that turn training into measurable results.',
      items: [
        {
          title: 'Real-Time Analytics',
          text: 'Insights into learner behavior and performance to optimize programs.',
          icon: `${ELS}/real-time-analytics.webp`,
        },
        {
          title: 'Encrypted Details',
          text: 'Encryption protects learner privacy and builds institutional trust.',
          icon: `${ELS}/encrypted-details.webp`,
        },
        {
          title: 'Web Conferencing',
          text: 'Live sessions, webinars, and virtual classrooms for real-time collaboration.',
          icon: `${ELS}/web-conferencing.webp`,
        },
        {
          title: 'Gamification',
          text: 'Points, badges, and leaderboards that boost motivation and completion.',
          icon: `${ELS}/gamification.webp`,
        },
        {
          title: 'Flexible Access',
          text: 'Mobile-first experiences that fit busy students and working professionals.',
        },
        {
          title: 'Scalable Delivery',
          text: 'Cloud architecture that handles enrollment spikes without degrading UX.',
        },
      ],
    },
    process: {
      eyebrow: 'Engagement',
      title: 'How We Assemble the Best Dedicated Development Team',
      items: [
        {
          title: 'Project Blueprint',
          text: 'We gather requirements and create a blueprint that fulfills your learning goals.',
        },
        {
          title: 'Proposal Sharing',
          text: 'We propose vetted developers for your screening and interviews.',
        },
        {
          title: 'Team Onboarding',
          text: 'Onboard remote, onsite, or hybrid teams matched to your operating model.',
        },
        {
          title: 'Cooperation Start',
          text: 'Developers begin delivery and coordinate with your existing stakeholders.',
        },
      ],
    },
    midCta: {
      title: 'Transform education with technology',
      text: 'Create engaging learning experiences with MyCloudPulse e-learning apps and platforms.',
      button: 'Discuss Your Idea',
      href: '/contact',
    },
    cta: {
      title: 'Ready to modernize learning?',
      text: 'Partner with MyCloudPulse for innovative eLearning solutions that learners finish—and remember.',
    },
  },

  {
    slug: 'blockchain-app-development',
    navLabel: 'Blockchain App Development',
    seoTitle: 'Blockchain App Development Services - MyCloudPulse Technology Pvt. Ltd.',
    seoDescription:
      'MyCloudPulse Technology Pvt. Ltd. is a leading Blockchain app development company offering cutting-edge blockchain app development services.',
    hero: {
      eyebrow: 'Blockchain',
      title: 'Leveraging the Power of Blockchain to Build Powerful and Secured Digital Solutions',
      lead: 'Build dApps, wallets, smart contracts, and enterprise ledger solutions with security and usability at the center.',
      image: `${BCA}/hero.webp`,
      chips: ['Smart Contracts', 'Wallets', 'DeFi', 'Enterprise'],
    },
    intro: {
      eyebrow: 'Distributed Ledgers',
      title: 'Unlock the Full Potential of Blockchain with MyCloudPulse',
      text: 'We deliver blockchain app development tailored to modern businesses—from user-centered dApps and crypto wallets to smart contracts that automate trustless operations.',
      asideTitle: 'Industry-agnostic blockchain craft.',
      asideText:
        'From finance and healthcare to supply chain, we design, build, and integrate scalable solutions that fit your existing systems and future roadmap.',
    },
    offerings: {
      eyebrow: 'Services',
      title: 'Blockchain App Development Services',
      lead: 'Transparent, secure, and efficient products that help you innovate and compete.',
      items: [
        {
          title: 'Innovate with Blockchain Apps',
          text: 'Scalable, feature-rich blockchain apps that cut costs and protect data.',
        },
        {
          title: 'Blockchain Consultation',
          text: 'Guidance to spot opportunities and map integration against industry standards.',
        },
        {
          title: 'Smart Contracts',
          text: 'On-time contracts that automate agreements and reduce transaction overhead.',
        },
        {
          title: 'Blockchain Integration',
          text: 'Seamless integration into supply chains, finance, and existing operations.',
        },
        {
          title: 'Cryptocurrencies',
          text: 'Custom cryptocurrency development for internal settlements or public ecosystems.',
        },
        {
          title: 'Blockchain Services',
          text: 'Security-minded services that harden networks and digital asset workflows.',
        },
        {
          title: 'Public Blockchain',
          text: 'Open, immutable networks for transparent sharing and transactions.',
        },
        {
          title: 'Private Blockchain',
          text: 'Permissioned networks for enterprises that need controlled access to sensitive data.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Benefits',
      title: 'Unlock the Benefits of Blockchain App Development',
      lead: 'Practical advantages when distributed ledgers solve real business problems.',
      items: [
        {
          title: 'Decentralization',
          text: 'Reduce intermediary friction with secure, decentralized transaction ecosystems.',
        },
        {
          title: 'Transparency',
          text: 'Shared, auditable records that build trust among stakeholders.',
        },
        {
          title: 'High Security',
          text: 'Encryption and immutability protect sensitive data and tamper-proof transactions.',
        },
        {
          title: 'Cost Savings',
          text: 'Automate processes, cut paperwork, and remove unnecessary middle layers.',
        },
        {
          title: 'Tokenization',
          text: 'Bring liquidity to real-world assets through secure digital tokens.',
        },
        {
          title: 'Peer-to-peer',
          text: 'Enable direct, trustless exchanges that are fast, safe, and cost-effective.',
        },
      ],
    },
    whyUs: {
      eyebrow: 'Why Us',
      title: 'Why MyCloudPulse for Blockchain App Development',
      items: [
        {
          title: 'Blockchain Development Expertise',
          text: 'Developers and engineers skilled in dApps, contracts, DeFi, and supply-chain use cases.',
          icon: `${BCA}/blockchain-development-expertise.webp`,
        },
        {
          title: 'End-to-End Blockchain Solutions',
          text: 'Consulting through design, build, integration, and post-launch support.',
          icon: `${BCA}/end-to-end-blockchain-solutions.webp`,
        },
        {
          title: 'Security and Transparency',
          text: 'Encryption, decentralized protocols, and immutable ledgers by default.',
          icon: `${BCA}/security-and-transparency.webp`,
        },
        {
          title: 'Tailored Solutions',
          text: 'Industry-specific designs for finance, healthcare, supply chain, and more.',
          icon: `${BCA}/tailored-solutions.webp`,
        },
        {
          title: 'Innovative & Future-Ready',
          text: 'AI+blockchain, cross-chain, and Web3 patterns that keep products relevant.',
          icon: `${BCA}/innovative.webp`,
        },
        {
          title: 'Clients-First Philosophy',
          text: 'Transparent collaboration focused on outcomes that match your vision.',
          icon: `${BCA}/clients-first-philosophy.webp`,
        },
      ],
    },
    process: {
      eyebrow: 'Engagement',
      title: 'How We Assemble the Best Dedicated Development Team',
      items: [
        {
          title: 'Project Blueprint',
          text: 'Understand requirements and create a blueprint that fits your use case.',
        },
        {
          title: 'Proposal Sharing',
          text: 'Share vetted developer profiles for screening and interviews.',
        },
        {
          title: 'Team Onboarding',
          text: 'Onboard remote, onsite, or hybrid teams matched to your needs.',
        },
        {
          title: 'Cooperation Start',
          text: 'Begin delivery immediately with coordination across your stakeholders.',
        },
      ],
    },
    midCta: {
      title: 'Drive Innovation Through Dedicated Blockchain Developers',
      text: 'Our skilled developers build production-minded blockchain solutions. Let’s discuss your requirements.',
      button: 'Start a Conversation',
      href: '/contact',
    },
    cta: {
      title: 'Build cutting-edge blockchain products',
      text: 'Engage MyCloudPulse for blockchain app development that balances innovation with production discipline.',
    },
  },

  {
    slug: 'telemedicine-software-development',
    navLabel: 'Telemedicine App Development',
    seoTitle: 'Telemedicine Software Development Company | Telemedicine App Development',
    seoDescription:
      'MyCloudPulse is a leading Telemedicine Software Development Company offering cutting-edge telemedicine app development services for healthcare providers.',
    hero: {
      eyebrow: 'Telemedicine',
      title: 'Telemedicine Software Development Company',
      lead: 'We craft unique telemedicine applications that deliver medical care remotely via computers or smartphones.',
      image: `${TMS}/hero.webp`,
      chips: ['Reach underserved markets', 'Scalable', 'Reduce operating costs'],
    },
    intro: {
      eyebrow: 'Virtual Care',
      title: 'Why Hire MyCloudPulse as Your Telemedicine Software Partner?',
      text: 'We specialize in mHealth apps that improve real-time provider–patient interactions with strong UI/UX, security, compliance, and multi-platform support.',
      asideTitle: 'Budget-friendly without compromising care quality.',
      asideText:
        'A decade-plus of healthcare tooling experience helps clinics streamline remote monitoring and telemedicine delivery while staying aligned to financial constraints.',
    },
    offerings: {
      eyebrow: 'Capabilities',
      title: 'Telemedicine Software Development Solutions',
      lead: 'Cloud telehealth, mobile apps, integrations, and pharmacy connectivity for modern care.',
      items: [
        {
          title: 'Telehealth Software',
          text: 'Cloud telehealth with video consults, e-prescriptions, clinical data, and remote checkups.',
        },
        {
          title: 'm-Health Apps',
          text: 'Custom iOS and Android telehealth apps with SMS, VoIP, portals, and doctor finders.',
        },
        {
          title: 'Video Conferencing',
          text: 'Virtual appointments with screen share, recording, streaming, SSO, and IVR.',
        },
        {
          title: 'Platform Integrations',
          text: 'HL7-minded systems connecting EHR/EMR, imaging, and revenue-cycle workflows.',
        },
        {
          title: 'Remote Patient Monitoring',
          text: 'Device sensors, data repositories, diagnostic support, and intervention alerts.',
        },
        {
          title: 'Store and Forward',
          text: 'Secure messaging and file transfer for biometrics, labs, and imaging asynchronously.',
        },
        {
          title: 'EMR/EHR',
          text: 'Private messaging and secure file sharing for smooth health information exchange.',
        },
        {
          title: 'Pharmacy Integration',
          text: 'Connect patients and pharmacists with ID verification and prescription billing in-app.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Advantages',
      title: 'Top Telemedicine Software Benefits for Your Business',
      lead: 'Centralized care delivery with privacy, wearables, and navigable experiences.',
      items: [
        {
          title: 'All-in-One',
          text: 'Manage telemedicine activities from a single portal without scattered tools.',
        },
        {
          title: 'Data Privacy',
          text: 'Strong analytics and controls map patient data securely to the right clinicians.',
        },
        {
          title: 'Wearable & Cloud',
          text: 'On-demand health services and monitoring powered by wearables and cloud delivery.',
        },
        {
          title: 'Personalized Targeting',
          text: 'Care plans informed by medical history and individualized patient context.',
        },
        {
          title: 'Advanced Technology',
          text: 'AI, IoT, and modern stacks that keep your platform competitively capable.',
        },
        {
          title: 'Easily Navigable',
          text: 'Clear UX that helps patients and providers adopt virtual care quickly.',
        },
      ],
    },
    midCta: {
      title: 'Build Your Telemedicine Platform with Us',
      text: 'Unlock the future of healthcare—start developing your telemedicine platform today.',
      button: 'Schedule a Call',
      href: '/contact',
    },
    cta: {
      title: 'Modernize care delivery with telemedicine',
      text: 'Partner with MyCloudPulse for telemedicine software and apps purpose-built for healthcare providers.',
    },
  },

  {
    slug: 'saas-development-company',
    navLabel: 'SaaS Development Company',
    seoTitle: 'SaaS Development Services | Saas Development Company - MyCloudPulse',
    seoDescription:
      'Leading SaaS Development Company for feature-rich and innovative Software-as-a-Service development solutions.',
    hero: {
      eyebrow: 'SaaS Development',
      title: 'SaaS Development Company to Develop Cutting-edge Software',
      lead: 'Feature-rich Software-as-a-Service products engineered for multi-tenant growth and recurring revenue.',
      image: `${SaaS}/hero.webp`,
      chips: ['Multi-Tenant', 'Billing', 'APIs', 'Cloud'],
      fit: 'contain',
    },
    intro: {
      eyebrow: 'Product Engineering',
      title: 'Well-defined SaaS Development Services for Your Business Needs',
      text: 'From consulting and prototyping to development, integrations, and migration, we build SaaS that delivers a world-class experience without breaking existing infrastructure.',
      asideTitle: 'Get SaaS solutions your audience loves.',
      asideText:
        'Each product serves a unique audience. We apply industry expertise so your SaaS ships with the right tenancy, UX, and growth path.',
    },
    offerings: {
      eyebrow: 'Services',
      title: 'End-to-End SaaS Development Services',
      lead: 'Strategy through scale—modules, apps, and multi-tenant architectures.',
      items: [
        {
          title: 'SaaS Consulting',
          text: 'Plan product scope, packaging, and guided implementation before build starts.',
        },
        {
          title: 'Design & Prototyping',
          text: 'Interactive prototypes that validate navigation, UX, and product flow early.',
        },
        {
          title: 'SaaS Development',
          text: 'Build audience-fit SaaS that integrates cleanly with customer environments.',
        },
        {
          title: 'Third-Party Integration',
          text: 'API integrations that extend workflows and enhance customer services.',
        },
        {
          title: 'Enhancing Existing SaaS',
          text: 'Upgrade performance and features—or modernize aging codebases safely.',
        },
        {
          title: 'SaaS Migration',
          text: 'Cloud-to-cloud and tenant-to-tenant migrations with stable cutovers.',
        },
        {
          title: 'Application Development',
          text: 'Seamless experiences across desktop, mobile, and tablet form factors.',
        },
        {
          title: 'Multi-Tenant Architecture',
          text: 'Secure, scalable tenancy with isolated data and configurable permissions.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Product Quality',
      title: 'What Great SaaS Delivers',
      lead: 'Outcomes your customers feel from day one—and that scale as you grow.',
      items: [
        {
          title: 'User-Friendly UI',
          text: 'Intuitive interfaces that raise engagement and reduce onboarding friction.',
        },
        {
          title: 'Optimal Performance',
          text: 'Low latency, solid capacity, and fast resource availability under load.',
        },
        {
          title: 'High Scalability',
          text: 'Architecture that adjusts as operations and customer volume expand.',
        },
        {
          title: 'Maximum Security',
          text: 'Best-practice security aligned to your industry regulations and risk profile.',
        },
        {
          title: 'Multi-Tenancy',
          text: 'Isolated customer data, settings, and access controls per tenant.',
        },
        {
          title: 'Availability',
          text: 'Redundancy, failover, and disaster recovery for reliable uptime.',
        },
      ],
    },
    whyUs: {
      eyebrow: 'When to Engage Us',
      title: 'Ready to Kick-start Your SaaS Project Journey?',
      items: [
        {
          title: 'Optimizing Development Cost',
          text: 'Flexible engagement models bring senior talent without ballooning spend.',
        },
        {
          title: 'Redesigning SaaS Solutions',
          text: 'Refactor code and adapt architecture for modern cloud environments.',
        },
        {
          title: 'New Feature Development',
          text: 'Ship market-fit features with modern stacks while your team stays focused.',
        },
        {
          title: 'Securing Business Data',
          text: 'Encryption protocols and security expertise that protect your most critical asset.',
        },
      ],
    },
    midCta: {
      title: 'Build a SaaS product that can scale',
      text: 'Work with a SaaS development company that understands multi-tenant architecture and recurring revenue.',
      button: 'Start Your Project',
      href: '/contact',
    },
    cta: {
      title: 'Let’s ship your next SaaS release',
      text: 'From MVP to enterprise-ready platforms—billing, roles, analytics, and resilient APIs included.',
    },
  },

  {
    slug: 'media-entertainment-solutions',
    navLabel: 'Media Entertainment Solutions',
    seoTitle: 'MyCloudPulse: Powering the Media & Entertainment Industry',
    seoDescription:
      'MyCloudPulse provides tailored IT solutions for media and entertainment companies. Enhance your audience reach.',
    hero: {
      eyebrow: 'Media & Entertainment',
      title: 'Media and Entertainment IT Solutions',
      lead: 'Streaming, games, sports apps, and entertainment platforms that help you reach and retain audiences.',
      image: `${MES}/hero.webp`,
      chips: ['Streaming', 'Games', 'Sports', 'Ticketing'],
      fit: 'contain',
    },
    intro: {
      eyebrow: 'Audience Growth',
      title: 'Build Experiences Audiences Come Back For',
      text: 'Media brands need products that stream reliably, engage fans, and monetize content. We craft entertainment platforms tuned for reach, retention, and performance.',
      asideTitle: 'From discovery to loyalty.',
      asideText:
        'Whether you launch live streams, games, or social entertainment, we align product craft with the pace of content and community.',
    },
    offerings: {
      eyebrow: 'Solutions',
      title: 'Media & Entertainment Solutions',
      lead: 'Apps and platforms that grow audiences and keep them engaged.',
      items: [
        {
          title: 'Live Streaming Apps',
          text: 'Broadcast live events with stable playback and interactive viewer features.',
        },
        {
          title: 'Mobile Games',
          text: 'Engaging mobile games designed for retention, monetization, and scale.',
        },
        {
          title: 'Sports Apps',
          text: 'Scores, news, schedules, and fan experiences in one mobile destination.',
        },
        {
          title: 'Video Sharing Portals',
          text: 'Upload, discover, and share video content with community-ready tooling.',
        },
        {
          title: 'Ticket Booking',
          text: 'Event discovery and checkout flows that convert browsers into attendees.',
        },
        {
          title: 'Entertainment Platforms',
          text: 'Multi-format hubs for shows, music, and on-demand entertainment.',
        },
        {
          title: 'Social Networking',
          text: 'Community features that help fans connect, create, and share.',
        },
        {
          title: 'Dating Portal',
          text: 'Matchmaking experiences with profiles, chat, and discovery mechanics.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Benefits',
      title: 'Advantages for Media & Entertainment Brands',
      lead: 'Capabilities that strengthen operations and audience monetization.',
      items: [
        {
          title: 'Business Process Transformation',
          text: 'Digitize production and distribution workflows for faster go-to-market.',
        },
        {
          title: 'Secure Infrastructure',
          text: 'Protect content, accounts, and payments with hardened platform foundations.',
        },
        {
          title: 'Process Excellence',
          text: 'Reliable delivery practices that keep releases predictable under pressure.',
        },
        {
          title: 'Multi-Channel Approach',
          text: 'Reach audiences across web, mobile, and social touchpoints consistently.',
        },
        {
          title: 'Content Distribution',
          text: 'Deliver media efficiently across regions and devices at scale.',
        },
        {
          title: 'Content Monetisation',
          text: 'Subscriptions, ads, and ticketing models that turn attention into revenue.',
        },
      ],
    },
    process: {
      eyebrow: 'Engagement',
      title: 'How We Assemble the Best Dedicated Development Team',
      items: [
        {
          title: 'Project Blueprint',
          text: 'Understand requirements and create a blueprint that fits your use case.',
        },
        {
          title: 'Proposal Sharing',
          text: 'Share vetted developer profiles for screening and interviews.',
        },
        {
          title: 'Team Onboarding',
          text: 'Onboard remote, onsite, or hybrid teams matched to your needs.',
        },
        {
          title: 'Cooperation Start',
          text: 'Begin delivery immediately with coordination across your stakeholders.',
        },
      ],
    },
    midCta: {
      title: 'Grow your audience with better entertainment tech',
      text: 'Let’s build streaming, gaming, and media platforms that fans love to use.',
      button: 'Contact Us',
      href: '/contact',
    },
    cta: {
      title: 'Launch your next entertainment product',
      text: 'Partner with MyCloudPulse for media IT solutions that expand reach and retention.',
    },
  },

  {
    slug: 'sports-prediction-game-development',
    navLabel: 'Sports Prediction Game Development',
    seoTitle: 'Sports Prediction App Development | MyCloudPulse Technology Pvt. Ltd.',
    seoDescription:
      'Develop a cutting-edge sports prediction app with MyCloudPulse Technology Pvt. Ltd.. We offer custom, AI-powered solutions for iOS, Android, and web. Contact us for a free quote!',
    hero: {
      eyebrow: 'Sports Prediction',
      title: 'Sports Prediction Game Development',
      lead: 'Tap into the booming world of sports prediction with custom, AI-powered platforms for iOS, Android, and web.',
      image: `${SPG}/hero.webp`,
      chips: ['AI Predictions', 'Live Odds', 'Multi-Sport', 'Wallets'],
      fit: 'contain',
    },
    intro: {
      eyebrow: 'Fan Engagement',
      title: 'Build Prediction Platforms Fans Trust',
      text: 'Sports prediction products succeed when odds, UX, and payments feel instant. We develop AI-ready apps that keep players engaged across sports and devices.',
      asideTitle: 'Custom builds or white-label speed.',
      asideText:
        'Launch with your brand, languages, and monetization model—backed by live updates, notifications, and wallet flows that players expect.',
    },
    offerings: {
      eyebrow: 'Capabilities',
      title: 'Sports Prediction Game Development Services',
      lead: 'Full-stack prediction products from MVP to multi-sport platforms.',
      items: [
        {
          title: 'Custom Sports Prediction',
          text: 'Tailored prediction apps designed around your brand and market rules.',
        },
        {
          title: 'AI Sports Prediction',
          text: 'AI-assisted insights and models that sharpen prediction experiences.',
        },
        {
          title: 'Multi Sports',
          text: 'Support multiple leagues and sports in a single engaging product.',
        },
        {
          title: 'White-Label',
          text: 'Ready-to-brand platforms that accelerate launch without starting from zero.',
        },
        {
          title: 'Live Streaming',
          text: 'Integrate live match viewing to keep users inside your app longer.',
        },
        {
          title: 'Regional Language',
          text: 'Localized experiences that feel native to each target market.',
        },
        {
          title: 'Instant Notification',
          text: 'Real-time alerts for odds moves, scores, and account activity.',
        },
        {
          title: 'Digital Wallet',
          text: 'Secure wallet flows for deposits, winnings, and withdrawals.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Benefits',
      title: 'Why Launch a Sports Prediction Platform',
      lead: 'Business outcomes that matter for operators and players alike.',
      items: [
        {
          title: 'Accurate Decision-Making',
          text: 'Data-backed experiences that help users place informed predictions.',
        },
        {
          title: 'Customizable',
          text: 'Flexible modules for sports, markets, branding, and monetization rules.',
        },
        {
          title: 'High Transparency',
          text: 'Clear odds, results, and transaction history that build player trust.',
        },
        {
          title: 'Revenue Generation',
          text: 'Monetization paths through engagement, wallets, and premium features.',
        },
        {
          title: 'Scalability',
          text: 'Architecture ready for traffic spikes during major sporting events.',
        },
        {
          title: 'Global Access',
          text: 'Multi-language and multi-market readiness for international audiences.',
        },
      ],
    },
    process: {
      eyebrow: 'How It Works',
      title: 'Player Journey on a Sports Prediction Platform',
      items: [
        {
          title: 'Registration',
          text: 'Users create accounts and set up profiles in minutes.',
        },
        {
          title: 'Match Exploration',
          text: 'Browse upcoming matches, markets, and prediction opportunities.',
        },
        {
          title: 'Bet Placement',
          text: 'Place predictions quickly with clear odds and confirmation flows.',
        },
        {
          title: 'Real-Time Updates',
          text: 'Follow scores, odds changes, and outcomes as events unfold.',
        },
        {
          title: 'Withdrawal',
          text: 'Cash out winnings through secure digital wallet withdrawals.',
        },
      ],
    },
    midCta: {
      title: 'Ready to Launch Your Own Sports Prediction Game?',
      text: 'Get a free quote for custom, AI-powered sports prediction apps on iOS, Android, and web.',
      button: 'Get a Free Quote',
      href: '/contact',
    },
    cta: {
      title: 'Build your sports prediction product',
      text: 'Partner with MyCloudPulse to ship a scalable prediction platform fans return to every match day.',
    },
  },

  {
    slug: 'digital-marketing-services',
    navLabel: 'Digital Marketing Services',
    seoTitle: 'Digital Marketing Services | Boost Your Online Growth with MyCloudPulse',
    seoDescription:
      'Unlock your brand’s full potential with MyCloudPulse’s expert digital marketing services. From SEO and PPC to social media and content marketing, we drive real results tailored to your business goals.',
    hero: {
      eyebrow: 'Digital Marketing',
      title: 'Digital Marketing Agency',
      lead: 'Unlock brand success with digital marketing services that deliver traffic, leads, and measurable ROI.',
      image: `${DMS}/hero.webp`,
      chips: ['SEO', 'PPC', 'Social', 'Content'],
      fit: 'contain',
    },
    intro: {
      eyebrow: 'Growth',
      title: 'Marketing That Moves the Needle',
      text: 'Visibility alone is not enough—you need qualified demand. We run SEO, PPC, social, and content programs aligned to your pipeline goals.',
      asideTitle: 'Strategy first, channels second.',
      asideText:
        'Every campaign starts with clear KPIs, audience insight, and a plan you can measure—so spend stays accountable to outcomes.',
    },
    offerings: {
      eyebrow: 'Services',
      title: 'Digital Marketing Services We Offer',
      lead: 'Full-funnel programs that attract, convert, and retain customers online.',
      items: [
        {
          title: 'SEO',
          text: 'Technical and content SEO that improves rankings and organic traffic quality.',
        },
        {
          title: 'PPC Advertising',
          text: 'Paid search and display campaigns optimized for cost-efficient conversions.',
        },
        {
          title: 'Social Media Marketing',
          text: 'Channel strategies that grow audiences and drive engagement that converts.',
        },
        {
          title: 'White Label',
          text: 'White-label digital marketing execution for agencies that need reliable delivery.',
        },
        {
          title: 'Link Building',
          text: 'Authority-building outreach that strengthens domain trust and rankings.',
        },
        {
          title: 'Content Marketing',
          text: 'Content that educates buyers and supports SEO, social, and nurture goals.',
        },
        {
          title: 'ORM',
          text: 'Online reputation management that protects and improves brand perception.',
        },
        {
          title: 'CRO',
          text: 'Conversion rate optimization that turns more visitors into leads and sales.',
        },
      ],
    },
    benefits: {
      eyebrow: 'Why Us',
      title: 'Why Choose MyCloudPulse for Digital Marketing',
      lead: 'A partner focused on clarity, performance, and accountable growth.',
      items: [
        {
          title: 'Tailored Strategies',
          text: 'Plans shaped around your market, offer, and growth stage—not templates.',
        },
        {
          title: 'Performance-Driven Campaigns',
          text: 'Creative and media decisions guided by conversion and pipeline data.',
        },
        {
          title: 'Full Transparency',
          text: 'Clear reporting so you always know what is working and why.',
        },
        {
          title: 'Proven Track Record',
          text: 'Repeatable playbooks refined across industries and campaign types.',
        },
        {
          title: 'Dedicated Account Managers',
          text: 'A single point of contact who owns strategy, execution, and communication.',
        },
        {
          title: 'Focus on ROI',
          text: 'Budgets prioritized toward channels and tactics that return measurable value.',
        },
      ],
    },
    process: {
      eyebrow: 'Process',
      title: 'Our Digital Marketing Process',
      items: [
        {
          title: 'Develop Strategy',
          text: 'Define goals, audiences, and channel priorities with clear KPIs.',
        },
        {
          title: 'Custom Plan',
          text: 'Build a campaign plan matched to your budget and timeline.',
        },
        {
          title: 'Execution',
          text: 'Launch SEO, ads, social, and content with disciplined delivery.',
        },
        {
          title: 'Optimization',
          text: 'Iterate creatives, bids, and pages based on performance signals.',
        },
        {
          title: 'Reporting',
          text: 'Share transparent results and next actions every reporting cycle.',
        },
      ],
    },
    midCta: {
      title: 'Ready to grow with digital marketing?',
      text: 'Talk to MyCloudPulse about SEO, PPC, social, and content programs built for measurable ROI.',
      button: 'Contact Us',
      href: '/contact',
    },
    cta: {
      title: 'Boost your online growth',
      text: 'Partner with MyCloudPulse for digital marketing services that turn attention into pipeline.',
    },
  },
];

export function getMarketingService(slug: string): MarketingServicePage | undefined {
  return marketingServices.find((page) => page.slug === slug);
}
