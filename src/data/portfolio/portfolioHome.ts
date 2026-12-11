export type PortfolioHomeProject = {
  name: string;
  label: string;
  description: string;
  href?: string;
};

export type PortfolioHomeGroup = {
  id: string;
  title: string;
  projects: PortfolioHomeProject[];
};

export const portfolioHero = {
  eyebrow: 'Our work',
  title: 'Building Digital Products That Make a Difference',
  titleAccent: 'Make a Difference',
  lead: 'At MyCloudPulse, we architect and engineer digital products that help companies actualize their ideas and transform them into viable digital products and services. From Web and Mobile Applications to AI, Healthcare, Fintech, Enterprise Software, and Industry-Specific Applications, our products represent the tripartite convergence of technology, innovation, and business needs. Explore our work and talk to our experts to learn how we can assist you in building end-to-end digital products and services.',
};

export const portfolioIdeas = {
  title: 'Turning Ideas Into Digital Experiences',
  paragraphs: [
    'Every great product has a concept at its core. MyCloudPulse can help you transform your idea into a reality. We are experts in building digital products that are intuitive, user friendly, and that scale.',
    'From enterprise to small business, across numerous product categories, we have the experience and know-how to fulfill your digital product development needs. Our team partners with you throughout the entire development life-cycle to build beautiful, intuitive and easy-to-use products that solve real-world problems for your users.',
    'Looking to innovate your business or disrupt the market with a new product? We take concepts from vision to reality while engineering exceptional digital experiences that exceed the expectations of users and businesses alike.',
  ],
  linkLabel: 'Find out more about how we build digital products',
  href: '/product-development-services',
};

export const portfolioProductsIntro = {
  title: 'Our Digital Products',
  subtitle: '50+ Digital Products Across Multiple Industries',
  paragraphs: [
    'Our portfolio is composed of universal digital products, developed for different business models, user categories, and application areas.',
    'It includes financial platforms, medical products, entertainment, mobility, educational tools, enterprise software, artificial intelligence, and other products, which reflect the company’s capacity to operate in multiple digital ecosystems.',
  ],
};

export const portfolioRepresents = {
  title: 'What Our Portfolio Represents',
  items: [
    { title: '50+ Digital Products', text: 'A variety of web, mobile, and software solutions.' },
    { title: 'Several Industries', text: 'We have experience in fintech, healthcare, education, mobility, entertainment, enterprise, lifestyle, and other industries.' },
    { title: 'Business-driven development', text: 'We design solutions according to real-world business needs and user-centered approaches.' },
    { title: 'Scalable digital experiences', text: 'We build products that are thought through for future growth, evolving requirements, and a changing user base.' },
  ],
};

