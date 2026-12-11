export type ServicePageContent = {
  slug: string;
  navLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  hero: string;
  lead: string;
  highlights: { value: string; label: string }[];
  benefits: { title: string; text: string }[];
  offerings: { title: string; text: string }[];
  process: { num: string; title: string; text: string }[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  image: string;
};

const SHARED_HIGHLIGHTS = [
  { value: '18+', label: 'Years Experience' },
  { value: '250+', label: 'Happy Customers' },
  { value: '300+', label: 'Projects Delivered' },
  { value: '27+', label: 'Countries Served' },
];

export const servicePages: ServicePageContent[] = [
  {
    slug: 'hire-dedicated-developers',
    navLabel: 'Hire Dedicated Developers',
    title: 'Hire Dedicated Developers',
    seoTitle: 'Hire Top IT Developers from MyCloudPulse Technology Pvt. Ltd.',
    seoDescription:
      'Expand your team with skilled developers from MyCloudPulse. Hire dedicated experts for your next project.',
    hero: 'Hire dedicated developers who scale with your roadmap',
    lead: 'Access vetted full-stack, mobile, AI, and cloud engineers who plug into your squad, follow your process, and deliver production-ready code under NDA.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Flexible team scaling',
        text: 'Add or release engineers as sprint demand changes—without long-term payroll overhead or recruitment delays.',
      },
      {
        title: 'NDA-first collaboration',
        text: 'Every engagement starts with confidentiality so your product ideas, IP, and customer data stay protected.',
      },
      {
        title: 'Senior, production-ready talent',
        text: 'Work with developers experienced in AI, ML, full-stack delivery, and modern cloud stacks—not junior filler.',
      },
      {
        title: 'Aligned to your workflows',
        text: 'Our engineers adapt to your tools, standups, and definition of done so handoffs feel like an in-house team.',
      },
      {
        title: 'Sustainable code quality',
        text: 'We treat craftsmanship seriously—reviews, tests, and maintainable architecture that lasts beyond the first release.',
      },
      {
        title: 'Global delivery experience',
        text: 'Trusted by international clients who need clear communication, timezone overlap, and market-aware engineering.',
      },
    ],
    offerings: [
      {
        title: 'Full-stack developers',
        text: 'React, Node, TypeScript, and API specialists who own features from UI through database and deployment.',
      },
      {
        title: 'Mobile specialists',
        text: 'Flutter, React Native, Kotlin, and Swift engineers for consumer and enterprise mobile products.',
      },
      {
        title: 'AI & data engineers',
        text: 'Builders who ship copilots, automation, and ML features with practical guardrails—not demos that stall.',
      },
      {
        title: 'Cloud & DevOps talent',
        text: 'AWS-focused engineers for CI/CD, infrastructure as code, observability, and cost-aware operations.',
      },
      {
        title: 'Dedicated squads',
        text: 'Cross-functional pods with lead, developers, and QA who own an entire product stream end to end.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Share requirements',
        text: 'Tell us skills, seniority, timezone, and engagement length so we shortlist the right profiles quickly.',
      },
      {
        num: '02',
        title: 'Interview & select',
        text: 'Meet candidates, review portfolios, and validate technical fit before anyone joins your backlog.',
      },
      {
        num: '03',
        title: 'Onboard securely',
        text: 'We complete NDA, access setup, and a structured ramp so engineers contribute in the first sprint.',
      },
      {
        num: '04',
        title: 'Deliver & iterate',
        text: 'Ongoing delivery with transparent reporting, performance check-ins, and easy scaling as priorities shift.',
      },
    ],
    faqs: [
      {
        q: 'How quickly can dedicated developers start?',
        a: 'Most roles begin within one to two weeks after interviews, depending on skill rarity and your onboarding checklist.',
      },
      {
        q: 'Do developers work in our tools and timezone?',
        a: 'Yes. We align to your stack, repositories, and preferred overlap hours so collaboration stays seamless.',
      },
      {
        q: 'Can we scale the team mid-project?',
        a: 'Absolutely. You can add specialists or reduce capacity as roadmap and budget evolve.',
      },
    ],
    ctaTitle: 'Ready to strengthen your engineering bench?',
    ctaText: 'Tell us the roles you need and we will match dedicated developers who fit your product and culture.',
    image: '/images/team-engineering.webp',
  },
  {
    slug: 'hire-flutter-app-developers',
    navLabel: 'Hire Flutter Developers',
    title: 'Hire Flutter App Developers',
    seoTitle: 'Hire Expert Flutter Developers & Flutter Programmers | MyCloudPulse',
    seoDescription:
      'Build high-performance, cross-platform apps with top Flutter developers from MyCloudPulse. Fast onboarding, flexible hiring, and scalable solutions tailored to your needs.',
    hero: 'Hire Flutter developers for apps that shine across devices',
    lead: 'Partner with Dart experts who craft pixel-perfect UIs, smooth performance, and a single codebase for Android, iOS, web, and desktop.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'One codebase, many platforms',
        text: 'Ship Android, iOS, and beyond from a shared Flutter foundation without sacrificing interaction quality.',
      },
      {
        title: 'Faster time-to-market',
        text: 'Hot reload, reusable widgets, and seasoned Flutter talent compress the path from prototype to store release.',
      },
      {
        title: 'Pixel-perfect, adaptive UI',
        text: 'Our developers design interfaces that feel native on every screen size while staying true to your brand.',
      },
      {
        title: 'Backend-ready integrations',
        text: 'Secure APIs, auth, payments, and realtime features wired cleanly into Flutter apps that scale.',
      },
      {
        title: 'Flexible hiring models',
        text: 'Engage individual Flutter specialists or a full squad—hourly, monthly, or project-based.',
      },
    ],
    offerings: [
      {
        title: 'Custom Flutter app development',
        text: 'End-to-end product builds from UX and architecture through store submission and post-launch support.',
      },
      {
        title: 'Dedicated Flutter developers',
        text: 'Embed senior Flutter programmers into your team to accelerate features and harden quality.',
      },
      {
        title: 'UI modernization',
        text: 'Rebuild legacy mobile experiences with Material/Cupertino-aware Flutter interfaces and smoother navigation.',
      },
      {
        title: 'MVP to scale',
        text: 'Validate ideas quickly, then strengthen architecture, testing, and performance as user load grows.',
      },
      {
        title: 'Maintenance & upgrades',
        text: 'Version upgrades, dependency hygiene, crash fixing, and continuous feature delivery for live apps.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Discover & scope',
        text: 'We clarify platforms, UX goals, integrations, and success metrics for your Flutter product.',
      },
      {
        num: '02',
        title: 'Match Flutter talent',
        text: 'You interview curated Flutter developers with relevant domain and stack experience.',
      },
      {
        num: '03',
        title: 'Build & review',
        text: 'Iterative sprints with demos, code reviews, and device testing across target form factors.',
      },
      {
        num: '04',
        title: 'Launch & support',
        text: 'Store readiness, release pipelines, and optional ongoing enhancement retainers.',
      },
    ],
    faqs: [
      {
        q: 'Is Flutter right for my product?',
        a: 'Flutter is ideal when you need polished cross-platform UX with shared logic. We advise native when platform-specific depth is critical.',
      },
      {
        q: 'Can Flutter developers join mid-project?',
        a: 'Yes. We review your codebase, establish conventions, and ramp into active tickets with minimal disruption.',
      },
      {
        q: 'Do you handle App Store and Play Store releases?',
        a: 'We prepare builds, listings, certificates, and review guidelines so releases stay predictable.',
      },
    ],
    ctaTitle: 'Ready to bring your Flutter idea to life?',
    ctaText: 'Hire dedicated Flutter developers from MyCloudPulse and turn your vision into a fast, beautiful, scalable app.',
    image: '/images/hero-office.webp',
  },
  {
    slug: 'hire-android-app-developers',
    navLabel: 'Hire Android App Developers',
    title: 'Hire Android App Developers',
    seoTitle: 'Custom Android App Development Services | MyCloudPulse',
    seoDescription:
      'Build powerful, user-friendly Android apps tailored to your business needs. MyCloudPulse offers scalable Android app development solutions with robust UI/UX and seamless performance. Get a free consultation today!',
    hero: 'Hire Android developers for scalable, secure mobile products',
    lead: 'Work with Kotlin and Java specialists who ship Play Store–ready apps for phones, tablets, and wearables—with performance and security built in.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Native Android excellence',
        text: 'Deep Kotlin, Jetpack, and Material expertise for apps that feel at home on every Android device.',
      },
      {
        title: 'Performance under real load',
        text: 'We optimize startup, memory, and battery so your product stays snappy as features and users grow.',
      },
      {
        title: 'Security-minded engineering',
        text: 'Secure storage, auth flows, and API practices aligned with Google guidance and enterprise expectations.',
      },
      {
        title: 'Cross-device reach',
        text: 'From phones to tablets and wearables, we design experiences that adapt without awkward layouts.',
      },
      {
        title: 'Team extension or full build',
        text: 'Augment your in-house Android squad or let us own the product from discovery through launch.',
      },
      {
        title: 'Modern tech stack',
        text: 'Kotlin, Jetpack Compose, Firebase, and Flutter options chosen for longevity—not fashion.',
      },
    ],
    offerings: [
      {
        title: 'Custom Android app development',
        text: 'Bespoke consumer and enterprise apps engineered for reliability, UX polish, and store success.',
      },
      {
        title: 'Native & cross-platform options',
        text: 'Pure Android when you need depth, or Flutter/React Native when shared delivery speed matters.',
      },
      {
        title: 'Android UI/UX engineering',
        text: 'Material-aligned interfaces with accessibility, dark mode, and responsive layouts done right.',
      },
      {
        title: 'Backend & API integration',
        text: 'Realtime sync, payments, push, analytics, and third-party services wired for production.',
      },
      {
        title: 'App modernization',
        text: 'Migrate aging Java codebases to Kotlin, Compose, and maintainable architecture patterns.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Product discovery',
        text: 'Map personas, device targets, compliance needs, and the MVP that proves value fastest.',
      },
      {
        num: '02',
        title: 'Architecture & design',
        text: 'Define module boundaries, UX flows, and a stack that supports Play Store quality bars.',
      },
      {
        num: '03',
        title: 'Agile development',
        text: 'Sprint delivery with device labs testing, CI builds, and transparent progress demos.',
      },
      {
        num: '04',
        title: 'Release & grow',
        text: 'Play Console setup, staged rollouts, crash monitoring, and iterative feature releases.',
      },
    ],
    faqs: [
      {
        q: 'Should we build native Android or cross-platform?',
        a: 'Choose native for deep platform features and maximum control. Choose Flutter or React Native when shared iOS delivery and speed matter more.',
      },
      {
        q: 'Can you work with our existing Android codebase?',
        a: 'Yes. We audit technical debt, stabilize critical paths, and improve incrementally without freezing product delivery.',
      },
      {
        q: 'Do you support wearables and tablets?',
        a: 'We design and test for phones, tablets, and wearable form factors when those channels are part of your roadmap.',
      },
    ],
    ctaTitle: 'Build an Android product that stands out on Play Store',
    ctaText: 'Hire dedicated Android developers who combine robust engineering with user-first design.',
    image: '/images/solutions/ai-bg.webp',
  },
  {
    slug: 'it-staff-augmentation',
    navLabel: 'IT Staff Augmentation',
    title: 'IT Staff Augmentation',
    seoTitle: 'Boost Your IT Team with MyCloudPulse Technology Pvt. Ltd.',
    seoDescription:
      'Strengthen your IT capabilities with MyCloudPulse Technology Pvt. Ltd. staff augmentation services. Access top talent on demand.',
    hero: 'IT staff augmentation that fills skill gaps without slowing delivery',
    lead: 'Extend your engineering, QA, DevOps, and product capacity with professionals who integrate into your culture and ship from week one.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'On-demand specialized talent',
        text: 'Source scarce skills—cloud, mobile, AI, QA—exactly when projects demand them.',
      },
      {
        title: 'Lower hiring risk',
        text: 'Skip long recruit cycles; we pre-vet candidates so you interview only high-fit profiles.',
      },
      {
        title: 'Cost-efficient scaling',
        text: 'Pay for capacity when you need it, instead of carrying idle headcount between initiatives.',
      },
      {
        title: 'Knowledge continuity',
        text: 'Documented handovers and overlapping transitions keep institutional knowledge inside your team.',
      },
      {
        title: 'Process compatibility',
        text: 'Augmentees follow your ceremonies, SLAs, and security policies as if they were employees.',
      },
    ],
    offerings: [
      {
        title: 'Engineering augmentation',
        text: 'Frontend, backend, mobile, and full-stack developers matched to your stack and seniority bar.',
      },
      {
        title: 'QA & automation',
        text: 'Manual and automated testers who protect release quality without becoming a bottleneck.',
      },
      {
        title: 'DevOps & SRE support',
        text: 'Pipeline, infra, and reliability specialists who stabilize delivery under growth pressure.',
      },
      {
        title: 'Product & design support',
        text: 'UX, product analysts, and technical PMs who keep roadmap and engineering aligned.',
      },
      {
        title: 'Short and long engagements',
        text: 'Cover a release crunch or staff a multi-year product stream with the same quality bar.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Capability briefing',
        text: 'We capture role profiles, must-have skills, soft-skill fit, and engagement constraints.',
      },
      {
        num: '02',
        title: 'Curated shortlist',
        text: 'Receive screened candidates with summaries so interviews stay focused and decisive.',
      },
      {
        num: '03',
        title: 'Seamless onboarding',
        text: 'Access, tooling, and buddy pairing so new teammates contribute inside the first sprint.',
      },
      {
        num: '04',
        title: 'Performance partnership',
        text: 'Regular feedback loops let us replace or expand talent quickly if needs change.',
      },
    ],
    faqs: [
      {
        q: 'How is staff augmentation different from outsourcing a project?',
        a: 'Augmentation puts talent under your management and backlog. Outsourcing transfers delivery ownership to us for a scoped outcome.',
      },
      {
        q: 'What if a resource is not a cultural fit?',
        a: 'We act fast on feedback and provide a replacement so your roadmap does not stall.',
      },
      {
        q: 'Can we convert an augmented engineer to full-time later?',
        a: 'Many clients do. Talk with us about conversion terms if that path becomes important.',
      },
    ],
    ctaTitle: 'Need capacity for the next release?',
    ctaText: 'Strengthen your IT team with MyCloudPulse staff augmentation and keep delivery velocity intact.',
    image: '/images/portfolio-list/davypay.webp',
  },
  {
    slug: 'managed-it-services',
    navLabel: 'Managed IT Services',
    title: 'Managed IT Services',
    seoTitle: 'Managed IT Services - MyCloudPulse: Your Trusted IT Partner',
    seoDescription:
      'Outsource your IT management to MyCloudPulse Technology Pvt. Ltd.. Enjoy seamless operations and focus on your core business.',
    hero: 'Managed IT services that keep operations calm and available',
    lead: 'Outsource infrastructure, support, and cloud operations to a partner who monitors, patches, and improves—so your team can focus on customers.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Always-on reliability',
        text: 'Proactive monitoring and incident response reduce downtime before users feel it.',
      },
      {
        title: 'Predictable operating cost',
        text: 'Clear service packages replace surprise break-fix bills and emergency contractor rates.',
      },
      {
        title: 'Security & compliance hygiene',
        text: 'Patching, access reviews, and baseline hardening become routine—not afterthoughts.',
      },
      {
        title: 'Focus on core business',
        text: 'Your product and revenue teams stop fighting infrastructure fires every week.',
      },
      {
        title: 'Cloud-ready operations',
        text: 'AWS-centric practices for cost control, backups, and scalable architecture as you grow.',
      },
      {
        title: 'Transparent reporting',
        text: 'Tickets, SLAs, and health metrics stay visible so leadership always knows the status.',
      },
    ],
    offerings: [
      {
        title: 'Infrastructure management',
        text: 'Servers, networks, and cloud resources maintained with documented runbooks and change control.',
      },
      {
        title: 'Helpdesk & user support',
        text: 'Tiered support that resolves day-to-day issues quickly and escalates the right problems.',
      },
      {
        title: 'Cloud operations',
        text: 'Monitoring, cost optimization, backups, and resilience for production workloads on AWS.',
      },
      {
        title: 'Security operations basics',
        text: 'Endpoint posture, identity hygiene, and vulnerability remediation as part of the managed plan.',
      },
      {
        title: 'Continuity & DR planning',
        text: 'Backup verification and recovery drills so incidents do not become existential events.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Environment assessment',
        text: 'We inventory systems, risks, and SLAs to design a managed plan that fits your reality.',
      },
      {
        num: '02',
        title: 'Transition & tooling',
        text: 'Monitoring, ticketing, and access are set up without interrupting live operations.',
      },
      {
        num: '03',
        title: 'Steady-state operations',
        text: 'Day-to-day management, patching, and support run against agreed response targets.',
      },
      {
        num: '04',
        title: 'Continuous improvement',
        text: 'Monthly reviews drive cost savings, reliability upgrades, and roadmap recommendations.',
      },
    ],
    faqs: [
      {
        q: 'Can managed IT coexist with our internal IT team?',
        a: 'Yes. Many clients keep strategic ownership in-house while we run monitoring, support, and cloud operations.',
      },
      {
        q: 'Which environments do you support?',
        a: 'We primarily support cloud and hybrid environments, with strong AWS coverage for production systems.',
      },
      {
        q: 'How are emergencies handled?',
        a: 'Critical incidents follow defined escalation paths with clear ownership and communication until resolution.',
      },
    ],
    ctaTitle: 'Make MyCloudPulse your trusted IT partner',
    ctaText: 'Outsource IT management, reclaim focus for growth, and keep systems ready for what comes next.',
    image: '/images/case-fintech.webp',
  },
  {
    slug: 'on-demand-solutions',
    navLabel: 'On Demand Solutions',
    title: 'On-Demand Solutions',
    seoTitle: 'MyCloudPulse: On-Demand IT Solutions for Your Business',
    seoDescription:
      'Access flexible IT solutions from MyCloudPulse Technology Pvt. Ltd. Scale your operations effortlessly.',
    hero: 'On-demand IT solutions that flex with market demand',
    lead: 'Launch marketplace, delivery, booking, and service platforms that match users with providers in real time—and scale when demand spikes.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Speed from idea to MVP',
        text: 'Proven patterns for matching, dispatch, and payments compress the path to a live marketplace.',
      },
      {
        title: 'Elastic capacity',
        text: 'Architectures that absorb peak hours without collapsing UX or backend performance.',
      },
      {
        title: 'Multi-sided product thinking',
        text: 'We design for consumers, providers, and ops admins—not just a single happy path.',
      },
      {
        title: 'Monetization readiness',
        text: 'Commissions, subscriptions, surge pricing, and payouts modeled into the product early.',
      },
      {
        title: 'Mobile-first experiences',
        text: 'Native-quality apps and responsive web for users who live on phones while on the move.',
      },
    ],
    offerings: [
      {
        title: 'On-demand marketplace apps',
        text: 'Custom platforms for services, logistics, grocery, and home services with realtime matching.',
      },
      {
        title: 'Provider & admin consoles',
        text: 'Tools for availability, earnings, disputes, and operational control at scale.',
      },
      {
        title: 'Payments & payouts',
        text: 'Secure checkout, wallets, escrow patterns, and provider settlement flows.',
      },
      {
        title: 'Realtime tracking & chat',
        text: 'Maps, status updates, and in-app messaging that keep both sides informed.',
      },
      {
        title: 'Growth integrations',
        text: 'Notifications, referrals, promo engines, and analytics wired into the core product.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Market & workflow mapping',
        text: 'Clarify supply/demand sides, SLAs, geographies, and the MVP that proves unit economics.',
      },
      {
        num: '02',
        title: 'Experience & architecture',
        text: 'Design flows, data models, and cloud topology built for concurrent bookings.',
      },
      {
        num: '03',
        title: 'Build & pilot',
        text: 'Ship a controlled launch city or segment, then harden based on real usage.',
      },
      {
        num: '04',
        title: 'Scale operations',
        text: 'Expand markets, automate ops, and optimize conversion with continuous releases.',
      },
    ],
    faqs: [
      {
        q: 'Can you clone an existing on-demand model?',
        a: 'We can accelerate with proven patterns, but we tailor workflows, branding, and compliance to your market.',
      },
      {
        q: 'Do you support multi-city rollouts?',
        a: 'Yes. We design for geo partitioning, local pricing, and operational controls from day one.',
      },
      {
        q: 'What stacks do you typically use?',
        a: 'Flutter/React Native for apps, Node or similar for APIs, and AWS for scalable realtime infrastructure.',
      },
    ],
    ctaTitle: 'Scale operations with on-demand technology',
    ctaText: 'Partner with MyCloudPulse to launch flexible IT solutions that grow as customer demand grows.',
    image: '/images/ai-lab-compressed.webp',
  },
  {
    slug: 'ewallet-app-development',
    navLabel: 'E-Wallet App Development',
    title: 'eWallet App Development',
    seoTitle: 'eWallet App Development Company | Digital Wallet App Development',
    seoDescription:
      'MyCloudPulse Technology Pvt. Ltd. is the leading eWallet app development company offering secured and feature-rich digital wallet app development services.',
    hero: 'Secure digital wallet apps built for trust and everyday payments',
    lead: 'Design and ship feature-rich eWallet products with KYC, P2P transfers, bill pay, cards, and fraud controls that users—and regulators—can trust.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Security as a product feature',
        text: 'Encryption, tokenization, device binding, and audit trails engineered into every money movement.',
      },
      {
        title: 'Regulatory-aware delivery',
        text: 'Flows designed with KYC/AML, consent, and reporting needs typical of fintech launches.',
      },
      {
        title: 'High-trust UX',
        text: 'Clear balances, confirmations, and recovery paths that reduce support tickets and chargebacks.',
      },
      {
        title: 'Scalable transaction architecture',
        text: 'Ledgers and APIs built for concurrency, reconciliation, and future product lines.',
      },
      {
        title: 'Omnichannel reach',
        text: 'iOS, Android, and web experiences that keep wallets consistent across devices.',
      },
      {
        title: 'Partner ecosystem ready',
        text: 'Banks, payment gateways, and merchant APIs integrated without brittle one-offs.',
      },
    ],
    offerings: [
      {
        title: 'Custom eWallet apps',
        text: 'Consumer and business wallets with send/receive, QR, bills, and loyalty in one product.',
      },
      {
        title: 'KYC & onboarding',
        text: 'Identity verification journeys that convert users while meeting compliance expectations.',
      },
      {
        title: 'Cards & merchant payments',
        text: 'Virtual/physical card hooks, POS/QR acceptance, and settlement-friendly designs.',
      },
      {
        title: 'Fraud & risk tooling',
        text: 'Rules, scoring hooks, and admin consoles that help ops stop abuse early.',
      },
      {
        title: 'Admin & finance dashboards',
        text: 'Reconciliation, dispute handling, and operational reporting for finance teams.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Compliance & product discovery',
        text: 'Define markets, license constraints, user journeys, and the MVP payment set.',
      },
      {
        num: '02',
        title: 'Secure architecture',
        text: 'Ledger design, threat modeling, and integration plans with banks or gateways.',
      },
      {
        num: '03',
        title: 'Build & certify',
        text: 'Agile delivery with security reviews, pen-test readiness, and partner certifications.',
      },
      {
        num: '04',
        title: 'Launch & monitor',
        text: 'Controlled rollout, fraud monitoring, and iterative feature expansion.',
      },
    ],
    faqs: [
      {
        q: 'Can you integrate with our existing payment partners?',
        a: 'Yes. We routinely connect banks, gateways, card processors, and KYC providers already in your stack.',
      },
      {
        q: 'Do you build for businesses as well as consumers?',
        a: 'We deliver consumer wallets, merchant wallets, and multi-role platforms with role-based controls.',
      },
      {
        q: 'How do you approach security?',
        a: 'Least-privilege access, encrypted transit and storage, secure SDLC practices, and readiness for third-party audits.',
      },
    ],
    ctaTitle: 'Build a digital wallet users trust',
    ctaText: 'Talk to MyCloudPulse about secured, feature-rich eWallet app development for your market.',
    image: '/images/case-media.webp',
  },
  {
    slug: 'short-video-app-development',
    navLabel: 'Short Video App Development',
    title: 'Short Video App Development',
    seoTitle: 'Short Video App Development | Build App Like TikTok',
    seoDescription:
      'MyCloudPulse provides short video app development services. Want to develop an app like TikTok, we can build a feature-rich application.',
    hero: 'Short video apps engineered for creation, discovery, and retention',
    lead: 'Build TikTok-style experiences with feeds, creators tools, live, moderation, and growth loops that keep audiences scrolling—and creators posting.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Feed performance that feels instant',
        text: 'Caching, CDN delivery, and adaptive streaming so swipe-to-play stays smooth on real networks.',
      },
      {
        title: 'Creator-first tooling',
        text: 'Capture, filters, drafts, and publishing flows designed to lower the friction of posting daily.',
      },
      {
        title: 'Discovery & personalization',
        text: 'Ranking signals and interest graphs that surface the right content to the right viewers.',
      },
      {
        title: 'Safety & moderation',
        text: 'Reporting, review queues, and automated filters that protect community health at scale.',
      },
      {
        title: 'Monetization pathways',
        text: 'Ads, gifts, subscriptions, and brand tools planned into the product architecture early.',
      },
    ],
    offerings: [
      {
        title: 'TikTok-like short video apps',
        text: 'Vertical feeds, dual-side engagement, and social graph features tailored to your brand.',
      },
      {
        title: 'Video processing pipelines',
        text: 'Transcoding, thumbnails, captions, and storage workflows built for volume.',
      },
      {
        title: 'Live streaming add-ons',
        text: 'Realtime sessions, gifts, and moderation when live is part of your growth strategy.',
      },
      {
        title: 'Admin & CMS controls',
        text: 'Feature flags, featured content, and creator management for ops teams.',
      },
      {
        title: 'Analytics & growth experiments',
        text: 'Retention funnels, A/B hooks, and notification strategies to improve D1/D7 metrics.',
      },
      {
        title: 'Cross-platform clients',
        text: 'iOS, Android, and web experiences that keep creators and viewers in sync.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Audience & feature prioritization',
        text: 'Define creator personas, must-have social loops, and the MVP that proves retention.',
      },
      {
        num: '02',
        title: 'Media architecture',
        text: 'Design upload, encode, CDN, and feed systems for cost and latency targets.',
      },
      {
        num: '03',
        title: 'Build & soft launch',
        text: 'Ship core creation and consumption loops, then tune ranking with real usage.',
      },
      {
        num: '04',
        title: 'Scale community & revenue',
        text: 'Add live, ads, and creator programs as engagement and supply mature.',
      },
    ],
    faqs: [
      {
        q: 'Can you build an app like TikTok with our unique twist?',
        a: 'Yes. We reuse proven short-video patterns while customizing niches, moderation, and monetization to your brand.',
      },
      {
        q: 'How do you handle high video bandwidth costs?',
        a: 'Adaptive bitrates, CDN strategy, and encoding profiles are designed with cost visibility from the start.',
      },
      {
        q: 'Do you include content moderation?',
        a: 'We implement reporting, admin tools, and optional AI-assisted filters suited to your risk profile.',
      },
    ],
    ctaTitle: 'Want to develop a short video app?',
    ctaText: 'MyCloudPulse builds feature-rich short video platforms ready for creators and viral growth.',
    image: '/images/team-engineering.webp',
  },
  {
    slug: 'elearning-solutions',
    navLabel: 'E-Learning Solutions',
    title: 'E-Learning Solutions',
    seoTitle: 'MyCloudPulse Technology Pvt. Ltd. : Transforming Education with Technology',
    seoDescription:
      'MyCloudPulse offers innovative eLearning and education solutions. Create engaging learning experiences.',
    hero: 'E-learning apps and platforms that make learning stick',
    lead: 'Transform education with LMS platforms, mobile learning apps, assessments, and content experiences that engage students and empower instructors.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Engaging learning journeys',
        text: 'Microlearning, multimedia, and progress feedback that keep learners completing courses.',
      },
      {
        title: 'Instructor & admin control',
        text: 'Course builders, cohorts, grading, and reporting designed for real academic and corporate ops.',
      },
      {
        title: 'Mobile-first accessibility',
        text: 'Apps and responsive web that work for students learning on the go—and offline when needed.',
      },
      {
        title: 'Assessment integrity',
        text: 'Quizzes, proctoring hooks, and analytics that make outcomes measurable and credible.',
      },
      {
        title: 'Integration with school systems',
        text: 'SSO, SIS/HRIS connectors, and content standards that fit existing education stacks.',
      },
      {
        title: 'Scalable cloud delivery',
        text: 'Architecture that handles enrollment spikes at term start without degrading UX.',
      },
    ],
    offerings: [
      {
        title: 'E-learning app development',
        text: 'Consumer and institutional learning apps for iOS and Android with offline-friendly lessons.',
      },
      {
        title: 'Custom LMS platforms',
        text: 'Role-based learning management systems for schools, universities, and corporate L&D.',
      },
      {
        title: 'Content & assessment engines',
        text: 'Authoring workflows, SCORM/xAPI-friendly players, and rich assessment types.',
      },
      {
        title: 'Live classes & collaboration',
        text: 'Virtual classrooms, chat, and cohort tools when synchronous learning matters.',
      },
      {
        title: 'Analytics dashboards',
        text: 'Completion, mastery, and engagement insights for educators and business sponsors.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Learner discovery',
        text: 'Map personas, pedagogy goals, devices, and compliance requirements for your audience.',
      },
      {
        num: '02',
        title: 'Platform blueprint',
        text: 'Define course models, roles, monetization, and integrations before build starts.',
      },
      {
        num: '03',
        title: 'Agile delivery',
        text: 'Ship learning loops early, then expand authoring, assessments, and admin depth.',
      },
      {
        num: '04',
        title: 'Launch & improve',
        text: 'Train admins, monitor engagement, and iterate content tools based on real usage.',
      },
    ],
    faqs: [
      {
        q: 'Do you build both learner apps and full LMS platforms?',
        a: 'Yes. elearning-solutions covers E-Learning App Development and broader E-Learning Solutions under one engagement model.',
      },
      {
        q: 'Can you support corporate training as well as schools?',
        a: 'We build for K-12, higher ed, and enterprise L&D with the workflows each audience needs.',
      },
      {
        q: 'Which standards do you support?',
        a: 'Depending on scope we support SCORM, xAPI, SSO, and common SIS/HRIS integration patterns.',
      },
    ],
    ctaTitle: 'Transform education with technology',
    ctaText: 'Create engaging learning experiences with MyCloudPulse e-learning apps and platform solutions.',
    image: '/images/hero-office.webp',
  },
  {
    slug: 'blockchain-app-development',
    navLabel: 'Blockchain App Development',
    title: 'Blockchain App Development',
    seoTitle: 'Blockchain App Development Services - MyCloudPulse Technology Pvt. Ltd.',
    seoDescription:
      'MyCloudPulse Technology Pvt. Ltd. is a leading Blockchain app development company offering cutting-edge blockchain app development services.',
    hero: 'Blockchain apps that solve real business problems',
    lead: 'Build wallets, dApps, token platforms, and enterprise ledger solutions with security, usability, and integration to existing systems at the center.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Business-first blockchain',
        text: 'We apply distributed ledgers where transparency, provenance, or shared truth actually create value.',
      },
      {
        title: 'Security-hardened delivery',
        text: 'Smart contract reviews, key management practices, and threat modeling before mainnet risk.',
      },
      {
        title: 'Usable crypto UX',
        text: 'Onboarding and wallet flows that non-experts can complete without abandoning mid-transaction.',
      },
      {
        title: 'Hybrid architectures',
        text: 'On-chain and off-chain components balanced for cost, speed, and compliance realities.',
      },
      {
        title: 'Enterprise integration',
        text: 'Connect blockchain modules to ERP, identity, and existing APIs instead of isolated pilots.',
      },
    ],
    offerings: [
      {
        title: 'Custom blockchain applications',
        text: 'End-to-end dApps and enterprise apps tailored to your chain and governance model.',
      },
      {
        title: 'Smart contract development',
        text: 'Auditable contracts for tokens, marketplaces, and business automation with test coverage.',
      },
      {
        title: 'Wallet & custody experiences',
        text: 'Mobile and web wallets with clear signing UX and recovery strategies.',
      },
      {
        title: 'NFT & marketplace platforms',
        text: 'Minting, listing, royalties, and creator tooling when digital ownership is the product.',
      },
      {
        title: 'Tokenization & DeFi modules',
        text: 'Purpose-built token economies and financial primitives with risk-aware design.',
      },
      {
        title: 'Consulting & architecture',
        text: 'Chain selection, feasibility, and roadmap guidance before you commit capital.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Use-case validation',
        text: 'Confirm that blockchain is the right tool and define success, compliance, and chain options.',
      },
      {
        num: '02',
        title: 'Architecture & threat model',
        text: 'Design contracts, wallets, and off-chain services with security checkpoints.',
      },
      {
        num: '03',
        title: 'Build & audit readiness',
        text: 'Iterative development with testing, staging networks, and review preparation.',
      },
      {
        num: '04',
        title: 'Deploy & operate',
        text: 'Mainnet launch, monitoring, upgrades, and ongoing product iteration.',
      },
    ],
    faqs: [
      {
        q: 'Which chains do you work with?',
        a: 'We select chains based on fees, tooling, and ecosystem fit—commonly EVM networks and related enterprise ledger options.',
      },
      {
        q: 'Do you provide smart contract audits?',
        a: 'We prepare contracts for audit and partner with specialized auditors when independent review is required.',
      },
      {
        q: 'Can blockchain features sit inside a traditional app?',
        a: 'Yes. Many products expose blockchain capabilities behind familiar web and mobile experiences.',
      },
    ],
    ctaTitle: 'Build cutting-edge blockchain products',
    ctaText: 'Engage MyCloudPulse for blockchain app development that balances innovation with production discipline.',
    image: '/images/solutions/ai-bg.webp',
  },
  {
    slug: 'telemedicine-software-development',
    navLabel: 'Telemedicine App Development',
    title: 'Telemedicine Software Development',
    seoTitle: 'Telemedicine Software Development Company | Telemedicine App Development',
    seoDescription:
      'MyCloudPulse is a leading Telemedicine Software Development Company offering cutting-edge telemedicine app development services for healthcare providers.',
    hero: 'Telemedicine software that brings care to patients securely',
    lead: 'Deliver virtual visits, scheduling, e-prescriptions, and care coordination with privacy-minded architecture built for clinics and health systems.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Patient-friendly virtual care',
        text: 'Simple booking, reminders, and video visits that reduce no-shows and friction.',
      },
      {
        title: 'Clinician workflow fit',
        text: 'Dashboards, notes, and queues designed around how providers actually practice.',
      },
      {
        title: 'Privacy-minded engineering',
        text: 'Access controls, audit logs, and secure media paths aligned with healthcare expectations.',
      },
      {
        title: 'Interoperability ready',
        text: 'APIs and integration patterns for EHR, labs, pharmacy, and billing partners.',
      },
      {
        title: 'Multi-role platforms',
        text: 'Patients, doctors, admins, and support staff each get tools that match their jobs.',
      },
      {
        title: 'Scalable appointment systems',
        text: 'Calendars, waitlists, and multi-clinic support that grow with your network.',
      },
    ],
    offerings: [
      {
        title: 'Telemedicine app development',
        text: 'iOS and Android apps for patients and providers with reliable video and chat.',
      },
      {
        title: 'Clinic & hospital portals',
        text: 'Web consoles for scheduling, records access, and operational oversight.',
      },
      {
        title: 'E-prescription & pharmacy hooks',
        text: 'Prescription workflows and partner integrations where regulations allow.',
      },
      {
        title: 'Remote monitoring add-ons',
        text: 'Device and vitals data surfaces that extend care beyond the visit.',
      },
      {
        title: 'Admin analytics',
        text: 'Utilization, wait times, and satisfaction metrics for continuous improvement.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Care model discovery',
        text: 'Map specialties, visit types, compliance constraints, and integration must-haves.',
      },
      {
        num: '02',
        title: 'Secure experience design',
        text: 'Prototype patient and clinician journeys with privacy and accessibility in mind.',
      },
      {
        num: '03',
        title: 'Build & validate',
        text: 'Agile delivery with clinical pilot feedback and security reviews before scale.',
      },
      {
        num: '04',
        title: 'Rollout & support',
        text: 'Train staff, monitor quality of service, and expand features by specialty.',
      },
    ],
    faqs: [
      {
        q: 'Can you integrate with our existing EHR?',
        a: 'In most cases yes. We design around available APIs and HL7/FHIR patterns appropriate to your vendor.',
      },
      {
        q: 'Do you support multi-clinic organizations?',
        a: 'Yes. Role-based access, location hierarchies, and reporting are common requirements we implement.',
      },
      {
        q: 'How do you handle video reliability?',
        a: 'We use proven realtime providers, fallback paths, and network-aware UX to keep visits usable on imperfect connections.',
      },
    ],
    ctaTitle: 'Modernize care delivery with telemedicine',
    ctaText: 'Partner with MyCloudPulse for telemedicine software and apps purpose-built for healthcare providers.',
    image: '/images/portfolio-list/davypay.webp',
  },
  {
    slug: 'saas-development-company',
    navLabel: 'SaaS Development Company',
    title: 'SaaS Development Company',
    seoTitle: 'SaaS Development Services | Saas Development Company - MyCloudPulse',
    seoDescription:
      'Leading SaaS Development Company for feature-rich and innovative Software-as-a-Service development solutions.',
    hero: 'SaaS products engineered for multi-tenant growth',
    lead: 'From MVP to enterprise-ready platforms—billing, roles, analytics, and resilient APIs that turn software into a recurring-revenue business.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Multi-tenant by design',
        text: 'Isolation, tenancy models, and data boundaries planned before the first paying customer.',
      },
      {
        title: 'Subscription economics built in',
        text: 'Plans, trials, metering, and invoicing that match how you want to monetize.',
      },
      {
        title: 'Enterprise readiness path',
        text: 'SSO, audit logs, and permission models that unlock larger deals without a rewrite.',
      },
      {
        title: 'Product velocity',
        text: 'Modular architecture and CI/CD so your roadmap keeps shipping after launch.',
      },
      {
        title: 'Observability & reliability',
        text: 'Metrics, alerts, and SLOs that make SaaS uptime a managed outcome.',
      },
    ],
    offerings: [
      {
        title: 'Custom SaaS product engineering',
        text: 'Full product builds from discovery through launch for B2B and B2C software businesses.',
      },
      {
        title: 'MVP to scale modernization',
        text: 'Stabilize early SaaS codebases and harden tenancy, billing, and performance.',
      },
      {
        title: 'Billing & entitlement systems',
        text: 'Stripe and similar integrations with seats, usage, and feature flags.',
      },
      {
        title: 'Admin & customer portals',
        text: 'Self-serve onboarding, team management, and support tooling.',
      },
      {
        title: 'API-first platforms',
        text: 'Public or partner APIs with docs, keys, and rate limits for ecosystem growth.',
      },
      {
        title: 'Cloud & DevOps for SaaS',
        text: 'AWS architectures, environments, and release pipelines tuned for continuous delivery.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Product & market fit briefing',
        text: 'Clarify ICP, packaging, and the thinnest lovable product that can sell.',
      },
      {
        num: '02',
        title: 'SaaS architecture',
        text: 'Define tenancy, identity, billing, and data strategy for long-term scale.',
      },
      {
        num: '03',
        title: 'Iterative product delivery',
        text: 'Ship vertical slices with analytics so learning compounds every sprint.',
      },
      {
        num: '04',
        title: 'Launch & growth engineering',
        text: 'Harden reliability, onboarding, and expansion features for paid growth.',
      },
    ],
    faqs: [
      {
        q: 'Can you take over an existing SaaS codebase?',
        a: 'Yes. We audit, prioritize debt, and continue feature delivery while improving reliability.',
      },
      {
        q: 'Do you help with pricing and packaging technically?',
        a: 'We implement entitlements and metering that match your packaging strategy and can advise on common SaaS patterns.',
      },
      {
        q: 'What stack do you recommend?',
        a: 'Typically React/TypeScript frontends, Node or similar APIs, and AWS—adjusted to your team’s strengths.',
      },
    ],
    ctaTitle: 'Build a SaaS product that can scale',
    ctaText: 'Work with a SaaS development company that understands multi-tenant architecture and recurring-revenue products.',
    image: '/images/case-fintech.webp',
  },
  {
    slug: 'media-entertainment-solutions',
    navLabel: 'Media Entertainment Solutions',
    title: 'Media & Entertainment Solutions',
    seoTitle: 'MyCloudPulse: Powering the Media & Entertainment Industry',
    seoDescription:
      'MyCloudPulse provides tailored IT solutions for media and entertainment companies. Enhance your audience reach.',
    hero: 'Media and entertainment platforms that grow audience reach',
    lead: 'Streaming, live audio, content hubs, and fan experiences engineered for low latency, discovery, and monetization at scale.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Audience-first product design',
        text: 'Discovery, personalization, and playback UX that keep viewers and listeners engaged.',
      },
      {
        title: 'Delivery performance',
        text: 'CDN, encoding, and player strategies that protect quality across devices and networks.',
      },
      {
        title: 'Creator & rights workflows',
        text: 'Publishing, metadata, and access controls that respect content ownership.',
      },
      {
        title: 'Monetization flexibility',
        text: 'Subscriptions, ads, pay-per-view, and hybrid models wired into the platform.',
      },
      {
        title: 'Realtime engagement',
        text: 'Live events, chat, and interactive features that turn audiences into communities.',
      },
    ],
    offerings: [
      {
        title: 'OTT & streaming platforms',
        text: 'Video and audio products with catalogs, recommendations, and multi-device playback.',
      },
      {
        title: 'Live event experiences',
        text: 'Broadcast-ready streams with latency control and concurrent viewer scale.',
      },
      {
        title: 'Content management systems',
        text: 'Ingest, metadata, scheduling, and publishing tools for editorial teams.',
      },
      {
        title: 'Fan & community apps',
        text: 'Social layers, loyalty, and creator tools that deepen engagement between releases.',
      },
      {
        title: 'Ads & subscription billing',
        text: 'Revenue systems integrated with analytics for yield and retention.',
      },
      {
        title: 'Analytics for content teams',
        text: 'Watch-time, funnel, and cohort insights that inform programming decisions.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Audience & catalog discovery',
        text: 'Clarify content types, devices, geographies, and monetization goals.',
      },
      {
        num: '02',
        title: 'Platform architecture',
        text: 'Design media pipelines, DRM options, and app experiences for target devices.',
      },
      {
        num: '03',
        title: 'Build & soft launch',
        text: 'Ship core playback and discovery, then tune performance with real traffic.',
      },
      {
        num: '04',
        title: 'Grow reach & revenue',
        text: 'Expand channels, personalization, and monetization as the catalog matures.',
      },
    ],
    faqs: [
      {
        q: 'Do you support both video and audio products?',
        a: 'Yes. We build streaming video, live audio, podcasts, and hybrid entertainment experiences.',
      },
      {
        q: 'Can you integrate DRM and rights management?',
        a: 'We implement content protection and access models appropriate to your distribution strategy.',
      },
      {
        q: 'Which devices can you target?',
        a: 'Mobile, web, and connected experiences depending on your audience—prioritized during discovery.',
      },
    ],
    ctaTitle: 'Power your media brand with tailored IT',
    ctaText: 'Enhance audience reach with MyCloudPulse media and entertainment solutions.',
    image: '/images/case-media.webp',
  },
  {
    slug: 'sports-prediction-game-development',
    navLabel: 'Sports Prediction Game Development',
    title: 'Sports Prediction Game Development',
    seoTitle: 'Sports Prediction App Development | MyCloudPulse Technology Pvt. Ltd.',
    seoDescription:
      'Develop a cutting-edge sports prediction app with MyCloudPulse Technology Pvt. Ltd.. We offer custom, AI-powered solutions for iOS, Android, and web. Contact us for a free quote!',
    hero: 'Sports prediction apps powered by data and engaging gameplay',
    lead: 'Launch custom fantasy and prediction experiences for iOS, Android, and web—with live scores, AI insights, wallets, and fair competition systems.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'AI-assisted insights',
        text: 'Optional predictive signals and recommendations that make contests smarter—not just louder.',
      },
      {
        title: 'Realtime match engagement',
        text: 'Live scores, push alerts, and in-play updates that keep fans inside your app.',
      },
      {
        title: 'Fair play systems',
        text: 'Leaderboards, anti-abuse rules, and transparent scoring that protect competitive integrity.',
      },
      {
        title: 'Monetization ready',
        text: 'Entry fees, wallets, ads, and premium tips modeled into a sustainable product.',
      },
      {
        title: 'Cross-platform fan reach',
        text: 'One product vision across mobile and web so communities grow without fragmentation.',
      },
    ],
    offerings: [
      {
        title: 'Custom sports prediction apps',
        text: 'Football, cricket, and multi-sport prediction products tailored to your league focus.',
      },
      {
        title: 'Fantasy contest engines',
        text: 'Team creation, scoring rules, prizes, and season-long or daily formats.',
      },
      {
        title: 'Live data integrations',
        text: 'Feeds for fixtures, stats, and results with resilient fallback strategies.',
      },
      {
        title: 'Wallets & transactions',
        text: 'Deposits, withdrawals, and ledger trails suitable for prediction economies.',
      },
      {
        title: 'Admin & moderation tools',
        text: 'Contest setup, payouts, fraud review, and content controls for ops teams.',
      },
      {
        title: 'Growth & social features',
        text: 'Referrals, private leagues, chat, and sharing hooks that expand organic reach.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Sport & market briefing',
        text: 'Define sports, regions, compliance constraints, and the core contest loop.',
      },
      {
        num: '02',
        title: 'Game design & architecture',
        text: 'Rules, data providers, wallets, and AI features designed for launch speed and fairness.',
      },
      {
        num: '03',
        title: 'Build & soft launch',
        text: 'Ship MVP contests, instrument funnels, and harden under real fan traffic.',
      },
      {
        num: '04',
        title: 'Season-ready scale',
        text: 'Expand sports, live features, and monetization as retention proves out.',
      },
    ],
    faqs: [
      {
        q: 'Can you build for a specific sport or league?',
        a: 'Yes. We tailor scoring models, data feeds, and UX to the sports and geographies you target.',
      },
      {
        q: 'Do you include AI prediction features?',
        a: 'We can add AI-powered insights and ranking aids where they improve engagement and product differentiation.',
      },
      {
        q: 'Which platforms do you deliver?',
        a: 'iOS, Android, and web—often with a shared backend so contests stay consistent everywhere.',
      },
    ],
    ctaTitle: 'Build a sports prediction product fans love',
    ctaText: 'Get a free quote for custom, AI-powered sports prediction app development with MyCloudPulse.',
    image: '/images/team-engineering.webp',
  },
  {
    slug: 'digital-marketing-services',
    navLabel: 'Digital Marketing Services',
    title: 'Digital Marketing Services',
    seoTitle: 'Digital Marketing Services | Boost Your Online Growth with MyCloudPulse',
    seoDescription:
      'Unlock your brand’s full potential with MyCloudPulse’s expert digital marketing services. From SEO and PPC to social media and content marketing, we drive real results tailored to your business goals.',
    hero: 'Digital marketing that turns product strength into pipeline',
    lead: 'From SEO and PPC to social, content, and conversion experiences—MyCloudPulse Digital grows share of voice, qualified demand, and measurable revenue outcomes.',
    highlights: SHARED_HIGHLIGHTS,
    benefits: [
      {
        title: 'Product + marketing under one roof',
        text: 'Campaigns informed by the same team that understands your engineering and product reality.',
      },
      {
        title: 'Revenue-tied metrics',
        text: 'Optimize for CAC, LTV, demos, and pipeline—not vanity clicks or empty impressions.',
      },
      {
        title: 'Full-funnel coverage',
        text: 'Brand, demand gen, and conversion work orchestrated as one growth operating system.',
      },
      {
        title: 'MarTech that compounds',
        text: 'Tracking, CRM hooks, and automation that make every campaign smarter than the last.',
      },
      {
        title: 'Category narrative clarity',
        text: 'Positioning and messaging that earn trust with buyers, partners, and investors.',
      },
    ],
    offerings: [
      {
        title: 'Brand & positioning',
        text: 'Category narrative, visual systems, and messaging frameworks that differentiate your product.',
      },
      {
        title: 'Performance media',
        text: 'Search, social, and programmatic campaigns optimized for qualified pipeline.',
      },
      {
        title: 'SEO & content systems',
        text: 'Technical SEO and content engines that compound organic demand month over month.',
      },
      {
        title: 'Social & community',
        text: 'Channel strategy and creative that build presence without empty engagement theater.',
      },
      {
        title: 'Conversion experiences',
        text: 'Landing pages, funnels, and CRO experiments that turn traffic into demos and trials.',
      },
      {
        title: 'Analytics & attribution',
        text: 'Measurement setups that connect spend to outcomes leadership actually cares about.',
      },
    ],
    process: [
      {
        num: '01',
        title: 'Growth diagnosis',
        text: 'Audit brand, funnel, tracking, and competitors to find the highest-leverage gaps.',
      },
      {
        num: '02',
        title: 'Strategy & messaging',
        text: 'Lock positioning, channel mix, and success metrics before spend scales.',
      },
      {
        num: '03',
        title: 'Launch campaigns',
        text: 'Ship creative, SEO, and paid programs with instrumentation from day one.',
      },
      {
        num: '04',
        title: 'Optimize & scale',
        text: 'Iterate weekly on creative, bids, and conversion paths as learning compounds.',
      },
    ],
    faqs: [
      {
        q: 'Is MyCloudPulse Digital separate from product engineering?',
        a: 'It is our marketing arm—closely connected to engineering so campaigns and product reality stay aligned.',
      },
      {
        q: 'Which channels do you typically run?',
        a: 'SEO, content, PPC, social, and conversion optimization—selected based on your ICP and stage.',
      },
      {
        q: 'How do you report results?',
        a: 'We report against agreed pipeline and growth KPIs with clear attribution and next-action recommendations.',
      },
    ], 
    ctaTitle: 'Unlock your brand’s full growth potential',
    ctaText: 'Partner with MyCloudPulse for digital marketing services that drive real results against your business goals.',
    image: '/images/hero-office.webp',
  },
];

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug);
export const servicePageSlugs = servicePages.map((s) => s.slug);
