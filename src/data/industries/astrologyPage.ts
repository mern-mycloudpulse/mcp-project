import { createStandardIndustryPage } from './createStandardIndustryPage';

const asset = (name: string) => `/images/industries/astrology/${name}`;

export const astrologyPage = createStandardIndustryPage({
  slug: 'astrology-app-development',
  menuLabel: 'Astrology',
  name: 'Astrology',
  heroTitle: 'Astrology App Development Company',
  heroDescription:
    'MyCloudPulse is a top astrology app development company that combines astrologer consultations, birth charts, and daily horoscopes, assisting your business in engaging with the right target audience.',
  heroCta: 'Discuss Your Astrology Project',
  heroHighlights: [
    'Development of custom astrology apps',
    'App solutions for iOS and Android',
    'Video consultations and live astrologer conversations',
    'Customized birth charts and horoscopes',
    'Continuous upkeep and assistance for apps',
  ],
  image: asset('ready-to-build-your-astrology-solution.webp'),
  imageAlt: 'Astrology App Development Company',

  securityTitle: 'Hire Astrologer App Developers',
  securityImage: asset('hire-your-developer.webp'),
  securityImageAlt: 'Hire Astrologer App Developers',
  securityBody: [
    'When considering a good on-demand astrology app development company, MyCloudPulse is a top choice. We offer different developer options, such as hourly rates, monthly contracts, and development teams to match your project needs. Collaborate closely with developers who understand your objectives and provide transparent communication during the project.',
    'We start by understanding your vision and how your customers will use the app. As an astrology & horoscope app development company, we help you select features that align with your budget and launch strategy. You remain engaged with frequent updates and chances to review the work.',
  ],
  securityCta: 'Hire Experts Today!',

  introTitle: 'Get Custom Astrology App Development for Your Business Needs',
  introDescription:
    'You need a skilled team on your side to construct your astrology app development solution in accordance with your vision if you want your users to never choose your rivals. We can tailor every component to fit your business model, whether you need individual consultations or complete birth charts. You choose how your platform operates, and we transform your concepts into a user-friendly app.\n\nIf you are considering astrology and horoscope app development services, ours include continuous maintenance, agile development, and excellent design. We help with consultation bookings, payment methods, and astrologer profiles so every step is straightforward for your users. You can start with the essential features first and then add more as you learn what your users need.',
  introImage: asset('astrology-apps-built-around-readers-and-astrologers.webp'),
  introImageAlt: 'Get Custom Astrology App Development for Your Business Needs',
  context: 'your charts, matching rules, consultations, wallets, and astrologer operations',

  servicesTitle: 'End-to-End Astrology App Development Services',
  servicesDescription:
    'Help your users to locate an astrologer, schedule an appointment, and come back for their following reading. Our astrology app development services unite these daily interactions, providing continuous assistance as your platform expands.',
  services: [
    {
      title: 'Astrology App Consultation',
      description:
        'Get help from our astrology app consultation services to take your business to new heights. Add features such as birth charts, appointment scheduling, and payment options that suit your business goals.',
      image: asset('astrology-app-consulting.webp'),
      imageAlt: 'Astrology App Consultation',
    },
    {
      title: 'Astrology App UI/UX Design',
      description:
        'To build a top-notch astrology app that facilitates the process of checking horoscopes, finding astrologers, and arranging consultations so that users may navigate through screens with attractive visuals and menus.',
      image: asset('astrology-app-design.webp'),
      imageAlt: 'Astrology App UI/UX Design',
    },
    {
      title: 'AI-Powered Astrology App',
      description:
        'Experts can help you integrate AI features that summarize readings, suggest relevant content, and answer questions, letting users navigate your astrology app in the way they prefer.',
      image: asset('ai-features-for-your-astrology-app.webp'),
      imageAlt: 'AI-Powered Astrology App',
    },
    {
      title: 'Android Astrology App Development',
      description:
        'We create Android astrology applications compatible with various devices, providing users with daily horoscopes, real-time consultations, and prompt reminders no matter their location.',
      image: asset('live-consultation-apps.webp'),
      imageAlt: 'Android Astrology App Development',
    },
    {
      title: 'iOS Astrology App Development',
      description:
        'Develop an iOS astrology application for iPhone users featuring straightforward navigation, easy booking, and payment methods that ensure a seamless experience for future consultations.',
      image: asset('matchmaking-astrology-apps.webp'),
      imageAlt: 'iOS Astrology App Development',
    },
  ],
  servicesCta: {
    eyebrow: 'Ready to build',
    title: 'Your Astrology App Idea Deserves a Launch Date',
    description: 'Let’s turn your plan into an app your users look forward to opening.',
    buttonLabel: 'Discuss Your App!',
    image: asset('ready-to-build-your-astrology-solution.webp'),
    imageAlt: 'Your Astrology App Idea Deserves a Launch Date',
  },

  solutionsTitle: 'Astrology App Solutions We Build',
  solutionsDescription:
    'Our astrology app development solutions can help you take your knowledge online and connect with individuals outside your consulting space.',
  solutions: [
    {
      title: 'Live Astrology Consultations App',
      description:
        'Connect users to astrologers through private messages, video chats, and voice calls. The app offers payment and appointment scheduling features.',
    },
    {
      title: 'Astrology and Natal Charts App',
      description:
        'Permit users to look at daily, weekly, or monthly horoscopes in respect to their zodiac signs and generate natal charts using their birth details.',
    },
    {
      title: 'Tarot Card Application',
      description:
        'Provide live tarot sessions, guided card spreads, and readings so that users can choose to engage with a reader or explore readings independently.',
    },
    {
      title: 'Kundli-Compatibility Application',
      description:
        'Help users compare birth charts, obtain compatibility reports, and book consultations with astrologers to address their questions about relationships and marriage.',
    },
    {
      title: 'Numerology App',
      description:
        'Give users a platform to explore name numbers, life path calculations, and numerology analyses, with options to arrange personalized consultations.',
    },
    {
      title: 'Astrology Learning Application',
      description:
        'Bring together lessons, practice quizzes, and live sessions for people who want to learn astrology, spanning topics from zodiac signs to interpreting birth charts.',
    },
  ],

  platformTitle: 'Advanced Astrology App Features to Add',
  platformDescription:
    'If you’re looking to build an AI-powered astrology platform or enhance your current application, here are some features we can incorporate to personalize the readings even further.',
  customerImage: asset('ai-features-for-your-astrology-app.webp'),
  customerImageAlt: 'Advanced Astrology App Features to Add',
  platformFeatures: [
    {
      title: 'Astrology Driven by AI',
      description:
        'AI is used to simplify long readings so users can comprehend them more quickly and revisit them later. Daily horoscope summaries highlight the key topics in plain language.',
    },
    {
      title: 'Astrologer Matching with Intelligence',
      description:
        'In order to find a good fit, users receive astrology recommendations based on the language they select, the subject of their consultation, and previous evaluations.',
    },
    {
      title: 'AI-Powered Chat Support',
      description:
        'While your team deals with more complicated questions, a built-in assistant provides consumers with prompt assistance with simple questions like bookings, payments, and app features.',
    },
    {
      title: 'Customized Content Suggestions',
      description:
        'Every time a user opens your app, readings, information, and articles are displayed according to their preferences and behavior, assisting them in finding pertinent content.',
    },
    {
      title: 'AI-Powered Consultation Summaries',
      description:
        'With the user\'s consent, AI transforms recorded astrology sessions into concise notes. This allows users to revisit important advice and recommended next steps without having to listen to the entire call.',
    },
    {
      title: 'AI Translation of Languages',
      description:
        'Language translation helps astrologers reach a larger audience by enabling consumers to read astrology content and exchange consultation messages in the language of their choice.',
    },
  ],

  toolsTitle: 'Key Features to Have in Astrology App',
  toolsDescription:
    'A good astrology app should be easy to use. Our astrology app includes features that help in seeking advice, enable astrologers to handle sessions, and allow your team to monitor everyday activities.',
  tools: [
    {
      label: 'User Panel',
      intro:
        'Allow users to explore daily horoscopes, generate birth charts, find trusted astrologers, book consultations, and make secure payments from one place.',
      image: asset('user-app.webp'),
      imageAlt: 'User Panel',
      points: [
        'Phone, Email, and Social Login',
        'Birth Details and Profile Management',
        'Astrologer Search and Filters',
        'Daily Horoscope Updates',
        'Birth Chart Generation',
        'Consultation Booking and Scheduling',
        'Live Chat, Voice, and Video Calls',
        'Wallet and Payment Options',
        'Ratings and Reviews',
      ],
    },
    {
      label: 'Astrologer Panel',
      intro:
        'Help astrologers manage their profiles, set consultation rates, schedule appointments, connect with users, and track their earnings without any hassle.',
      image: asset('astrologer-panel.webp'),
      imageAlt: 'Astrologer Panel',
      points: [
        'Registration and Document Verification',
        'Profile and Expertise Management',
        'Consultation Rates and Packages',
        'Availability and Schedule Settings',
        'Booking Requests and Reminders',
        'Live Consultation Tools',
        'Customer Birth Chart Access',
        'Earnings and Payout Tracking',
        'Consultation History and Notes',
      ],
    },
    {
      label: 'Admin Panel',
      intro:
        'Manage your entire astrology platform, from verifying astrologers and monitoring bookings to handling payments, resolving complaints, and tracking business performance.',
      image: asset('admin-panel.webp'),
      imageAlt: 'Admin Panel',
      points: [
        'User Account Management',
        'Astrologer Verification and Approval',
        'Consultation and Booking Monitoring',
        'Commission and Pricing Settings',
        'Payment and Refund Management',
        'Horoscope Content Management',
        'Offers and Promo Code Management',
        'Complaints and Dispute Handling',
        'Revenue and Performance Reports',
      ],
    },
  ],

  stackTitle: 'Tech Stack of an Astrology App',
  stackDescription:
    'Each feature requires appropriate technology to support it. We choose the tech stack for your astrology app based on your business needs, including live consultations, birth chart generation, and payment processing.',
  stack: {
    'Mobile App Development': ['Kotlin', 'Swift', 'Flutter', 'React Native'],
    'Backend Development': ['Node.js', 'Django', 'Laravel', 'FastAPI'],
    'Astrology Calculations': ['Swiss Ephemeris', 'AstrologyAPI', 'Prokerala API', 'Vedic Rishi API'],
    'Live Chat & Video Calls': ['Socket.IO', 'Agora', 'Twilio', 'WebRTC'],
    'Payment Gateways': ['Stripe', 'Razorpay', 'PayPal', 'Cashfree'],
    'Cloud Hosting & Database': ['AWS', 'Google Cloud', 'PostgreSQL', 'MongoDB'],
  },

  featuresTitle: 'Advantages of Developing an Astrology App',
  featuresDescription:
    'When creating an astrology app, features are crucial. Here are some features you may use in your app.',
  features: [
    {
      title: 'Reach a Wider Mobile Audience',
      description:
        'You may reach people in other places who like using their mobile devices to receive astrology readings thanks to your services, which go beyond local meetups.',
    },
    {
      title: 'Encourage Retention',
      description:
        'By offering daily horoscopes, bookmarked readings, and consultation reminders, you can encourage customers to return and make sure your services continue to be a part of their regular app usage.',
    },
    {
      title: 'Create Extra Revenue Streams',
      description:
        'With a single app that offers paid consultations, subscription choices, and special reports, your company can make money from services that customers willingly choose.',
    },
    {
      title: 'Streamline Everyday Tasks',
      description:
        'Bring bookings, astrologer timetables, payments, and consultation records in a single location, allowing your team to reduce the time spent on coordinating appointments and managing everyday administrative duties.',
    },
    {
      title: 'Help Users in Finding the Right Astrologer',
      description:
        'With astrology and horoscope app development, you can display the specialties of each astrologer along with their availability. This simplifies the booking process.',
    },
    {
      title: 'Discover What Appeals to Users',
      description:
        'When launching a new astrology platform, you can track which readings are accessed most frequently. This insight will guide you in determining future additions.',
    },
  ],

  integrations: ['Payments', 'Wallets', 'SMS and email', 'Push notifications', 'Video calling', 'Analytics', 'CMS', 'Identity', 'Calendar', 'Support tools'],
  aiCapabilities: ['Personalized notes', 'Expert matching', 'Question routing', 'Moderation help', 'Offer targeting', 'Session summaries'],
  testDescription: 'We test charts, reports, wallets, live sessions, payouts, and content publishing before release.',

  processTitle: 'Our Astrology App Development Process',
  processSteps: [
    {
      title: 'Understand Your Requirements',
      description:
        'We review your business goals, the audience you want to reach, and the astrology services you plan to offer, allowing us to pinpoint the key features, budget factors, and a clear roadmap for your app.',
    },
    {
      title: 'Design the User Experience',
      description:
        'Our team maps out user journeys and builds the screen layouts, making sure people can easily browse astrologers, read horoscopes, and book consultations right inside your app.',
    },
    {
      title: 'Develop Your Application',
      description:
        'Experts build the user, astrologer, and admin sections of your app, connecting the features needed to manage profiles, bookings, content, and daily interactions across different devices.',
    },
    {
      title: 'Connect Essential Services',
      description:
        'We unite astrology calculation engines, payment gateways, and messaging tools, enabling users to view their charts, pay for sessions, and contact their preferred astrologers effortlessly.',
    },
    {
      title: 'Review All Key Features',
      description:
        'Teams put the app through a full evaluation. They look for technical problems and bugs, fixing them on the spot so your app is ready for users.',
    },
    {
      title: 'Launch and Improve',
      description:
        'Routine updates and bug fixes keep your astrology app running without a hitch. After launch, our team also tracks performance and takes care of any problems that arise.',
    },
  ],

  audiencesTitle: 'Who Can Use Our Astrology Solutions?',
  audiencesDescription:
    'Whether you’re a solo astrologer accepting calls for appointments or a company uniting several specialists, we can assist. Our astrology and horoscope app development solutions provide you with a means to showcase your knowledge online and handle it as your audience expands.',
  audiencesClosing: '',
  audiences: [
    'Independent Astrologers',
    'Astrology Consultation Businesses',
    'Tarot Card Readers',
    'Numerology Experts',
    'Vastu Consultants',
    'Astrology Content Publishers',
    'Astrology Training Institutes',
    'Spiritual Wellness Platforms',
  ],

  closeEyebrow: "Ready for what's next?",
  closeTitle: 'Looking to Hire Astrology App Developers',
  closeDescription:
    'Get help from our experts in building a high-performing astrology app and connecting users with trusted astrologers.',
  closePrimaryCta: 'Discuss Your Requirements!',
  closeImage: asset('your-next-astrology-app-starts-here.webp'),
  closeImageAlt: 'Looking to Hire Astrology App Developers',

  whyTitle: 'Why Choose MyCloudPulse for Astrology App Development?',
  whyItems: [
    {
      title: 'Business-Focused Development',
      description:
        'Ready to make an astrology app? Get help from our experts to build unique solutions that bring your customers back repeatedly.',
    },
    {
      title: 'Architecture Built to Scale',
      description:
        'Our astrology app development team creates an architecture designed to handle additional users, new features, and increasing consultation bookings as your business grows.',
    },
    {
      title: 'Complete Development Support',
      description:
        'Our astrology app services come with complete end-to-end development support. Be it development, design, or launch, we provide it all.',
    },
    {
      title: 'Expert Developers',
      description:
        'If you want to hire experts who can take your business forward with on-demand astrology app development, you can hire our professionals with years of experience and expertise in this niche.',
    },
    {
      title: 'Flexible Hiring Choices',
      description:
        'Pick from hourly assistance, monthly agreements, or a dedicated team. We pair you with developers who fit your project needs, budget, and schedule.',
    },
    {
      title: 'Continuous App Maintenance',
      description:
        'We keep your astrology app up to date after it launches. Our team resolves bugs, tracks performance, and makes enhancements based on how users interact with it.',
    },
  ],

  faqs: [
    {
      q: 'How much does it cost to develop an Astrology app?',
      a: 'Astrology app development can cost somewhere between $5,000 and $130,000+. The cost can increase or decrease depending on the changing requirements.',
    },
    {
      q: 'How long does it take to build an Astrology app?',
      a: 'The timeline to create an astrology app can be somewhere between 2 and 8+ months. This timeline can change as per the features you want to integrate, the complexity of the app, and more.',
    },
    {
      q: 'What does astrology app development mean?',
      a: 'This means creating an astrology app through which users can check horoscopes, study birth charts, and reach out to astrologers for one-on-one consultations.',
    },
    {
      q: 'What features are necessary for an astrology app?',
      a: 'Daily horoscopes, birth charts, compatibility tests, and consultation scheduling are all possible features of an astrology app. Astrologers and users can communicate via video calls, chat, and payment methods.',
    },
    {
      q: 'Is it possible to make money with an astrology app?',
      a: 'Indeed, paid consultations, subscription services, and comprehensive birth chart reports can generate revenue. As an alternative, you might charge for premium services while providing free basic horoscopes.',
    },
  ],
});