export const featuredProjects: PortfolioHomeProject[] = [
  { name: 'Veezpay', label: 'FinTech & Digital Payments', description: 'A digital financial product conceived toward convenient and accessible payment experiences.', href: '/veezpay' },
  { name: 'Bhagwant', label: 'Digital Platform', description: 'A custom digital solution built around a particular business and experience.', href: '/bhagwant-university' },
  { name: 'Boomflix', label: 'Entertainment & Streaming', description: 'A digital entertainment platform conceptualized to create an engaging experience for users and digital contents.', href: '/boomFlix' },
  { name: 'CareSysPro', label: 'Healthcare Technology', description: 'A health care focused digital solution conceptualized toward connected and streamlined health care experiences.', href: '/caresyspro' },
  { name: 'Payloop', label: 'FinTech', description: 'Finance-focused digital platform aimed at simplifying the experience and processes of payments.', href: '/payloop' },
  { name: 'TovRide', label: 'Mobility & Transportation', description: 'An innovative mobility and transport digital platform that offers a seamless travel experience to its clients.', href: '/tovride' },
  { name: 'Supa', label: 'Digital Product', description: 'An end-to-end digital product built specifically to match the client’s business requirements.', href: '/Supa' },
  { name: 'JCChaudary', label: 'Digital Platform', description: 'A bespoke digital platform built exclusively for the client based on their business profile and audience.', href: '/jcchaudary' },
  { name: 'Circo', label: 'Digital Platform', description: 'A contemporary digital platform built to suit the client’s specific needs.', href: '/circo' },
  { name: 'ERP System', label: 'Enterprise Software', description: 'An enterprise-level system integrated to create an enhanced version of disparate business processes and information.', href: '/erp-system' },
  { name: 'Lonaly', label: 'FinTech & Lending', description: 'A fintech and lending digital platform designed to offer a seamless digital lending experience.', href: '/loanly' },
  { name: 'FitSphere', label: 'Fitness & Wellness', description: 'A fitness and wellness digital product built to offer a connected and integrated digital fitness experience.', href: '/fitsphere' },
  { name: 'QPay', label: 'FinTech', description: 'A secure digital wallet case study focused on realtime payments, settlement, and scalable eWallet architecture.', href: '/case-study-qpay' },
  { name: 'eWallet', label: 'FinTech', description: 'A digital wallet product experience covering P2P transfers, contactless payments, and merchant flows.', href: '/ewallet-app-development' },
  { name: 'Sports Prediction', label: 'Gaming', description: 'A sports prediction platform built for multi-sport markets, live updates, and wallet-ready fan engagement.', href: '/sports-prediction-game-development' },
  { name: 'Media Entertainment', label: 'Entertainment', description: 'A media and entertainment platform focused on streaming, live events, sports apps, and audience monetization.', href: '/media-entertainment-solutions' },
  { name: 'BigBasket', label: 'Grocery', description: 'A BigBasket-style grocery delivery platform for catalogs, delivery slots, picker/rider ops, and checkout.', href: '/bigbasket-app-clone-development' },
  { name: 'Short Video', label: 'Entertainment · Short-Form Video', description: 'A creator-ready short video platform covering vertical feeds, editing tools, publish flows, and growth insights.', href: '/short-video-app-development' },
  { name: 'Vartiq', label: 'Customer Support · Omnichannel SaaS', description: 'A unified omnichannel support platform that brings WhatsApp, Instagram, Messenger, Email, and live chat into one inbox.', href: '/vartiq' },
];

