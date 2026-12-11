/**
 * ============================================================================
 * INDUSTRIES MAIN PAGE CONTENT (/industries)
 * ============================================================================
 * Copy is taken verbatim from the "Industries Main Pages" content document.
 * Edit text here — the page component reads everything from this file.
 * `href` values point to existing industry routes.
 */

export const industriesPage = {
  seo: {
    title: 'Industries We Serve',
    description:
      'At MyCloudPulse, we create digital solutions that are specifically tailored to the needs of various industries. We specialize in bringing ideas and visions of startups, small businesses, enterprises, and corporations to life through a well-established digital product development cycle.',
  },

  hero: {
    title: 'Industries We Serve',
    description:
      'At MyCloudPulse, we create digital solutions that are specifically tailored to the needs of various industries. We specialize in bringing ideas and visions of startups, small businesses, enterprises, and corporations to life through a well-established digital product development cycle.',
    cta: 'Talk to an Industry Expert',
    videoSrc: '/images/about/industry-menu-video.mp4',
    posterImage: '/images/hero-images/generative-ai-development.webp',
  },

  intro: {
    title: 'Digital Solutions Built for Your Industry',
    paragraphs: [
      'Every industry has its own customers, processes, challenges, and goals. MyCloudPulse builds solutions around businesses\u2019 requirements \u2013 not the other way around.',
      'Our industry expertise lets us devise technology solutions that are intuitive, secure, scalable, and easy to maintain.',
    ],
    image: '/images/team-engineering.webp',
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: 'MyCloudPulse engineers reviewing an industry-specific solution architecture',
  },

  industries: {
    id: 'industries-we-work-with',
    title: 'Industries We Work With',
    items: [
      {
        name: 'Wearables',
        icon: 'watch',
        image: '/images/industries/cards/wearable.webp',
        description:
          'Develop connected applications for smartwatches, wearable devices, fitness trackers, healthcare devices, and other gadgets.',
        cta: 'Explore Wearables Solutions',
        href: '/wearable-devices-app-development',
      },
      {
        name: 'Fitness',
        icon: 'dumbbell',
        image: '/images/industries/cards/fitness.webp',
        description:
          'Design fitness and wellness applications for workout tracking, memberships, personal training, nutrition, activity tracking, and more.',
        cta: 'Explore Fitness Solutions',
        href: '/fitness-app-development-services',
      },
      {
        name: 'On-Demand',
        icon: 'clock',
        image: '/images/industries/cards/on-demand.webp',
        description:
          'Build on-demand platforms that connect customers with service providers and let them book and pay for services seamlessly.',
        cta: 'Explore On-Demand Solutions',
        href: '/on-demand-app-development',
      },
      {
        name: 'Restaurant',
        icon: 'utensils',
        image: '/images/industries/cards/restaurant.webp',
        description:
          'Digitize restaurant operations with restaurant ordering platforms, management systems, reservation solutions, customer apps, and delivery technologies.',
        cta: 'Explore Restaurant Solutions',
        href: '/restaurant-app-development',
      },
      {
        name: 'Construction',
        icon: 'hardHat',
        image: '/images/industries/cards/construction.webp',
        description:
          'Revamp construction sites with project management platforms, workforce management systems, communication tools, field applications, and digital workflows.',
        cta: 'Explore Construction Solutions',
        href: '/construction-software-development-services',
      },
      {
        name: 'Politics',
        icon: 'landmark',
        image: '/images/industries/cards/politics.webp',
        description:
          'Build technology solutions for political organizations, public engagement, information management, and campaign operations.',
        cta: 'Explore Politics Solutions',
        href: '/political-app-development',
      },
      {
        name: 'EMobility',
        icon: 'ev',
        image: '/images/industries/cards/emobility.webp',
        description:
          'Develop digital solutions for electric mobility, EV charging, fleet management, connected vehicles, and mobility platforms.',
        cta: 'Explore EMobility Solutions',
        href: '/emobility-technology-solutions',
      },
      {
        name: 'Logistics',
        icon: 'truck',
        image: '/images/industries/cards/logistics.webp',
        description:
          'Digitize and optimize logistics operations with fleet management, shipment tracking, delivery platforms, route management, and more.',
        cta: 'Explore Logistics Solutions',
        href: '/logistics-software-development-services',
      },
      {
        name: 'ERP',
        icon: 'briefcase',
        image: '/images/industries/construction/erp-system.webp',
        description:
          'Build custom ERP systems that connect finance, inventory, sales, HR, and operations in one scalable enterprise platform.',
        cta: 'Explore ERP Solutions',
        href: '/erp-software-development',
      },
      {
        name: 'Grocery',
        icon: 'cart',
        image: '/images/industries/grocery/customer-grocery-apps.webp',
        description:
          'Create grocery apps for catalog browsing, orders, delivery scheduling, inventory sync, and customer loyalty experiences.',
        cta: 'Explore Grocery Solutions',
        href: '/grocery-app-development',
      },
      {
        name: 'Agriculture',
        icon: 'sprout',
        image: '/images/industries/cards/agriculture.webp',
        description:
          'Use digital technology to optimize agricultural operations, monitor farms, and manage supplies with connected devices and applications.',
        cta: 'Explore Agriculture Solutions',
        href: '/agriculture-software-development-services',
      },
      {
        name: 'Automotive',
        icon: 'car',
        image: '/images/industries/cards/automotive.webp',
        description:
          'Design connected car apps and platforms for car manufacturers, dealers, fleets, mobility services, and customers.',
        cta: 'Explore Automotive Solutions',
        href: '/automotive-software-development-services',
      },
      {
        name: 'Finance',
        icon: 'wallet',
        image: '/images/industries/cards/finance.webp',
        description:
          'Develop secure financial platforms for financial management, digital banking, business finance, payments, and financial services for customers.',
        cta: 'Explore Finance Solutions',
        href: '/finance',
      },
      {
        name: 'Entertainment',
        icon: 'clapper',
        image: '/images/industries/cards/entertainment.webp',
        description:
          'Build engaging entertainment platforms for digital content, streaming, communities, and audience engagement.',
        cta: 'Explore Entertainment Solutions',
        href: '/entertainment-app-development',
      },
      {
        name: 'Education',
        icon: 'graduation',
        image: '/images/industries/cards/education.webp',
        description:
          'Digitize learning operations with eLearning platforms, educational applications, virtual classrooms, course management systems, and apps.',
        cta: 'Explore Education Solutions',
        href: '/education-app-development',
      },
      {
        name: 'Events',
        icon: 'calendar',
        image: '/images/industries/cards/events.webp',
        description:
          'Design event technology solutions for event discovery, registration, ticketing, scheduling, networking, and attendee management.',
        cta: 'Explore Events Solutions',
        href: '/event-app-development',
      },
      {
        name: 'Manufacturing',
        icon: 'factory',
        image: '/images/industries/cards/manufacturing.webp',
        description:
          'Digitize manufacturing operations with manufacturing management, inventory systems, automation, monitoring platforms, and tools.',
        cta: 'Explore Manufacturing Solutions',
        href: '/manufacturing-it-services',
      },
      {
        name: 'Energy',
        icon: 'zap',
        image: '/images/industries/cards/energy.webp',
        description:
          'Develop digital solutions for energy management, monitoring, and connected systems for renewables, utilities, and more.',
        cta: 'Explore Energy Solutions',
        href: '/energy',
      },
      {
        name: 'Astrology',
        icon: 'sparkles',
        image: '/images/industries/astrology/astrology-app-consulting.webp',
        description:
          'Build astrology apps with personalized readings, horoscopes, consultations, bookings, and engaging spiritual experiences.',
        cta: 'Explore Astrology Solutions',
        href: '/astrology-app-development',
      },
      {
        name: 'Hotel',
        icon: 'building',
        image: '/images/industries/hotel/hotel-app-consulting.webp',
        description:
          'Digitize hotel operations with booking apps, guest experiences, property management workflows, and hospitality platforms.',
        cta: 'Explore Hotel Solutions',
        href: '/hotel-app-development',
      },
      {
        name: 'OTT',
        icon: 'play',
        image: '/images/industries/cards/ott.webp',
        description:
          'Design over-the-top (OTT) platforms with video streaming, content management, subscriptions, personalization, user profiles, and more.',
        cta: 'Explore OTT Solutions',
        href: '/ott-app-development',
      },
      {
        name: 'Food Delivery',
        icon: 'bike',
        image: '/images/industries/cards/food-delivery.webp',
        description:
          'Build food delivery platforms that connect customers with restaurants and manage deliveries effortlessly for both parties.',
        cta: 'Explore Food Delivery Solutions',
        href: '/food-delivery-app-development',
      },
      {
        name: 'Supply Chain',
        icon: 'package',
        image: '/images/industries/cards/supply-chain.webp',
        description:
          'Optimize supply chains with procurement management, inventory management, logistics technology, shipment tracking, and more.',
        cta: 'Explore Supply Chain Solutions',
        href: '/supply-chain-services',
      },
      {
        name: 'Gaming',
        icon: 'gamepad',
        image: '/images/industries/cards/gaming.webp',
        description:
          'Design engaging gaming applications and platforms with immersive, connected gameplay and social features.',
        cta: 'Explore Gaming Solutions',
        href: '/mobile-game-app-development-services',
      },
      {
        name: 'Ecommerce',
        icon: 'cart',
        image: '/images/industries/cards/ecommerce.webp',
        description:
          'Build scalable ecommerce platforms with product discovery, shopping cart, payments, order management, personalization, and more.',
        cta: 'Explore Ecommerce Solutions',
        href: '/ecommerce',
      },
      {
        name: 'Travel',
        icon: 'plane',
        image: '/images/industries/cards/travel.webp',
        description:
          'Design travel applications and platforms for bookings, itineraries, travel discovery, reservations, tourism, and more.',
        cta: 'Explore Travel Solutions',
        href: '/travel-app-development',
      },
      {
        name: 'Real Estate',
        icon: 'building',
        image: '/images/industries/cards/real-estate.webp',
        description:
          'Digitize real estate business operations with property listing platforms, management systems, and customer-facing applications.',
        cta: 'Explore Real Estate Solutions',
        href: '/real-estate-app-development',
      },
      {
        name: 'Taxi Booking',
        icon: 'car',
        image: '/images/industries/taxi/fleetcast-taxi.webp',
        description:
          'Build taxi booking platforms with rider apps, driver apps, dispatch, live tracking, payments, and fleet management.',
        cta: 'Explore Taxi Booking Solutions',
        href: '/taxi-booking-app-development',
      },
      {
        name: 'Marketplace',
        icon: 'store',
        image: '/images/industries/ecommerce/marketplace-development.webp',
        description:
          'Create multi-vendor marketplace platforms with listings, orders, payments, seller tools, and buyer discovery experiences.',
        cta: 'Explore Marketplace Solutions',
        href: '/marketplace-app-development',
      },
      {
        name: 'Social Media',
        icon: 'users',
        image: '/images/industries/cards/social-media.webp',
        description:
          'Design social platforms with profiles, content sharing, communities, messaging, notifications, engagement features, and more.',
        cta: 'Explore Social Media Solutions',
        href: '/social-media-app-development',
      },
      {
        name: 'Aviation',
        icon: 'plane',
        image: '/images/industries/cards/aviation.webp',
        description:
          'Build aviation technology solutions for airlines, airports, passengers, booking systems, operations, and connected travel experiences.',
        cta: 'Explore Aviation Solutions',
        href: '/aviation-software-development-services',
      },
      {
        name: 'CSR',
        icon: 'handHeart',
        image: '/images/industries/cards/csr.webp',
        description:
          'Develop digital platforms for corporate social responsibility programs, community engagement, and volunteer management.',
        cta: 'Explore CSR Solutions',
        href: '/csr-technology-services',
      },
      {
        name: 'Retail',
        icon: 'store',
        image: '/images/industries/cards/retail.webp',
        description:
          'Revamp retail business operations with ecommerce platforms, inventory management tools, loyalty program platforms, and more.',
        cta: 'Explore Retail Solutions',
        href: '/retail-software-development',
      },
      {
        name: 'Telecom',
        icon: 'radio',
        image: '/images/industries/cards/telecom.webp',
        description:
          'Design telecom applications and platforms for managing customers, delivering communication services, subscriptions, and more.',
        cta: 'Explore Telecom Solutions',
        href: '/telecom-software-development',
      },
      {
        name: 'Startup',
        icon: 'rocket',
        image: '/images/industries/cards/startup.webp',
        description:
          'Lift startups from prototype to product with minimum viable product (MVP) development, product design, and technology consulting.',
        cta: 'Explore Startup Solutions',
        href: '/startup-app-development',
      },
      {
        name: 'Healthcare',
        icon: 'heartPulse',
        image: '/images/industries/cards/healthcare.webp',
        description:
          'Develop healthcare technology solutions that digitize the patient experience and optimize healthcare management and operations.',
        cta: 'Explore Healthcare Solutions',
        href: '/healthcare',
      },
      {
        name: 'Dating',
        icon: 'heart',
        image: '/images/industries/dating/dating-app-development-build-dating-platform-540x430.webp',
        description:
          'Build dating platforms with profiles, discovery, matching, messaging, and moderation tools that help people connect safely.',
        cta: 'Explore Dating Solutions',
        href: '/dating-app-development',
      },
      {
        name: 'Telemedicine',
        icon: 'heartPulse',
        image: '/images/industries/telemedicine/ready-to-build-your-telemedicine-solution.webp',
        description:
          'Create telemedicine platforms for virtual consultations, appointments, prescriptions, patient records, and remote care workflows.',
        cta: 'Explore Telemedicine Solutions',
        href: '/telemedicine-app-development',
      },
      {
        name: 'Magazine & Newspaper',
        icon: 'newspaper',
        image: '/images/industries/cards/magazine.webp',
        description:
          'Develop digital publishing platforms that let magazines and newspapers digitize their operations and engage readers.',
        cta: 'Explore Magazine & Newspaper Solutions',
        href: '/magazine-and-newspaper-app-development',
      },
    ],
  },

  technology: {
    title: 'Technology Solutions Across Industries',
    description:
      'Industry expertise becomes more valuable when combined with the right technology. At MyCloudPulse, we bring together design, development, cloud, data, and emerging technologies to create solutions that can adapt as your business grows.',
    listTitle: 'Our technology capabilities include:',
    items: [
      { title: 'Mobile App Development', icon: 'smartphone', description: 'Native and cross-platform applications for iOS and Android.' },
      { title: 'Web Development', icon: 'code', description: 'Responsive websites, web applications, portals, and business platforms.' },
      { title: 'UI/UX Design', icon: 'pen', description: 'User-focused interfaces designed around usability and engagement.' },
      { title: 'AI & Machine Learning', icon: 'brain', description: 'Intelligent features for automation, personalization, prediction, and data analysis.' },
      { title: 'Cloud Solutions', icon: 'cloud', description: 'Scalable cloud infrastructure and application development.' },
      { title: 'IoT Development', icon: 'cpu', description: 'Connected applications and systems for smart devices and real-world environments.' },
      { title: 'API & Backend Development', icon: 'server', description: 'Secure and scalable backend systems and integrations.' },
      { title: 'Ecommerce Development', icon: 'cart', description: 'Digital commerce platforms designed around customer and business requirements.' },
      { title: 'Enterprise Solutions', icon: 'building', description: 'Technology platforms that help organizations manage complex operations.' },
      { title: 'Quality Assurance', icon: 'shieldCheck', description: 'Testing and optimization to deliver reliable digital products.' },
      { title: 'Maintenance & Support', icon: 'git', description: 'Continuous improvements, updates, monitoring, and technical support.' },
    ],
  },

  process: {
    title: 'From Business Idea to Digital Product',
    paragraphs: [
      'Building a successful digital product requires more than development. It requires a clear understanding of the business problem, target users, technology requirements, and long-term objectives.',
      'At MyCloudPulse, we work across the complete product development lifecycle. Our team can help you move from an initial concept to a fully developed and scalable digital solution.',
    ],
    image: '/images/ui-ux-product-prototype.webp',
    imageWidth: 1586,
    imageHeight: 992,
    imageAlt: 'Digital product dashboard designed and developed by MyCloudPulse',
    steps: [
      { title: 'Discover', description: 'We begin by understanding your business, industry, target audience, competitors, and project objectives.' },
      { title: 'Plan', description: 'Our team defines the product scope, features, technology requirements, development roadmap, and implementation strategy.' },
      { title: 'Design', description: 'We create intuitive user experiences and interfaces designed around your customers and business workflows.' },
      { title: 'Develop', description: 'Our developers build the product using suitable technologies, scalable architecture, integrations, and secure development practices.' },
      { title: 'Test', description: 'We test functionality, usability, performance, compatibility, and other critical aspects before launch.' },
      { title: 'Launch & Improve', description: 'After deployment, we continue supporting your product with maintenance, optimization, updates, and new feature development.' },
    ],
  },

  why: {
    title: 'Why Choose MyCloudPulse?',
    paragraphs: [
      'Different industries have different requirements. A solution developed for the healthcare industry cannot be used in ecommerce, logistics, education, or the automotive industry.',
      'MyCloudPulse works to surround solutions around these differences and does not seek to fit businesses into generic technology molds.',
    ],
    image: '/images/about/group.webp',
    imageAlt: 'MyCloudPulse team collaborating on an industry-specific solution',
    items: [
      { title: 'Industry-Focused Approach', icon: 'briefcase', description: 'We consider the peculiarities of your industry, such as specific business processes, customers, business model, and requirements.' },
      { title: 'Scalable Architecture', icon: 'network', description: 'We build applications and platforms that grow according to your needs, adding new users, features, and functions.' },
      { title: 'User-Centric Design', icon: 'users', description: 'Our interfaces are designed to help you achieve the best user experience for your users.' },
      { title: 'Modern Technology', icon: 'sparkles', description: 'We rely on relevant technologies and approaches to build digital products that will suit your current requirements while preparing for future needs.' },
      { title: 'End-to-End Development', icon: 'box', description: 'We also manage products from concept (product discovery) through design (UI/UX design) to development, testing, launch, and support.' },
      { title: 'Flexible Solutions', icon: 'grid', description: 'An MVP, customer-facing application, enterprise platform, or a full digital ecosystem \u2013 we can adapt to your needs.' },
    ],
  },

  future: {
    title: "Helping Businesses Build for What's Next",
    paragraphs: [
      'Digital transformation is no longer a priority for a specific industry or business niche. Companies now leverage technology to find new opportunities, engage their clients and prospects, automate business processes, and digitize operations.',
      'MyCloudPulse can assist you in identifying areas where technology can drive sustainable growth and offer end-to-end solutions that address modern business demands and future-proof your operations. Our experts implement full-cycle development services that feature cutting-edge solutions and approaches to meet competitive demands. We work with startups launching their first product and large corporations that want to scale their digital products and services.',
    ],
    image: '/images/about/hero.webp',
  },

  cta: {
    title: 'Build Your Industry-Specific Solution With MyCloudPulse',
    paragraphs: [
      'Do you have a great idea for a digital product or want to digitize some business processes?',
      'Let\u2019s discuss your industry, goals, target audience, and technology requirements. Our experts will help you define the scope and build a reliable digital solution to delight your clients and fuel your business growth.',
    ],
    button: "Let's Build Your Digital Product",
    note: 'Have a project in mind? Talk to our experts today.',
  },
} as const;
