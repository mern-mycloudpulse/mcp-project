import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';

const base = {
  heroCta: 'Explore Project',
  deviceFrame: false as const,
  secondaryCta: 'Start Your Project',
};

export const newPortfolioCaseStudies: ProjectCaseStudy[] = [
  {
    ...base,
    slug: 'case-study-qpay',
    route: '/case-study-qpay',
    name: 'QPay',
    label: 'FinTech · Digital Wallet & Payments',
    headline: 'A Secure, Scalable eWallet for Fast Digital Payments',
    description:
      'QPay is a digital wallet platform built for fast peer-to-peer transfers, merchant payments, and realtime settlement across India. The product focuses on trustworthy money movement, resilient peak-load performance, and compliance-ready architecture.',
    contribution:
      'MyCloudPulse engineered wallet management, realtime transaction flows, fraud-aware controls, and cloud scalability so QPay could grow without sacrificing settlement speed or security.',
    theme: 'fintech',
    logo: '/images/clients-logos/qpay-logo.webp',
    image: '/images/portfolio/case-study-qpay/hero-section.webp',
    imageAlt: 'QPay digital wallet and payments experience',
    overview: {
      title: 'Realtime payments with enterprise-grade wallet controls',
      paragraphs: [
        'QPay helps users send, receive, and manage money through a secure digital wallet experience designed for everyday Indian payments.',
        'The platform needed to feel instant for customers while remaining resilient under peak load, with clear transaction history, KYC-ready account flows, and admin visibility for operations teams.',
        'MyCloudPulse shaped QPay around wallet balances, P2P transfers, merchant acceptance, notifications, and compliance-minded security controls.',
      ],
      facts: [
        { label: 'Industry', value: 'FinTech / Digital Payments' },
        { label: 'Product Type', value: 'eWallet Platform' },
        { label: 'Focus', value: 'P2P Transfers, Merchant Payments & Settlement' },
      ],
    },
    challenge: {
      title: 'Building trust and speed into a high-growth wallet',
      paragraphs: [
        'QPay needed a trustworthy wallet that could handle growth, settle quickly, and stay resilient under peak load.',
        'Fragmented payment experiences and delayed settlement reduce user confidence. The product required secure authentication, reliable ledgering, and a mobile-first experience that still supported operational oversight.',
      ],
      bullets: [
        'Realtime transaction processing',
        'Secure wallet and account management',
        'Peak-load resilience',
        'Compliance-ready architecture',
        'Clear transaction visibility',
      ],
    },
    solution: {
      title: 'Wallet infrastructure designed for scale and trust',
      paragraphs: [
        'MyCloudPulse delivered wallet management, realtime transactions, and cloud scalability with enterprise-grade security controls.',
        'The solution combined a clean consumer payment experience with backend services for balances, settlement, notifications, and admin operations.',
      ],
      bullets: [
        'Digital wallet balances and ledgers',
        'Peer-to-peer transfers',
        'Merchant payment flows',
        'Transaction history and status tracking',
        'Push notifications',
        'Admin and operations controls',
        'Cloud-ready scaling patterns',
      ],
    },
    features: [
      { icon: 'wallet', title: 'Digital Wallet', description: 'Manage balances, funding, and spendable wallet value through a secure account layer.' },
      { icon: 'payments', title: 'P2P Transfers', description: 'Send and receive money quickly with clear confirmation and status tracking.' },
      { icon: 'mobile', title: 'Merchant Payments', description: 'Support everyday checkout and merchant acceptance flows within the same wallet experience.' },
      { icon: 'security', title: 'Security Controls', description: 'Authentication, authorization, and protected transaction handling designed for financial data.' },
      { icon: 'records', title: 'Transaction History', description: 'Give users and operators a reliable record of payment activity and outcomes.' },
      { icon: 'scale', title: 'Cloud Scalability', description: 'Architecture prepared for traffic spikes and growing active-user volume.' },
    ],
    experience: {
      title: 'A payment journey that feels immediate and understandable',
      subtitle: 'Sign in → Fund wallet → Send or pay → Confirm → Track status',
      paragraphs: [
        'QPay focuses on reducing friction around everyday money movement while keeping critical payment details visible.',
        'Users can fund their wallet, complete a transfer or merchant payment, and review the outcome without leaving the product.',
      ],
    },
    journey: [
      { title: 'Sign In', description: 'Users access their wallet account securely.' },
      { title: 'Fund Wallet', description: 'Balances are topped up through supported funding methods.' },
      { title: 'Send or Pay', description: 'Users choose a P2P transfer or merchant payment flow.' },
      { title: 'Confirm', description: 'Amount, recipient, and payment details are reviewed before submission.' },
      { title: 'Track Status', description: 'Users monitor settlement status and history.' },
    ],
    technology: {
      intro: 'QPay uses a FinTech stack suited to wallets, payments, and realtime settlement workflows.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'React Native', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js', 'REST APIs'] },
        { title: 'Data', icon: 'records', items: ['PostgreSQL', 'Redis'] },
        { title: 'Cloud & Security', icon: 'shield', items: ['AWS', 'Encrypted transit', 'Role-based access'] },
      ],
      closing: 'The stack prioritizes reliable ledgering, responsive mobile UX, and operational visibility.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Mapped wallet use cases, settlement expectations, compliance needs, and peak-load risks.' },
      { title: 'Architecture & Design', description: 'Defined wallet ledgers, payment states, mobile journeys, and admin controls.' },
      { title: 'Development', description: 'Built wallet, transfer, merchant, notification, and operations capabilities.' },
      { title: 'Testing & Hardening', description: 'Validated transaction integrity, concurrency, authentication, and failure handling.' },
      { title: 'Launch & Optimization', description: 'Deployed the platform and refined performance around real payment traffic.' },
    ],
    results: {
      title: 'Faster payments with room to scale',
      paragraphs: [
        'QPay demonstrates how a focused wallet product can combine speed, security, and growth readiness.',
        'The engagement delivered measurable improvements in transaction success and platform scale.',
      ],
      bullets: [
        '92% faster transaction processing and payment success',
        '4X increase in platform scale and active users',
        'Realtime wallet operations with clearer settlement visibility',
      ],
    },
    highlights: [
      { label: 'Project', value: 'QPay' },
      { label: 'Industry', value: 'FinTech / Digital Payments' },
      { label: 'Product Type', value: 'eWallet Platform' },
      { label: 'Core Focus', value: 'P2P, Merchant Payments & Settlement' },
      { label: 'Outcome', value: '92% faster processing · 4X scale' },
    ],
    faqs: [
      { q: 'What is QPay?', a: 'QPay is a digital wallet platform for fast peer-to-peer transfers, merchant payments, and realtime settlement.' },
      { q: 'What did MyCloudPulse build?', a: 'Wallet management, realtime transactions, security controls, notifications, and cloud-ready scaling patterns.' },
      { q: 'Is QPay designed for the Indian market?', a: 'Yes. The product is positioned for digital payments across India.' },
      { q: 'Does QPay support merchant payments?', a: 'Yes. Merchant payment flows sit alongside peer-to-peer transfers in the same wallet experience.' },
      { q: 'How does QPay handle growth?', a: 'The architecture was planned for peak-load resilience and expanding active-user volume.' },
    ],
    finalCta: {
      title: 'Looking to Build a Digital Wallet Like QPay?',
      description: 'Launch a secure eWallet experience with realtime payments, merchant flows, and cloud scalability.',
      button: 'Start Your FinTech Project',
    },
    seo: {
      title: 'QPay Case Study — Secure Digital Wallet & Payment Platform',
      description: 'See how MyCloudPulse built QPay, a secure and scalable eWallet for fast digital payments, realtime settlement, and growth-ready architecture.',
    },
  },
  {
    ...base,
    slug: 'ewallet-app-development',
    route: '/ewallet-app-development',
    name: 'eWallet Platform',
    label: 'FinTech · Digital Wallet Product',
    headline: 'Payments that fit in a palm',
    description:
      'A feature-rich digital wallet product experience covering peer-to-peer transfers, cross-border payments, contactless checkout, merchant POS, and modern wallet models — designed for trust, speed, and everyday usability.',
    contribution:
      'MyCloudPulse designed and engineered a digital wallet platform foundation with secure transaction flows, admin and user panels, and flexible wallet models for consumer and merchant use cases.',
    theme: 'fintech',
    image: '/images/portfolio/ewallet-app-development/hero-section.webp',
    imageAlt: 'Digital eWallet mobile payments experience',
    overview: {
      title: 'A wallet product built for everyday and advanced payment flows',
      paragraphs: [
        'Digital wallets succeed when money movement feels effortless and secure. This eWallet platform brings P2P transfers, merchant payments, contactless options, and operational controls into one product experience.',
        'The engagement focused on user trust, fraud-aware controls, multi-wallet models, and scalable payment infrastructure.',
      ],
      facts: [
        { label: 'Industry', value: 'FinTech / Digital Payments' },
        { label: 'Product Type', value: 'eWallet App Platform' },
        { label: 'Focus', value: 'P2P, Cross-border, NFC/QR & Merchant Flows' },
      ],
    },
    challenge: {
      title: 'Fragmented payment experiences slow adoption',
      paragraphs: [
        'Users and merchants often juggle separate tools for transfers, checkout, and settlements.',
        'A modern wallet needs to unify those journeys while remaining secure enough for financial data and flexible enough for closed, semi-closed, and open wallet models.',
      ],
      bullets: [
        'Secure P2P and merchant payments',
        'Contactless and QR checkout',
        'Cross-border transfer support',
        'Admin and vendor operations',
        'Fraud and fee-model flexibility',
      ],
    },
    solution: {
      title: 'One wallet product with modular payment capabilities',
      paragraphs: [
        'MyCloudPulse delivered a digital wallet experience with modern stacks, fraud controls, and panels for users, vendors, and administrators.',
        'The product structure supports multiple wallet models and payment rails so businesses can launch with the flows their market needs first.',
      ],
      bullets: [
        'Custom multi-currency wallets',
        'Contactless NFC and QR payments',
        'Cross-border transfer journeys',
        'POS and payment-gateway integrations',
        'User, vendor, and admin panels',
        'Closed, semi-closed, and open wallet models',
      ],
    },
    features: [
      { icon: 'wallet', title: 'Custom eWallet', description: 'Multi-currency balances, fees, reconciliation, and settlement rules tailored to the business.' },
      { icon: 'payments', title: 'P2P & Merchant Flows', description: 'Everyday transfer and checkout journeys designed for speed and clarity.' },
      { icon: 'mobile', title: 'Contactless Payments', description: 'NFC and QR experiences for quick in-store acceptance with lower friction.' },
      { icon: 'integration', title: 'Payment Gateways', description: 'Connect regional and global gateways into a consistent checkout path.' },
      { icon: 'roles', title: 'Role-Based Panels', description: 'Dedicated experiences for users, vendors, and administrators.' },
      { icon: 'security', title: 'Fraud-Aware Controls', description: 'Security patterns and monitoring designed around sensitive financial activity.' },
    ],
    experience: {
      title: 'A palm-ready payment experience',
      subtitle: 'Onboard → Fund → Transfer or Pay → Confirm → Manage',
      paragraphs: [
        'The product experience prioritizes fast money movement without hiding important confirmation details.',
        'Users can fund a wallet, complete a transfer or merchant payment, and manage history from a single mobile-first interface.',
      ],
    },
    journey: [
      { title: 'Onboard', description: 'Users create an account and complete required verification steps.' },
      { title: 'Fund', description: 'Wallet balances are topped up through supported methods.' },
      { title: 'Transfer or Pay', description: 'Users choose P2P, merchant, or contactless payment flows.' },
      { title: 'Confirm', description: 'Payment details are reviewed before funds move.' },
      { title: 'Manage', description: 'History, fees, and account settings stay available after the transaction.' },
    ],
    technology: {
      intro: 'The eWallet platform uses a payments-ready stack for mobile clients, APIs, and secure transaction services.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React Native', 'React', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js', 'REST APIs'] },
        { title: 'Data', icon: 'records', items: ['PostgreSQL', 'Redis'] },
        { title: 'Payments & Cloud', icon: 'payments', items: ['Gateway integrations', 'AWS', 'Encryption'] },
      ],
      closing: 'Architecture choices emphasize reliability, auditability, and a smooth mobile payment experience.',
    },
    process: [
      { title: 'Discovery', description: 'Defined wallet models, payment rails, compliance expectations, and MVP priorities.' },
      { title: 'Product Design', description: 'Mapped user, vendor, and admin journeys around funding, transfers, and checkout.' },
      { title: 'Development', description: 'Implemented wallet services, panels, gateway connections, and notification flows.' },
      { title: 'QA & Security', description: 'Validated transaction integrity, access control, and failure handling.' },
      { title: 'Launch Support', description: 'Prepared deployment, monitoring, and iteration paths after go-live.' },
    ],
    results: {
      title: 'A wallet foundation ready for real markets',
      paragraphs: [
        'The platform gives businesses a practical starting point for consumer and merchant wallet products.',
        'Modular capabilities make it easier to launch core payments first and expand into advanced flows later.',
      ],
      bullets: [
        'Unified P2P and merchant payment experience',
        'Flexible closed, semi-closed, and open wallet models',
        'Operational panels for users, vendors, and admins',
      ],
    },
    highlights: [
      { label: 'Project', value: 'eWallet Platform' },
      { label: 'Industry', value: 'FinTech / Digital Payments' },
      { label: 'Product Type', value: 'Digital Wallet App' },
      { label: 'Core Focus', value: 'P2P, Contactless & Merchant Payments' },
    ],
    faqs: [
      { q: 'What is included in the eWallet platform?', a: 'Wallet balances, P2P transfers, merchant payments, contactless options, gateway integrations, and role-based panels.' },
      { q: 'Can different wallet models be supported?', a: 'Yes. Closed, semi-closed, and open wallet models can be tailored to the business ecosystem.' },
      { q: 'Does the product support contactless payments?', a: 'Yes. NFC and QR checkout flows are part of the payment experience.' },
      { q: 'Is the platform suitable for cross-border transfers?', a: 'Cross-border payment journeys can be included based on market and partner requirements.' },
      { q: 'Who is this product for?', a: 'Fintech startups, payment businesses, and brands launching consumer or merchant wallet experiences.' },
    ],
    finalCta: {
      title: 'Build a Digital Wallet Users Trust',
      description: 'Launch secure P2P, merchant, and contactless payment experiences with a scalable eWallet product foundation.',
      button: 'Talk to FinTech Experts',
    },
    seo: {
      title: 'eWallet App Development | Digital Wallet Platform Case Study',
      description: 'Explore MyCloudPulse’s digital wallet platform work covering P2P transfers, contactless payments, merchant flows, and secure eWallet architecture.',
    },
  },
  {
    ...base,
    slug: 'sports-prediction-game-development',
    route: '/sports-prediction-game-development',
    name: 'Sports Prediction Platform',
    label: 'Gaming · Sports Prediction Product',
    headline: 'Sports prediction experiences fans return to every match day',
    description:
      'A sports prediction platform built for multi-sport markets, live updates, wallets, and AI-assisted insights — designed to keep fans engaged across iOS, Android, and web.',
    contribution:
      'MyCloudPulse shaped a prediction product foundation around match discovery, odds clarity, realtime updates, wallet flows, and scalable match-day traffic patterns.',
    theme: 'entertainment',
    image: '/images/portfolio/sports-prediction-game-development/hero-section.webp',
    imageAlt: 'Sports prediction game platform experience',
    overview: {
      title: 'Prediction products that feel instant and trustworthy',
      paragraphs: [
        'Sports prediction platforms succeed when odds, UX, and payments feel immediate. This product brings multi-sport markets, live updates, and wallet journeys into one fan-facing experience.',
        'The engagement focused on clear prediction flows, engagement loops, and architecture ready for traffic spikes during major events.',
      ],
      facts: [
        { label: 'Industry', value: 'Sports / Gaming' },
        { label: 'Product Type', value: 'Sports Prediction Platform' },
        { label: 'Focus', value: 'AI Insights, Live Odds, Wallets & Multi-Sport' },
      ],
    },
    challenge: {
      title: 'Fans abandon slow or unclear prediction journeys',
      paragraphs: [
        'Prediction products lose trust when odds are confusing, updates lag, or withdrawals feel unreliable.',
        'Operators need a platform that supports multiple sports, realtime match context, localization, and secure wallet activity without becoming difficult to operate.',
      ],
      bullets: [
        'Clear prediction placement',
        'Realtime score and odds updates',
        'Multi-sport coverage',
        'Secure wallet deposits and withdrawals',
        'Match-day scalability',
      ],
    },
    solution: {
      title: 'A fan-ready prediction platform with operator flexibility',
      paragraphs: [
        'MyCloudPulse delivered a sports prediction experience with custom branding options, AI-assisted insights, live updates, and wallet support.',
        'The product can launch as a focused MVP or expand into multi-sport markets with localized experiences.',
      ],
      bullets: [
        'Custom and white-label prediction apps',
        'AI-assisted prediction insights',
        'Multi-sport and multi-league support',
        'Live updates and notifications',
        'Digital wallet deposits and withdrawals',
        'Regional language readiness',
      ],
    },
    features: [
      { icon: 'play', title: 'Match Exploration', description: 'Browse upcoming matches, markets, and prediction opportunities in a clear catalog.' },
      { icon: 'engagement', title: 'Prediction Placement', description: 'Place predictions quickly with transparent odds and confirmation flows.' },
      { icon: 'performance', title: 'Live Updates', description: 'Follow scores, odds changes, and outcomes as events unfold.' },
      { icon: 'wallet', title: 'Digital Wallet', description: 'Support deposits, winnings, and withdrawals through secure wallet journeys.' },
      { icon: 'content', title: 'AI Insights', description: 'Surface AI-assisted insights that help fans make more informed predictions.' },
      { icon: 'scale', title: 'Match-Day Scale', description: 'Architecture prepared for traffic spikes during major sporting events.' },
    ],
    experience: {
      title: 'A prediction journey fans can complete in minutes',
      subtitle: 'Register → Explore matches → Place prediction → Follow live → Withdraw',
      paragraphs: [
        'The experience keeps the prediction path short while making odds and outcomes easy to understand.',
        'Realtime updates and wallet visibility help fans stay inside the product throughout the match cycle.',
      ],
    },
    journey: [
      { title: 'Registration', description: 'Users create accounts and set up profiles quickly.' },
      { title: 'Match Exploration', description: 'Fans browse upcoming matches and prediction markets.' },
      { title: 'Prediction Placement', description: 'Predictions are placed with clear odds and confirmation.' },
      { title: 'Real-Time Updates', description: 'Scores, odds, and outcomes update as events unfold.' },
      { title: 'Withdrawal', description: 'Winnings can be withdrawn through secure wallet flows.' },
    ],
    technology: {
      intro: 'The sports prediction platform uses a realtime-friendly stack for apps, odds updates, and wallet services.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React Native', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js', 'WebSockets'] },
        { title: 'Data', icon: 'records', items: ['PostgreSQL', 'Redis'] },
        { title: 'Realtime & Cloud', icon: 'performance', items: ['Live feeds', 'Push notifications', 'AWS'] },
      ],
      closing: 'The architecture prioritizes low-latency updates and reliable wallet operations during peak events.',
    },
    process: [
      { title: 'Discovery', description: 'Defined sports markets, monetization model, compliance considerations, and MVP scope.' },
      { title: 'Experience Design', description: 'Mapped match discovery, prediction placement, live updates, and wallet journeys.' },
      { title: 'Development', description: 'Built multi-sport catalogs, prediction flows, notifications, and wallet capabilities.' },
      { title: 'Load & QA', description: 'Validated realtime updates, concurrent usage, and payment-related workflows.' },
      { title: 'Launch', description: 'Prepared release, monitoring, and iteration for match-day operations.' },
    ],
    results: {
      title: 'A prediction product ready for engaged fan audiences',
      paragraphs: [
        'The platform gives operators a practical path to launch sports prediction experiences with clear UX and growth room.',
        'Realtime engagement and wallet support help convert match interest into repeat usage.',
      ],
      bullets: [
        'Multi-sport prediction catalog',
        'Live updates and notifications',
        'Wallet-backed deposits and withdrawals',
      ],
    },
    highlights: [
      { label: 'Project', value: 'Sports Prediction Platform' },
      { label: 'Industry', value: 'Sports / Gaming' },
      { label: 'Product Type', value: 'Prediction App' },
      { label: 'Core Focus', value: 'Live Odds, AI Insights & Wallets' },
    ],
    faqs: [
      { q: 'What does the sports prediction platform include?', a: 'Match catalogs, prediction placement, live updates, notifications, wallet flows, and multi-sport support.' },
      { q: 'Can the product support multiple sports?', a: 'Yes. Multiple leagues and sports can be included in one engaging product.' },
      { q: 'Does it support wallets?', a: 'Yes. Deposits, winnings, and withdrawals can be handled through secure digital wallet journeys.' },
      { q: 'Is AI part of the experience?', a: 'AI-assisted insights can be included to strengthen prediction experiences.' },
      { q: 'Can it launch as a white-label product?', a: 'Yes. Ready-to-brand options can accelerate launch without starting from zero.' },
    ],
    finalCta: {
      title: 'Ready to Launch Your Sports Prediction Product?',
      description: 'Build a scalable prediction platform with live updates, wallets, and fan-ready experiences across devices.',
      button: 'Get a Free Quote',
    },
    seo: {
      title: 'Sports Prediction App Development | Platform Case Study',
      description: 'Explore MyCloudPulse’s sports prediction platform work covering multi-sport markets, live updates, AI insights, and wallet-ready fan experiences.',
    },
  },
  {
    ...base,
    slug: 'media-entertainment-solutions',
    route: '/media-entertainment-solutions',
    name: 'Media & Entertainment',
    label: 'Entertainment · Streaming & Media Platforms',
    headline: 'Media and entertainment platforms that grow audience reach',
    description:
      'A media and entertainment product foundation for streaming, live events, games, sports apps, ticketing, and fan communities — built for reliable playback, discovery, and monetization.',
    contribution:
      'MyCloudPulse shaped entertainment platform experiences around audience growth, content delivery performance, engagement loops, and flexible revenue models across web and mobile.',
    theme: 'entertainment',
    image: '/images/portfolio/media-entertainment-solutions/hero-section.webp',
    imageAlt: 'Media and entertainment streaming platform experience',
    overview: {
      title: 'Entertainment products audiences return to',
      paragraphs: [
        'Media brands need products that stream reliably, engage fans, and monetize content. This portfolio solution covers streaming, live experiences, games, sports apps, and multi-format entertainment hubs.',
        'The focus is reach, retention, and performance — from discovery and playback to subscriptions, ads, and community features.',
      ],
      facts: [
        { label: 'Industry', value: 'Media & Entertainment' },
        { label: 'Product Type', value: 'Streaming & Entertainment Platform' },
        { label: 'Focus', value: 'Streaming, Live, Games, Sports & Ticketing' },
      ],
    },
    challenge: {
      title: 'Audience attention is hard to win and harder to keep',
      paragraphs: [
        'Entertainment products fail when playback is unreliable, discovery is weak, or monetization feels bolted on.',
        'Operators need platforms that handle content delivery, fan engagement, and revenue models while staying fast across devices and networks.',
      ],
      bullets: [
        'Reliable streaming playback',
        'Discovery and personalization',
        'Live event scale',
        'Creator and rights workflows',
        'Flexible monetization',
      ],
    },
    solution: {
      title: 'A media platform foundation for growth and retention',
      paragraphs: [
        'MyCloudPulse delivers entertainment product capabilities spanning OTT streaming, live events, sports apps, video sharing, ticketing, and social entertainment layers.',
        'The solution aligns product craft with content velocity so brands can launch, engage, and monetize across channels.',
      ],
      bullets: [
        'OTT and streaming catalogs',
        'Live streaming with interactive features',
        'Sports scores, schedules, and fan apps',
        'Video sharing and community tooling',
        'Ticket booking and event checkout',
        'Subscriptions, ads, and hybrid revenue',
      ],
    },
    features: [
      { icon: 'play', title: 'Live Streaming Apps', description: 'Broadcast live events with stable playback and interactive viewer features.' },
      { icon: 'content', title: 'OTT & On-Demand', description: 'Catalogs, recommendations, and multi-device playback for video and audio products.' },
      { icon: 'engagement', title: 'Sports & Fan Apps', description: 'Scores, news, schedules, and fan experiences in one mobile destination.' },
      { icon: 'navigation', title: 'Ticket Booking', description: 'Event discovery and checkout flows that convert browsers into attendees.' },
      { icon: 'platform', title: 'Entertainment Hubs', description: 'Multi-format hubs for shows, music, games, and on-demand entertainment.' },
      { icon: 'performance', title: 'Delivery Performance', description: 'CDN, encoding, and player strategies that protect quality across networks.' },
    ],
    experience: {
      title: 'From discovery to loyalty in one entertainment journey',
      subtitle: 'Discover → Watch or join live → Engage → Subscribe or book → Return',
      paragraphs: [
        'The experience prioritizes fast discovery, reliable playback, and clear paths into community and monetization.',
        'Fans can move between live, on-demand, and interactive formats without losing context.',
      ],
    },
    journey: [
      { title: 'Discover', description: 'Users browse catalogs, schedules, and featured entertainment content.' },
      { title: 'Watch or Join Live', description: 'Playback and live streams start quickly across supported devices.' },
      { title: 'Engage', description: 'Chat, social, and fan features turn viewing into community participation.' },
      { title: 'Subscribe or Book', description: 'Users convert through subscriptions, tickets, or premium options.' },
      { title: 'Return', description: 'Personalization and notifications bring audiences back for the next release.' },
    ],
    technology: {
      intro: 'The media platform uses a streaming-ready stack for apps, content delivery, and engagement services.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React', 'React Native', 'Next.js'] },
        { title: 'Backend', icon: 'api', items: ['Node.js', 'APIs', 'Realtime services'] },
        { title: 'Media', icon: 'play', items: ['CDN delivery', 'Adaptive streaming', 'Encoding pipelines'] },
        { title: 'Cloud', icon: 'scale', items: ['AWS', 'Autoscaling', 'Monitoring'] },
      ],
      closing: 'Architecture choices prioritize low-latency playback, concurrent viewers, and flexible monetization.',
    },
    process: [
      { title: 'Audience & Catalog Discovery', description: 'Clarify content types, devices, geographies, and monetization goals.' },
      { title: 'Platform Architecture', description: 'Design media pipelines, DRM options, and app experiences for target devices.' },
      { title: 'Build & Soft Launch', description: 'Ship core playback and discovery, then tune performance with real traffic.' },
      { title: 'Grow Reach & Revenue', description: 'Expand channels, personalization, and monetization as the catalog matures.' },
    ],
    results: {
      title: 'Entertainment products ready for audience growth',
      paragraphs: [
        'The platform gives media brands a practical path to launch streaming and entertainment experiences with engagement and revenue in mind.',
        'Reliable delivery and flexible monetization help turn attention into retention.',
      ],
      bullets: [
        'Streaming and live entertainment foundation',
        'Fan engagement and community features',
        'Subscription, ads, and ticketing readiness',
      ],
    },
    highlights: [
      { label: 'Project', value: 'Media & Entertainment' },
      { label: 'Industry', value: 'Media & Entertainment' },
      { label: 'Product Type', value: 'Streaming & Fan Platforms' },
      { label: 'Core Focus', value: 'Reach, Retention & Monetization' },
    ],
    faqs: [
      { q: 'Do you support both video and audio products?', a: 'Yes. Streaming video, live audio, podcasts, and hybrid entertainment experiences can be included.' },
      { q: 'Can you integrate DRM and rights management?', a: 'Content protection and access models can be implemented to match your distribution strategy.' },
      { q: 'Which devices can you target?', a: 'Mobile, web, and connected experiences depending on your audience — prioritized during discovery.' },
      { q: 'What monetization models are supported?', a: 'Subscriptions, ads, pay-per-view, ticketing, and hybrid models can be wired into the platform.' },
      { q: 'Can live streaming be included?', a: 'Yes. Live event experiences with interactive viewer features are part of the solution set.' },
    ],
    finalCta: {
      title: 'Launch Your Next Entertainment Product',
      description: 'Partner with MyCloudPulse for media platforms that expand reach, retention, and monetization.',
      button: 'Start Your Media Project',
    },
    seo: {
      title: 'Media & Entertainment Solutions | Streaming Platform Case Study',
      description: 'Explore MyCloudPulse media and entertainment platform work covering streaming, live events, sports apps, ticketing, and audience monetization.',
    },
  },
  {
    ...base,
    slug: 'bigbasket-app-clone-development',
    route: '/bigbasket-app-clone-development',
    name: 'BigBasket Clone',
    label: 'Grocery · Online Grocery Delivery Platform',
    headline: 'A BigBasket-style grocery app for catalog, checkout, and delivery',
    description:
      'An online grocery delivery platform inspired by BigBasket — built around product catalogs, slot-based delivery, picker and rider operations, secure checkout, and admin control for high-volume grocery commerce.',
    contribution:
      'MyCloudPulse designed a grocery commerce foundation covering customer apps, picker/rider workflows, inventory-aware catalogs, and delivery operations so businesses can launch BigBasket-like experiences for their market.',
    theme: 'product',
    image: '/images/portfolio/bigbasket-app-clone-development/hero-section.webp',
    imageAlt: 'BigBasket-style grocery delivery app experience',
    overview: {
      title: 'Grocery commerce built around catalog, checkout, and delivery',
      paragraphs: [
        'A BigBasket-style grocery product needs more than a shopping cart. It needs browseable categories, reliable search, delivery slots, picker productivity, and rider tracking that stay in sync.',
        'This portfolio solution brings customer, operations, and admin experiences together for online grocery businesses.',
      ],
      facts: [
        { label: 'Industry', value: 'Grocery / Quick Commerce' },
        { label: 'Product Type', value: 'Grocery Delivery Platform' },
        { label: 'Focus', value: 'Catalog, Slots, Checkout, Picker & Rider Ops' },
      ],
    },
    challenge: {
      title: 'Grocery orders fail when catalog and operations fall out of sync',
      paragraphs: [
        'Customers abandon grocery apps when products are unavailable, slots are unclear, or delivery tracking feels unreliable.',
        'Operators need one system that connects store inventory, pickers, riders, payments, and customer communication during peak shopping windows.',
      ],
      bullets: [
        'Accurate product catalogs and availability',
        'Slot-based delivery scheduling',
        'Picker and rider coordination',
        'Secure checkout and payments',
        'Admin visibility across orders',
      ],
    },
    solution: {
      title: 'An end-to-end grocery delivery product experience',
      paragraphs: [
        'MyCloudPulse built a BigBasket-inspired grocery platform around customer shopping flows, picker/rider apps, and an operations console.',
        'The experience keeps catalog, checkout, fulfillment, and delivery status connected from order placement to doorstep.',
      ],
      bullets: [
        'Customer grocery browsing and search',
        'Cart, offers, and secure checkout',
        'Delivery slot selection',
        'Picker and rider apps',
        'Order tracking and notifications',
        'Admin panel for catalog and operations',
      ],
    },
    features: [
      { icon: 'navigation', title: 'Catalog & Search', description: 'Category browsing, product discovery, and availability-aware grocery search.' },
      { icon: 'payments', title: 'Cart & Checkout', description: 'Offers, address management, and secure payment flows for grocery orders.' },
      { icon: 'records', title: 'Delivery Slots', description: 'Slot selection that aligns customer expectations with store and rider capacity.' },
      { icon: 'mobile', title: 'Picker & Rider Apps', description: 'Operational apps that help teams pick, pack, and deliver orders efficiently.' },
      { icon: 'engagement', title: 'Order Tracking', description: 'Live status updates and notifications from confirmation through delivery.' },
      { icon: 'platform', title: 'Admin Console', description: 'Central control for catalog, inventory, orders, and delivery operations.' },
    ],
    experience: {
      title: 'A grocery journey from aisle to doorstep',
      subtitle: 'Browse → Add to cart → Choose slot → Pay → Track delivery',
      paragraphs: [
        'Customers can find products quickly, schedule delivery, and follow order progress without switching channels.',
        'Behind the scenes, pickers and riders work from the same order context so fulfillment stays coordinated.',
      ],
    },
    journey: [
      { title: 'Browse Catalog', description: 'Customers explore categories, search products, and check availability.' },
      { title: 'Build Cart', description: 'Items, offers, and delivery preferences are added before checkout.' },
      { title: 'Choose Slot & Pay', description: 'Users select a delivery window and complete secure payment.' },
      { title: 'Pick & Dispatch', description: 'Store pickers fulfill the order and riders take over for delivery.' },
      { title: 'Track & Receive', description: 'Customers follow status updates until the order arrives.' },
    ],
    technology: {
      intro: 'The grocery platform uses a commerce-ready stack for apps, catalogs, orders, and delivery operations.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React Native', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js', 'REST APIs', 'Realtime updates'] },
        { title: 'Data', icon: 'records', items: ['PostgreSQL', 'Redis', 'Search indexing'] },
        { title: 'Maps & Payments', icon: 'payments', items: ['Maps/GPS', 'Payment gateways', 'Push notifications'] },
      ],
      closing: 'The architecture supports high-volume grocery catalogs, concurrent orders, and operational apps for pickers and riders.',
    },
    process: [
      { title: 'Discovery', description: 'Mapped grocery catalog needs, delivery models, service areas, and MVP priorities.' },
      { title: 'Experience Design', description: 'Designed customer, picker, rider, and admin journeys around slot-based fulfillment.' },
      { title: 'Development', description: 'Built catalog, checkout, slot booking, operations apps, and order tracking.' },
      { title: 'QA & Launch', description: 'Validated peak-order flows, payments, inventory sync, and delivery status updates.' },
      { title: 'Optimize', description: 'Improved search, slot utilization, and fulfillment speed after go-live.' },
    ],
    results: {
      title: 'A grocery platform ready for local market launch',
      paragraphs: [
        'The BigBasket-style product gives grocery businesses a practical path to online ordering and delivery operations.',
        'Connected customer and operations experiences reduce handoff gaps between checkout and fulfillment.',
      ],
      bullets: [
        'End-to-end grocery ordering and delivery flows',
        'Picker and rider operational support',
        'Admin control for catalog and order management',
      ],
    },
    highlights: [
      { label: 'Project', value: 'BigBasket Clone' },
      { label: 'Industry', value: 'Grocery / Quick Commerce' },
      { label: 'Product Type', value: 'Grocery Delivery App' },
      { label: 'Core Focus', value: 'Catalog, Slots & Fulfillment' },
    ],
    faqs: [
      { q: 'What is included in the BigBasket-style grocery platform?', a: 'Customer grocery apps, catalog and search, checkout, delivery slots, picker/rider apps, tracking, and an admin console.' },
      { q: 'Can delivery slots be customized?', a: 'Yes. Slot windows can be adapted to store capacity, service area, and operational rules.' },
      { q: 'Do you support picker and rider workflows?', a: 'Yes. Operational apps help teams pick, pack, and deliver grocery orders.' },
      { q: 'Is this suitable for dark stores and supermarket models?', a: 'The foundation can be adapted for supermarket fulfillment, dark-store models, or hybrid grocery operations.' },
      { q: 'Can payments and offers be integrated?', a: 'Yes. Secure checkout, offers, and payment gateway integrations are part of the commerce flow.' },
    ],
    finalCta: {
      title: 'Build a Grocery App Like BigBasket',
      description: 'Launch an online grocery platform with catalogs, delivery slots, picker/rider operations, and real-time order tracking.',
      button: 'Start Your Grocery Project',
    },
    seo: {
      title: 'BigBasket App Clone Development | Grocery Delivery Platform',
      description: 'Explore MyCloudPulse’s BigBasket-style grocery app development covering catalogs, checkout, delivery slots, picker/rider apps, and admin operations.',
    },
  },
  {
    ...base,
    slug: 'short-video-app-development',
    route: '/short-video-app-development',
    name: 'Short Video Platform',
    label: 'Entertainment · Short-Form Video Product',
    headline: 'A creator-ready short video app built for feeds, tools, and growth',
    description:
      'A TikTok-style short video platform covering vertical feeds, creator tools, publishing, insights, and moderation-ready workflows — designed to keep audiences watching and creators posting.',
    contribution:
      'MyCloudPulse engineered short-form video product foundations around discovery feeds, editing and publish flows, creator insights, and cloud-ready media delivery for iOS, Android, and web.',
    theme: 'entertainment',
    image: '/images/portfolio/short-video-app-development/hero-section.webp',
    imageAlt: 'Short video app development platform experience',
    overview: {
      title: 'Short-form video products that feel fast and familiar',
      paragraphs: [
        'Short video apps succeed when discovery, creation, and publishing feel effortless. This product brings vertical feeds, creator tooling, and performance insights into one mobile-first experience.',
        'The engagement focused on retention loops, creator workflows, and architecture ready for media-heavy traffic.',
      ],
      facts: [
        { label: 'Industry', value: 'Media / Social Entertainment' },
        { label: 'Product Type', value: 'Short Video Platform' },
        { label: 'Focus', value: 'Feeds, Creator Tools, Publish & Insights' },
      ],
    },
    challenge: {
      title: 'Audiences leave when feeds and creator tools feel slow',
      paragraphs: [
        'Short video products lose momentum when discovery is weak, uploads fail, or creators cannot measure what works.',
        'Operators need reliable media pipelines, moderation readiness, and a UX that supports both casual viewers and daily creators.',
      ],
      bullets: [
        'High-performance vertical feeds',
        'Creator editing and publish flows',
        'Reliable media delivery',
        'Insights for creator growth',
        'Moderation-ready operations',
      ],
    },
    solution: {
      title: 'A short video platform ready for creators and audiences',
      paragraphs: [
        'MyCloudPulse delivered a short-form video experience with discover feeds, editor tooling, publish workflows, and creator insights.',
        'The product can launch as a niche entertainment MVP or expand into broader social video communities with live and monetization options.',
      ],
      bullets: [
        'Vertical discovery feeds',
        'In-app video editing',
        'Publish and draft workflows',
        'Creator performance insights',
        'Admin content review',
        'Cross-platform delivery',
      ],
    },
    features: [
      { icon: 'play', title: 'Discover Feed', description: 'Vertical browsing designed for rapid discovery and continuous watching.' },
      { icon: 'content', title: 'Video Editor', description: 'Creator-friendly editing flows that make daily posting practical.' },
      { icon: 'mobile', title: 'Publish Flow', description: 'Draft, caption, and publish journeys that keep content moving.' },
      { icon: 'performance', title: 'Video Insights', description: 'Clear performance signals that help creators understand what resonates.' },
      { icon: 'engagement', title: 'Creator Dashboard', description: 'Web-side visibility for content review, publishing, and growth tracking.' },
      { icon: 'security', title: 'Content Review', description: 'Operational review patterns that support safer community growth.' },
    ],
    experience: {
      title: 'A short video journey from discovery to publish',
      subtitle: 'Discover → Watch → Create → Publish → Measure',
      paragraphs: [
        'Viewers can discover and watch quickly, while creators move from draft to publish without leaving the product.',
        'Insights and review tools keep growth and operations connected after launch.',
      ],
    },
    journey: [
      { title: 'Discover', description: 'Users browse vertical feeds tailored for short-form entertainment.' },
      { title: 'Watch', description: 'Fast playback keeps attention moving from one clip to the next.' },
      { title: 'Create', description: 'Creators edit clips with tools designed for quick production.' },
      { title: 'Publish', description: 'Drafts move into live content with captions and audience controls.' },
      { title: 'Measure', description: 'Insights and dashboards show what content is performing.' },
    ],
    technology: {
      intro: 'The short video platform uses a media-ready stack for apps, uploads, and realtime engagement.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React Native', 'Next.js', 'TypeScript'] },
        { title: 'Backend', icon: 'api', items: ['Node.js', 'REST APIs', 'Media services'] },
        { title: 'Data', icon: 'records', items: ['PostgreSQL', 'Redis', 'Object storage'] },
        { title: 'Delivery', icon: 'performance', items: ['CDN', 'Push notifications', 'Cloud encoding'] },
      ],
      closing: 'The architecture prioritizes feed performance, upload reliability, and creator-facing insights.',
    },
    process: [
      { title: 'Discovery', description: 'Mapped audience goals, creator needs, monetization options, and MVP scope.' },
      { title: 'Experience Design', description: 'Designed feed, editor, publish, and insights journeys for mobile-first usage.' },
      { title: 'Development', description: 'Built discovery, media workflows, creator tools, and operational review surfaces.' },
      { title: 'QA & Hardening', description: 'Validated playback, uploads, concurrency, and content review paths.' },
      { title: 'Launch', description: 'Prepared release, monitoring, and iteration for creator growth loops.' },
    ],
    results: {
      title: 'A short video product ready for engagement growth',
      paragraphs: [
        'The platform gives brands and startups a practical path to launch TikTok-style experiences for their niche.',
        'Connected creator and viewer journeys help convert attention into repeat usage.',
      ],
      bullets: [
        'Vertical feed and creator tooling',
        'Publish and insights workflows',
        'Admin-ready content review',
      ],
    },
    highlights: [
      { label: 'Project', value: 'Short Video Platform' },
      { label: 'Industry', value: 'Media / Social Entertainment' },
      { label: 'Product Type', value: 'Short Video App' },
      { label: 'Core Focus', value: 'Feeds, Creator Tools & Insights' },
    ],
    faqs: [
      { q: 'What does the short video platform include?', a: 'Vertical feeds, creator editing tools, publish flows, insights, and content review surfaces.' },
      { q: 'Can it launch like TikTok for a niche audience?', a: 'Yes. The foundation can be tailored to a specific community, brand, or entertainment niche.' },
      { q: 'Does it support creator insights?', a: 'Yes. Creators can review performance signals that inform what to publish next.' },
      { q: 'Is web support included?', a: 'Yes. Creator dashboards and content review experiences can run on web alongside mobile apps.' },
      { q: 'Can monetization be added later?', a: 'Yes. Ads, gifts, and creator programs can be layered onto the product architecture.' },
    ],
    finalCta: {
      title: 'Want to Develop a Short Video App?',
      description: 'Launch a creator-ready short video platform with feeds, editing tools, publish flows, and growth insights.',
      button: 'Start Your Short Video Project',
    },
    seo: {
      title: 'Short Video App Development | TikTok-Style Platform Case Study',
      description: 'Explore MyCloudPulse’s short video app development covering vertical feeds, creator tools, publish workflows, insights, and content review.',
    },
  },
  {
    ...base,
    slug: 'digital-marketing-services',
    route: '/digital-marketing-services',
    name: 'Digital Marketing',
    label: 'Growth · Digital Marketing Services',
    headline: 'Digital marketing programs built for traffic, leads, and measurable ROI',
    description:
      'A full-funnel digital marketing system covering SEO, paid campaigns, social growth, and reporting dashboards — designed to turn attention into qualified pipeline.',
    contribution:
      'MyCloudPulse shapes digital marketing delivery around strategy, channel execution, optimization loops, and transparent reporting so brands can grow with accountable spend.',
    theme: 'product',
    image: '/images/portfolio/digital-marketing-services/hero-section.webp',
    imageAlt: 'Digital marketing services dashboard and campaign experience',
    overview: {
      title: 'Marketing that connects channels to measurable outcomes',
      paragraphs: [
        'Digital growth works when SEO, paid media, social, and content operate from one plan. This engagement brings campaign oversight, SEO performance, and lead reporting into a clear operating rhythm.',
        'The focus stays on qualified demand, transparent reporting, and optimization based on real conversion signals.',
      ],
      facts: [
        { label: 'Industry', value: 'Marketing / Growth' },
        { label: 'Service Type', value: 'Digital Marketing Programs' },
        { label: 'Focus', value: 'SEO, PPC, Social & Lead Reporting' },
      ],
    },
    challenge: {
      title: 'Fragmented campaigns waste budget and obscure results',
      paragraphs: [
        'Brands lose momentum when SEO, ads, and social run as disconnected activities with unclear ownership of pipeline outcomes.',
        'Teams need shared KPIs, campaign visibility, and reporting that connects spend to leads and revenue — not vanity metrics.',
      ],
      bullets: [
        'Channel strategy aligned to KPIs',
        'SEO and paid campaign coordination',
        'Transparent performance reporting',
        'Lead quality visibility',
        'Continuous optimization loops',
      ],
    },
    solution: {
      title: 'A connected digital marketing operating system',
      paragraphs: [
        'MyCloudPulse delivers digital marketing programs that combine SEO, PPC, social, and content with clear reporting dashboards.',
        'The approach keeps strategy, execution, and optimization tied to measurable business goals.',
      ],
      bullets: [
        'SEO and content programs',
        'Paid search and campaign management',
        'Social growth execution',
        'Lead and conversion reporting',
        'Marketing dashboards for decision-making',
        'Ongoing optimization cycles',
      ],
    },
    features: [
      { icon: 'performance', title: 'Campaign Overview', description: 'Mobile-friendly visibility into active campaigns and growth priorities.' },
      { icon: 'records', title: 'SEO Performance', description: 'Track rankings, organic traction, and content opportunities with clarity.' },
      { icon: 'payments', title: 'Paid Campaigns', description: 'Manage paid media with conversion-minded creative and budget control.' },
      { icon: 'engagement', title: 'Lead Reporting', description: 'Connect campaign activity to lead quality and pipeline outcomes.' },
      { icon: 'platform', title: 'Marketing Dashboard', description: 'Web dashboards that keep teams aligned on what is working.' },
      { icon: 'scale', title: 'SEO Dashboard', description: 'Operational SEO views that support prioritization and iteration.' },
    ],
    experience: {
      title: 'A growth journey from plan to measurable pipeline',
      subtitle: 'Strategy → Launch → Optimize → Report → Scale',
      paragraphs: [
        'Teams can move from channel planning to live campaigns with reporting that stays easy to understand.',
        'Optimization cycles keep budget focused on the tactics that produce qualified demand.',
      ],
    },
    journey: [
      { title: 'Develop Strategy', description: 'Define goals, audiences, and channel priorities with clear KPIs.' },
      { title: 'Custom Plan', description: 'Build a campaign plan matched to budget, offer, and timeline.' },
      { title: 'Execution', description: 'Launch SEO, ads, social, and content with disciplined delivery.' },
      { title: 'Optimization', description: 'Iterate creatives, bids, and pages based on performance signals.' },
      { title: 'Reporting', description: 'Share transparent results and next actions every reporting cycle.' },
    ],
    technology: {
      intro: 'Digital marketing delivery uses analytics-friendly tooling for campaigns, SEO, and reporting.',
      groups: [
        { title: 'Acquisition', icon: 'engagement', items: ['SEO', 'PPC', 'Social media'] },
        { title: 'Content', icon: 'content', items: ['Content marketing', 'Landing pages', 'Creative testing'] },
        { title: 'Analytics', icon: 'records', items: ['GA4', 'Search Console', 'CRM reporting'] },
        { title: 'Optimization', icon: 'performance', items: ['CRO', 'A/B testing', 'Attribution views'] },
      ],
      closing: 'The stack prioritizes accountable spend, clear reporting, and continuous improvement.',
    },
    process: [
      { title: 'Develop Strategy', description: 'Align goals, audiences, offers, and channel priorities to pipeline KPIs.' },
      { title: 'Custom Plan', description: 'Translate strategy into a campaign plan matched to budget and timeline.' },
      { title: 'Execution', description: 'Launch SEO, ads, social, and content with clear ownership.' },
      { title: 'Optimization', description: 'Improve creatives, bids, and pages from conversion data.' },
      { title: 'Reporting', description: 'Deliver transparent results and prioritized next actions.' },
    ],
    results: {
      title: 'Growth programs that stay accountable to ROI',
      paragraphs: [
        'The digital marketing system gives brands a practical path to connect channel activity with lead and revenue outcomes.',
        'Shared dashboards and optimization loops reduce wasted spend and improve decision speed.',
      ],
      bullets: [
        'SEO and paid campaign coordination',
        'Lead-focused reporting',
        'Transparent marketing dashboards',
      ],
    },
    highlights: [
      { label: 'Project', value: 'Digital Marketing' },
      { label: 'Industry', value: 'Marketing / Growth' },
      { label: 'Service Type', value: 'Full-Funnel Programs' },
      { label: 'Core Focus', value: 'SEO, PPC, Social & Reporting' },
    ],
    faqs: [
      { q: 'What digital marketing services are included?', a: 'SEO, PPC, social media, content marketing, lead reporting, and optimization programs.' },
      { q: 'How do you measure success?', a: 'Success is tied to KPIs such as qualified traffic, leads, conversions, and ROI — not vanity metrics alone.' },
      { q: 'Do you provide reporting dashboards?', a: 'Yes. Campaign, SEO, and lead reporting views help teams see what is working.' },
      { q: 'Can programs be tailored to my industry?', a: 'Yes. Strategy and channel mix are shaped around your market, offer, and growth stage.' },
      { q: 'Is optimization ongoing?', a: 'Yes. Creatives, bids, pages, and channel mix are iterated from performance signals.' },
    ],
    finalCta: {
      title: 'Ready to Grow with Digital Marketing?',
      description: 'Partner with MyCloudPulse for SEO, PPC, social, and content programs built for measurable ROI.',
      button: 'Start Your Growth Plan',
    },
    seo: {
      title: 'Digital Marketing Services | SEO, PPC & Growth Case Study',
      description: 'Explore MyCloudPulse digital marketing services covering SEO, paid campaigns, social growth, lead reporting, and performance dashboards.',
    },
  },
  {
    ...base,
    slug: 'vartiq',
    route: '/vartiq',
    name: 'Vartiq',
    label: 'Customer Support · Omnichannel SaaS',
    headline: 'A Unified Omnichannel Customer Support Platform for Seamless Communication',
    description:
      'Vartiq brings customer conversations from WhatsApp, Instagram, Facebook Messenger, Email, and Website Live Chat into one centralized platform, so businesses can manage support through a unified inbox.',
    contribution:
      'MyCloudPulse built Vartiq as a web-based omnichannel support workspace with real-time messaging, automated conversation routing, contact management, and organized agent workflows.',
    theme: 'product',
    image: '/images/portfolio/vartiq/hero-section.webp',
    imageAlt: 'Vartiq omnichannel customer support platform unified inbox',
    overview: {
      title: 'One workspace for every customer conversation',
      paragraphs: [
        'Vartiq is a web-based omnichannel customer support platform that helps businesses manage communication across multiple channels from one centralized workspace.',
        'Conversations from WhatsApp, Instagram, Facebook Messenger, Email, and Website Live Chat land in a unified inbox, with real-time messaging, automated routing, customer contact management, and organized support workflows.',
        'The product is built for teams that want simpler support operations, better coordination, and consistent human-assisted experiences without switching between separate communication tools.',
      ],
      facts: [
        { label: 'Industry', value: 'Customer Support / SaaS' },
        { label: 'Product Type', value: 'Omnichannel Customer Support Platform' },
        { label: 'Focus', value: 'Unified Inbox & Human-Assisted Support' },
      ],
    },
    challenge: {
      title: 'Scattered channels slow replies and hide customer context',
      paragraphs: [
        'Customer communication across multiple platforms creates fragmented workflows, delayed responses, and limited visibility into interactions.',
        'Businesses need a centralized support environment that simplifies conversation management while helping teams respond efficiently and keep the customer experience consistent.',
      ],
      bullets: [
        'Manage messages from multiple communication channels',
        'Reduce manual conversation assignment',
        'Maintain organized customer support queues',
        'Access customer details and interaction history centrally',
        'Minimize repetitive manual responses',
        'Improve visibility into team activity and performance',
        'Balance automated workflows with human-assisted support',
      ],
    },
    solution: {
      title: 'A customized inbox that coordinates every support channel',
      paragraphs: [
        'MyCloudPulse developed Vartiq as a customized omnichannel customer support platform that brings conversations from multiple channels into one centralized workspace.',
        'Real-time messaging, automated conversation routing, customer contact management, quick replies, live chat widgets, and team analytics work together to simplify support operations.',
        'Instead of managing conversations across separate applications, teams coordinate customer interactions through one unified platform.',
      ],
      bullets: [
        'Unified omnichannel inbox',
        'Automated conversation routing',
        'Real-time messaging',
        'Customer contact management and tagging',
        'Quick replies and help center',
        'WhatsApp and Email campaigns',
        'Team management and performance analytics',
        'Customizable dashboard themes and live chat widgets',
      ],
    },
    features: [
      { icon: 'platform', title: 'Unified Omnichannel Inbox', description: 'Messages from WhatsApp, Instagram, Facebook Messenger, Email, and Website Live Chat come together in one workspace.' },
      { icon: 'navigation', title: 'Automatic Conversation Routing', description: 'Configured routing rules assign incoming conversations to the right agents or teams and keep queues organized.' },
      { icon: 'engagement', title: 'Real-Time Messaging', description: 'Socket.IO-powered communication lets agents manage conversations and receive messages as they arrive.' },
      { icon: 'records', title: 'Customer Contact Management', description: 'Centralized profiles and tagging give agents contact details and a way to organize conversations.' },
      { icon: 'content', title: 'Quick Replies & Help Center', description: 'Predefined responses and help center content help teams handle common queries more efficiently.' },
      { icon: 'roles', title: 'Team Management & Analytics', description: 'Administrative tools support role-based team management, agent activity monitoring, and performance reporting.' },
    ],
    experience: {
      title: 'A connected customer communication experience',
      subtitle: 'Connect → Receive → Route → Review context → Respond → Improve',
      paragraphs: [
        'Customers can reach a business through WhatsApp, Instagram, Facebook Messenger, Email, or Website Live Chat. Vartiq brings those interactions into a unified inbox so agents can manage them from one place.',
        'Automated routing, customer profiles, quick replies, and real-time messaging keep support workflows organized. Customers receive human-assisted support, and businesses gain clearer visibility over communication activity.',
      ],
    },
    journey: [
      { title: 'Connect Through a Channel', description: 'The customer contacts the business through any of Vartiq’s five integrated communication channels.' },
      { title: 'Receive the Conversation', description: 'The incoming message appears in the centralized inbox and enters one workspace.' },
      { title: 'Route to the Right Team', description: 'Configured routing rules assign the conversation to the appropriate agent or team.' },
      { title: 'Understand Customer Context', description: 'Agents open customer profiles, contact details, tags, and available interaction history.' },
      { title: 'Respond and Resolve', description: 'Agents use real-time messaging, quick replies, and help center resources to address the query.' },
      { title: 'Monitor & Improve', description: 'Administrators review team activity and performance analytics to improve support operations.' },
    ],
    technology: {
      intro: 'Vartiq uses a modern web stack for omnichannel communication, real-time messaging, customer management, and support workflows.',
      groups: [
        { title: 'Frontend', icon: 'responsive', items: ['React.js', 'HTML5', 'CSS3'] },
        { title: 'Backend', icon: 'api', items: ['Node.js', 'Express.js'] },
        { title: 'Data & Realtime', icon: 'records', items: ['MongoDB', 'Socket.IO'] },
        { title: 'Integrations & Access', icon: 'shield', items: ['WhatsApp Business API', 'Meta Graph API', 'SMTP/IMAP', 'Role-based access control'] },
      ],
      closing: 'The approach brings multiple communication channels into one platform for seamless customer support and efficient conversation management.',
    },
    process: [
      { title: 'Discovery & Requirements', description: 'Requirements covered omnichannel messaging, unified inbox management, automated routing, customer profiles, team workflows, and administrative controls.' },
      { title: 'Strategy & Planning', description: 'Architecture was planned around centralized conversations, real-time communication, Socket.IO event handling, webhook integrations, and role-based access control.' },
      { title: 'UI/UX Design', description: 'The interface was designed around an organized inbox, with conversation lists, chat windows, customer profiles, and customizable dashboard themes.' },
      { title: 'Development', description: 'Development covered the unified inbox, channel integrations, real-time messaging, automated routing, contact management, quick replies, campaigns, and the help center.' },
      { title: 'Testing & Quality Assurance', description: 'Testing focused on channel connectivity, real-time message delivery, conversation routing, user permissions, quick replies, and platform usability.' },
      { title: 'Deployment & Launch', description: 'The platform was prepared with cloud infrastructure, webhook configurations, database optimization, and monitoring for reliable communication workflows.' },
      { title: 'Support & Optimization', description: 'The foundation supports ongoing improvements to messaging performance, routing workflows, campaign functionality, analytics, and dashboard customization.' },
    ],
    results: {
      title: 'Support teams working from one conversation workspace',
      paragraphs: [
        'Vartiq gives businesses a centralized way to manage customer conversations, coordinate support teams, and deliver consistent assistance across multiple communication channels.',
        'Automated routing and real-time messaging keep human-assisted support organized without forcing agents to jump between separate tools.',
      ],
      bullets: [
        'A unified omnichannel inbox',
        'Real-time customer communication',
        'Automated conversation routing',
        'Centralized customer contact management',
        'Quick replies and a help center',
        'WhatsApp and Email campaigns',
        'Team management and performance analytics',
        'A scalable customer support environment',
      ],
    },
    highlights: [
      { label: 'Project', value: 'Vartiq' },
      { label: 'Industry', value: 'Customer Support / SaaS' },
      { label: 'Product Type', value: 'Omnichannel Support Platform' },
      { label: 'Core Focus', value: 'Unified Inbox & Human-Assisted Support' },
      { label: 'Users', value: 'Agents, Team Leads, Marketing & Admins' },
    ],
    faqs: [
      { q: 'What is Vartiq?', a: 'Vartiq is a web-based omnichannel customer support platform that brings WhatsApp, Instagram, Facebook Messenger, Email, and Website Live Chat conversations into one centralized dashboard.' },
      { q: 'What type of platform is Vartiq?', a: 'Vartiq is a human-assisted customer support and communication platform designed to simplify multi-channel conversation management.' },
      { q: 'What are the main features of Vartiq?', a: 'Its main features include a unified inbox, automated conversation routing, real-time messaging, customer contact management, quick replies, a help center, campaigns, team management, and analytics.' },
      { q: 'Which communication channels does Vartiq support?', a: 'Vartiq supports WhatsApp, Instagram, Facebook Messenger, Email, and Website Live Chat.' },
      { q: 'How does Vartiq manage customer conversations?', a: 'Incoming messages appear in a centralized inbox, where configured routing rules help assign conversations to the appropriate agents or teams.' },
      { q: 'Does Vartiq support real-time messaging?', a: 'Yes. Vartiq uses Socket.IO to support real-time communication between customers and support agents.' },
      { q: 'Can businesses monitor team performance through Vartiq?', a: 'Yes. Administrators can monitor agent activity, review performance analytics, manage team roles, and oversee support operations.' },
      { q: 'Does Vartiq support customer engagement campaigns?', a: 'Yes. Vartiq includes WhatsApp and Email campaign functionality so businesses can communicate with their customers.' },
    ],
    finalCta: {
      title: 'Have an Omnichannel Customer Support Platform in Mind?',
      description: 'Build a unified communication platform that brings customer conversations, support teams, and real-time interactions together across multiple channels.',
      button: 'Start Your Support Platform',
    },
    seo: {
      title: 'Vartiq Case Study — Omnichannel Customer Support Platform',
      description: 'See how MyCloudPulse built Vartiq, a unified omnichannel customer support platform for WhatsApp, Instagram, Messenger, Email, and live chat.',
    },
  },
];