export const portfolioCatalog: PortfolioHomeGroup[] = [
  {
    id: 'fintech-mobility',
    title: 'FinTech & Mobility',
    projects: [
      { name: 'PennyPilot', label: 'FinTech', description: 'A digital financial product that is focused on personal finance and money-management experiences.', href: '/penny-pilot' },
      { name: 'Biftech', label: 'AI', description: 'An AI-powered application that transforms text, images, and PDF documents into visual flowcharts and interactive knowledge maps.', href: '/biftech' },
      { name: 'DavyPay', label: 'FinTech', description: 'A digital payment solution that is focused on simplifying payment-oriented experiences.', href: '/davypay' },
      { name: 'Porter', label: 'Mobility', description: 'An on-demand logistics platform for vehicle booking, driver assignment, delivery management, and tracking.', href: '/porter' },
      { name: 'WakaRide', label: 'Mobility', description: 'A ride and mobility focused digital product which is meant to facilitate user experience with transportation services.', href: '/wakaride' },
      { name: 'ShipNexa', label: 'Mobility', description: 'A logistics and shipping focused digitized solution which revolves around transporting and managing shipments.', href: '/ship-nexa' },
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare & Medical Solutions',
    projects: [
      { name: 'MediConnect', label: 'Healthcare', description: 'A telemedicine platform for doctor discovery, appointment booking, video consultations, and AI symptom checking.', href: '/mediConnect' },
      { name: 'MedHarmony', label: 'Healthcare', description: 'A healthcare software solution, designed around connected healthcare offerings.', href: '/med-harmony' },
      { name: 'Mediora', label: 'Healthcare', description: 'A digital healthcare product, which was developed with the modern medical and user needs in mind.', href: '/mediora' },
      { name: 'Zagoduhealth', label: 'Healthcare', description: 'A health platform, which is built for bringing modern digital healthcare to the users.', href: '/zagoduhealth' },
      { name: 'Allyhealth', label: 'Healthcare', description: 'A digital health solution that is designed around connected healthcare.', href: '/allyhealth' },
      { name: 'Telemedicine', label: 'Healthcare', description: 'A telemedicine-based digital product, built for delivering digital healthcare services.', href: '/telemedicine' },
    ],
  },
  {
    id: 'entertainment',
    title: 'Entertainment & Media',
    projects: [
      { name: 'FlixV', label: 'Entertainment', description: 'FlixV is a digital entertainment product focused on modern content experiences.', href: '/flixv' },
      { name: 'ClipVibe', label: 'Entertainment', description: 'ClipVibe is a short-form and digital-content-centric product focused on engaging media experiences.', href: '/clip-vibe' },
      { name: 'EbbaTube', label: 'Entertainment', description: 'EbbaTube is a video-oriented digital platform focused on digital content and audience engagement.', href: '/ebba-tube' },
      { name: 'Tanaabaana', label: 'Entertainment', description: 'A digital storytelling platform designed to help users discover and listen to stories through an audio-first experience.', href: '/tanaabaana' },
      { name: 'PodLoom', label: 'Entertainment', description: 'PodLoom is a digital podcast and audio-oriented platform designed for modern content consumption.', href: '/pod-loom' },
      { name: 'Tuneora', label: 'Entertainment', description: 'Tuneora is a music and audio-focused digital experience focused on content and user engagement.', href: '/tuneora' },
      { name: 'Short Video', label: 'Entertainment', description: 'A TikTok-style short video product with discovery feeds, creator tools, publish workflows, and insights.', href: '/short-video-app-development' },
    ],
  },
  {
    id: 'education',
    title: 'Education & Learning',
    projects: [
      { name: 'E-Learning Solutions', label: 'EdTech · Platform Concept', description: 'A cloud learning platform concept for self-paced courses, live classes, assessments, and progress tracking.', href: '/elearning-solutions' },
      { name: 'EduVanta', label: 'Education', description: 'An education-based digital ecosystem that empowers contemporary learning experiences.', href: '/edu-vanta' },
      { name: 'Balance Sheet Online', label: 'Education', description: 'An LMS for Economics, Accountancy, and Commerce with student, teacher, and admin learning workflows.', href: '/balanceSheet' },
      { name: 'NipunPath', label: 'Education', description: 'A learning-centric digital product that is created keeping in mind the needs of the education sector and the users.', href: '/nipun-path' },
      { name: 'MyCoach', label: 'Education', description: 'A coaching-based digital product created to enable users to engage with curated experiences or learning journeys.', href: '/mycoach' },
    ],
  },
  {
    id: 'hospitality',
    title: 'Travel, Hospitality & Food',
    projects: [
      { name: 'TripNexa', label: 'Travel', description: 'A travel-based digital platform aimed at enhancing the overall travel experience.', href: '/trip-nexa' },
      { name: 'UME Holidays', label: 'Travel', description: 'A Rajasthan inbound DMC website and admin dashboard for destinations, tours, experiences and trip planning.', href: '/ume-holidays' },
      { name: 'StayOps', label: 'Hospitality', description: 'A hospitality-based digital platform focused on augmenting property and stay-related operations.', href: '/stayops' },
      { name: 'Dineora', label: 'Food', description: 'A digital platform dedicated to food and dining experiences, emphasizing convenience.', href: '/dineora' },
      { name: 'Restrova', label: 'Food', description: 'A restaurant-focused digital platform geared towards modern dining and restaurant needs.', href: '/restrova' },
      { name: 'DishNexa', label: 'Food', description: 'A food-centric digital platform centered around food discovery, ordering, or associated experiences.', href: '/dish-nexa' },
      { name: 'Laundexa', label: 'Services', description: 'A laundry and service-oriented digital platform simplifying service management for users.', href: '/laundexa' },
      { name: 'FixDost', label: 'Services', description: 'A multi-service digital platform that connects customers with providers for discovery, booking, and service delivery.', href: '/fixdost' },
    ],
  },
  {
    id: 'lifestyle-social',
    title: 'Lifestyle & Social',
    projects: [
      { name: 'Habitora', label: 'Lifestyle', description: 'A habit and personal-development focused digital product centered on helping users to build and manage everyday habits.', href: '/habitora' },
      { name: 'Yuva Astro', label: 'Astrology', description: 'A digital astrology platform designed to make astrology-related content, personalized information, and digital services more accessible.', href: '/yuva-astro' },
      { name: 'Astrobles', label: 'Astrology', description: 'A digital astrology and spiritual platform for consultations, Kundali, horoscope, Puja, Astroshop, and admin operations.', href: '/astrobles' },
      { name: 'Dating Cloud', label: 'Social', description: 'A modern dating platform for meaningful connections through profiles, mutual matching, messaging, and safety-focused administration.', href: '/datingCloud' },
      { name: 'Prem Sethu', label: 'Social', description: 'A digital dating platform focused on profiles, mutual matching, and communication.', href: '/premsetu-dating-app' },
      { name: 'Weedo', label: 'Social', description: 'A digital platform designed to suit the unique requirements of its intended community, service, or user base.', href: '/weedo' },
    ],
  },
  {
    id: 'business-specialized',
    title: 'Business & Specialized Products',
    projects: [
      { name: 'EstatePro', label: 'Real Estate', description: 'A real estate-based digital platform designed to manage and facilitate property-related interactions and information.', href: '/estate-pro' },
      { name: 'Connectly', label: 'Enterprise', description: 'A digital platform that aims to facilitate connections between users, businesses, or services.', href: '/connectly' },
      { name: 'Jyotira AI', label: 'AI', description: 'An AI-engaged digital product developed around the concept of intelligent and technology-engaged users.', href: '/jyotira-ai' },
      { name: 'Aimora', label: 'AI', description: 'An advanced digital product concept that emphasizes on an AI-engaged and intelligent-technology-based approach.', href: '/aimora' },
      { name: 'Parth Remedies', label: 'Healthcare', description: 'A digital solution, which is developed for a healthcare and pharma-based organization.', href: '/parth-remedies' },
      { name: 'eBook', label: 'Entertainment', description: 'eBook is a digital reading solution focused on providing users with convenient access to digital books and content.', href: '/ebook' },
      { name: 'Fantasy - Hangama', label: 'Gaming', description: 'A fantasy-themed digital product focused on interactive entertainment and engagement.', href: '/fantasy-hangama' },
      { name: 'Le Gazin', label: 'Digital Product', description: 'A purpose-built digital product designed around the company’s operational requirements and the needs of its customers.', href: '/le-gazin' },
      { name: 'Betiyan by CS', label: 'Fashion & Retail', description: 'A fashion eCommerce platform for product discovery, visual shopping, cart management, and online ordering.', href: '/betiyan-by-cs' },
      { name: '1RFM', label: 'Digital Product', description: 'A specialized digital solution developed around a defined business use case, with a focus on delivering the functionality required by its users.', href: '/1rfm' },
      { name: 'Vartiq', label: 'Customer Support', description: 'An omnichannel customer support platform for a unified inbox, automated routing, real-time messaging, and team analytics.', href: '/vartiq' },
    ],
  },
];

export const portfolioInspiration = {
  title: 'Our Portfolio, Your Inspiration',
  paragraphs: [
    'The breadth of our portfolio can be explained by one simple principle – technology should serve the business, and not the other way around.',
    'Payment platforms have different requirements from healthcare software. Mobility products think in a different language than education technologies, and entertainment applications have a unique way of engaging users.',
    'This is why we approach every project as a unique challenge.',
    'We analyze the concept, study the target audience, define the objectives, and develop a technology strategy that serves its purpose.',
  ],
};

export const portfolioBuilds = {
  title: 'What We Build',
  subtitle: 'Digital Solutions Designed for Growth',
  items: [
    { title: 'Web Applications', text: 'We design and develop responsive and scalable Web Apps that deliver seamless performance across platforms and screen sizes.' },
    { title: 'Mobile Applications', text: 'Our team builds mobile apps with intuitive UX/UI and solid tech at its core.' },
    { title: 'AI-Powered Solutions', text: 'We bring AI solutions to life, empowering companies to embrace cutting-edge technologies and make their digital ideas a reality.' },
    { title: 'FinTech Solutions', text: 'Payment systems, lending platforms, and financial apps – we build digital solutions for modern finance business.' },
    { title: 'Healthcare Solutions', text: 'We build end-to-end healthcare platforms that engage patients, empower medical providers, and transform healthcare business.' },
    { title: 'Enterprise Software', text: 'We code custom enterprise apps that digitize business processes and put the power of interconnected information at the fingertips of your employees.' },
    { title: 'Entertainment Platforms', text: 'We build digital products for the modern entertainment world. From video and audio platforms to the streaming and content platforms – we bring fun ideas to life.' },
    { title: 'Mobility & Logistics Solutions', text: 'We design and develop digital platforms for transport, mobility, delivery, logistics, and related sectors.' },
  ],
};

export const portfolioIndustries = {
  title: 'Industries We Serve',
  subtitle: 'Technology Built Around Your Industry',
  items: [
    { title: 'FinTech', text: 'Digital products for payments, lending, financial services, and transaction-based businesses' },
    { title: 'Healthcare', text: 'Technology solutions for healthcare providers, health platforms, medical businesses, and connected care experiences' },
    { title: 'Education', text: 'Digital learning and education products for modern students, educators, institutions, and edtech businesses' },
    { title: 'Entertainment', text: 'Streaming, video, audio, content, and entertainment products for engaged audiences' },
    { title: 'Mobility', text: 'Transportation, ride, logistics, and mobility platforms for intuitive digital experiences' },
    { title: 'Hospitality & Food', text: 'Technology solutions for restaurants, dining, hospitality, travel, stays, and food businesses' },
    { title: 'Enterprise', text: 'Custom business software, ERP, service platforms, and operational solutions' },
    { title: 'Lifestyle', text: 'Digital products for fitness, wellness, habits, coaching, and connected consumers.' },
  ],
};

export const portfolioApproach = {
  title: 'From Concept to Digital Product',
  subtitle: 'Our Development Approach',
  steps: [
    { number: '01', title: 'Discover', text: 'We learn about your idea, product, users, objectives and challenges.' },
    { number: '02', title: 'Plan', text: 'We establish the functional and technical product requirements.' },
    { number: '03', title: 'Design', text: 'We design intuitive solutions that make sense to the users and are easy to use.' },
    { number: '04', title: 'Develop', text: 'The development team takes the approved design and deliverables to transform the idea into a working product using appropriate technologies and development methodologies.' },
    { number: '05', title: 'Test', text: 'The prototype is tested and validated in terms of its functionality, usability, performance, compatibility and other qualities.' },
    { number: '06', title: 'Launch', text: 'We prepare the product for deployment and launch.' },
    { number: '07', title: 'Improve', text: 'Products are never completed, but kept maintained, enhanced, optimized, and evolved. We help you with changes and improvements to the product.' },
  ],
};

export const portfolioWhy = {
  title: 'Why MyCloudPulse?',
  subtitle: 'Technology With a Business Perspective',
  items: [
    { title: 'Business-Focused Solutions', text: 'We build upon business goals, not technology for the sake of technology.' },
    { title: 'User-Focused Experiences', text: 'We design digital products that are intuitive and useful for the target audience' },
    { title: 'Scalable Code', text: 'Our code is developed with future-proof architecture and technologies.' },
    { title: 'Modern Tech Stacks', text: 'We employ the most relevant modern tech stacks and development practices to build reliable digital products.' },
    { title: 'Cross-Industry Expertise', text: 'We have successfully delivered fintech, healthcare, education, entertainment, mobility, enterprise, lifestyle, and other digital solutions.' },
    { title: 'End-to-End Development', text: 'We can take care of your product from discovery and design to development and launch or scale your existing solutions.' },
  ],
};

export const portfolioFinalCta = {
  eyebrow: "Let's Build Something Meaningful",
  title: "Have an Idea? Let's Turn It Into Reality.",
  paragraphs: [
    "Whether you're building something new or improving what you have, we help turn ideas into working digital products.",
    "Tell us what you want to build — and let's talk about the next step together.",
  ],
  button: 'Start a conversation',
};
