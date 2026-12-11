import { createStandardIndustryPage } from './createStandardIndustryPage';

const asset = (name: string) => `/images/industries/ott/${name}`;
const image = asset('ott-hero-1343x571.webp');

export const ottPage = createStandardIndustryPage({
  slug: 'ott-app-development',
  menuLabel: 'OTT',
  name: 'OTT',
  heroTitle: 'OTT App Development Company',
  heroDescription:
    'Looking to hire a top-notch OTT app development company? MyCloudPulse is a firm to choose for your next solution. We provide custom and AI-powered solutions, helping businesses engage with the right audience at the right time.',
  heroCta: 'Discuss Your OTT Project',
  heroHighlights: [
    'Development of custom OTT apps',
    'AI-driven suggestions for content',
    'On-demand and live streaming video',
    'Apps for iOS, Android, and smart TVs',
    'Adaptable payment and subscription choices',
    'Continuous upkeep and assistance for apps',
  ],
  image,
  imageAlt: 'OTT app streaming platform across connected devices and TV screens',

  securityTitle: 'Hire OTT App Developers',
  securityImage: asset('hire-the-best-ott-app-developers.webp'),
  securityImageAlt: 'Hire OTT App Developers',
  securityBody: [
    'Waiting to turn your idea into an OTT solution? MyCloudPulse is the right pick for you. As a leading OTT platform development company, we can help bring your concepts to market with a high-performing application. Our developers draw on their experience to create OTT apps that make viewing easy for your audience and content management straightforward for your team.',
    'Our OTT & video streaming app development services handle everything from uploading your first video to managing paid subscriptions. We assist you in selecting features according to your content, audience, and budget. Whether you intend to stream live events or offer movies on demand, our team takes care of development, testing, and launch. We also offer ongoing support to resolve issues and add features as your business expands.',
  ],
  securityCta: 'Hire Developers Today',

  introTitle: 'OTT App Development Solutions for your Business',
  introDescription:
    'A platform customized to your audience\'s viewing habits is what your content deserves. Custom OTT apps with capabilities that fit your company model are created by MyCloudPulse. We assist you in determining what should be in your app, from viewer profiles to subscription administration.\n\nAs your content library expands and your audience\'s needs evolve, you can add more features after launching with the most basic ones. With our OTT application development company, you get everything you want to have in your solution. Our experts understand your idea, and then work towards it.',
  introImage: asset('ott-app-development-solutions-built-around-your-content.webp'),
  introImageAlt: 'OTT App Development Solutions for your Business',
  context: 'your catalog, playback quality, viewer profiles, subscriptions, and content operations',
  servicesTitle: 'End-to-End OTT App Development Services',
  servicesDescription:
    'Ready to develop an OTT app that’s a user favorite? Well, we have a wide range of OTT app development services to assist you in launching a platform that attracts users and retains them.',
  services: [
    {
      title: 'OTT App Consultation',
      description:
        'Before you begin developing an OTT app for your company, we assist you in selecting the appropriate features, comprehending your target market, and creating a budget.',
      image: asset('ott-mobile-app-development.webp'),
      imageAlt: 'OTT App Consultation',
    },
    {
      title: 'OTT App Design',
      description:
        'To make it easy for viewers to locate shows, play videos, and manage their accounts, our designers create clean interfaces and straightforward menus.',
      image: asset('android-ott-app-development.webp'),
      imageAlt: 'OTT App Design',
    },
    {
      title: 'Custom OTT App Development',
      description:
        'We create your OTT app with your content and business requirements in mind, making it simple for users to watch their favorite series on compatible devices.',
      image: asset('ios-ott-app-development.webp'),
      imageAlt: 'Custom OTT App Development',
    },
    {
      title: 'AI-Powered OTT App',
      description:
        'With our AI-powered OTT app development, you can help viewers find what they want to watch without having to spend time searching by making show recommendations based on viewing history.',
      image: asset('ai-ott-app-development.webp'),
      imageAlt: 'AI-Powered OTT App',
    },
    {
      title: 'OTT App Testing',
      description:
        'Before your viewers begin using the final version of your app, we examine it for playback glitches, broken buttons, and login mistakes.',
      image: asset('ott-app-design.webp'),
      imageAlt: 'OTT App Testing',
    },
    {
      title: 'OTT App Maintenance',
      description:
        'We update your over-the-top (OTT) app, address issues, and add new features as needed so that your viewers can remain connected as your business expands.',
      image: asset('ott-app-maintenance.webp'),
      imageAlt: 'OTT App Maintenance',
    },
  ],
  solutionsTitle: 'OTT App Solutions We Build',
  solutionsDescription:
    'Whether you want to develop a custom OTT solution or an AI-powered solution, we can offer what you need to bring your streaming online.',
  solutions: [
    {
      title: 'Custom OTT Solutions',
      description:
        'We create an OTT app tailored to your business. You decide what gets shown, how viewers watch, and how they pay for access to your content.',
    },
    {
      title: 'OTT Solutions Powered by AI',
      description:
        'We develop apps that recommend movies and shows according to what people watch. This makes it easy for your viewers to find something they enjoy without much searching.',
    },
    {
      title: 'Live Streaming Solutions',
      description:
        'Do you want to broadcast a match, concert, or class live? We create apps where people can watch events as they happen and chat with other viewers.',
    },
    {
      title: 'Video-On-Demand Solutions',
      description:
        'We develop apps where you can upload movies, shows, or lessons. Your viewers can pick what they want to watch and play it anytime later.',
    },
    {
      title: 'Smart TV Solutions',
      description:
        'We create apps that allow people to watch your content on their televisions. Using their remote, they can find shows and begin watching with ease.',
    },
    {
      title: 'Mobile OTT Solutions',
      description:
        'We create apps so that people can watch your videos on their phones. They can save shows, download videos, and watch them wherever they go.',
    },
  ],
  platformTitle: 'Advanced OTT App Features to Add',
  platformDescription:
    'Help viewers discover shows they like and reduce the time they spend searching. Our OTT app development solutions come with AI features that simplify watching and managing content.',
  customerImage: asset('ai-features-for-your-ott-app.webp'),
  customerImageAlt: 'Advanced OTT App Features to Add',
  platformFeatures: [
    {
      title: 'Content Recommendations',
      description:
        'Recommend movies and shows based on what viewers regularly watch, like, and choose to skip. This helps viewers pick their next watch more quickly and gives lesser-known titles a chance to reach people who might enjoy them.',
    },
    {
      title: 'Voice Search',
      description:
        'Let viewers locate movies or shows by speaking rather than typing names into search boxes. Users can ask for a title, actor, or genre, which makes it easier to find something when using a phone or television remote.',
    },
    {
      title: 'Automatic Subtitles',
      description:
        'Create subtitles for videos so viewers can follow conversations when they watch with low sound. They also help people follow dialogue in noisy places, while your team can review and correct the text before the subtitles are made available.',
    },
    {
      title: 'Personalized Home Screen',
      description:
        'Display a different home screen to each viewer based on their interests and the content they have watched before. Bring relevant titles closer to the top so viewers can quickly spot something interesting whenever they open your app to watch.',
    },
    {
      title: 'Video Quality Adjustment',
      description:
        'Adjust video quality according to internet speed to reduce buffering and keep videos playing smoothly. It helps viewers keep watching when their connection changes, especially while travelling or sharing their internet connection with other people at home.',
    },
    {
      title: 'Automatic Tagging of Content',
      description:
        'Apply tags to videos you upload so your team can keep content organized and viewers can locate it. This lets your team cut down on manually sorting videos, while viewers can find related content through better categories and searches.',
    },
  ],
  toolsTitle: 'Key Features to Have in an OTT App',
  toolsDescription:
    'Viewers require a simple way to discover and watch content. Your team requires tools for uploading videos and managing the business.',
  tools: [
    {
      label: 'Viewer Panel',
      intro: 'Give viewers everything they need to find their favorite movies and shows, manage subscriptions, and enjoy watching content without interruptions.',
      image: asset('viewer-app.webp'),
      imageAlt: 'Viewer Panel',
      points: [
        'Simple sign-up and login',
        'Search for movies and shows',
        'Categories and search filters',
        'Video player with playback controls',
        'Watchlist and favorites',
        'Continue watching',
        'Offline video downloads',
        'Managing subscriptions and payments',
        'Multiple viewer profiles',
      ],
    },
    {
      label: 'Content Partner Panel',
      intro: 'Help content partners upload videos, manage their content, track viewer engagement, and monitor earnings from one place.',
      image: asset('content-operations-panel.webp'),
      imageAlt: 'Content Partner Panel',
      points: [
        'Content partner signup and login',
        'Video upload and management',
        'Titles, descriptions, and categories',
        'Thumbnail and trailer uploads',
        'Subtitle and audio uploads',
        'Scheduling of content releases',
        'View counts and watch time',
        'Tracking of earnings and payouts',
        'Status of content approval',
      ],
    },
    {
      label: 'Admin Panel',
      intro: 'Manage your entire OTT platform, from approving content and handling payments to tracking performance and resolving customer issues.',
      image: asset('admin-panel.webp'),
      imageAlt: 'Admin Panel',
      points: [
        'Managing viewer accounts',
        'Managing content partners',
        'Review and approval of content',
        'Managing subscription plans',
        'Managing payments and refunds',
        'Managing the homepage and categories',
        'Offers and discount codes',
        'Reports on revenue and viewership',
        'Managing customer support',
      ],
    },
  ],
  stackTitle: 'Tech Stack of an OTT App',
  stackDescription:
    'As an OTT platform development company, we pick technologies depending on your app\'s features and the devices your viewers use. Below are a few technologies we work with.',
  stack: {
    'Mobile App Development': ['Swift', 'Kotlin', 'Flutter', 'React Native'],
    'Backend Development': ['Node.js', 'Python', 'Java', '.NET'],
    'Cloud Hosting': ['AWS', 'Google Cloud', 'Microsoft Azure', 'AWS S3', 'CloudFront'],
    'Video Processing': ['FFmpeg', 'HLS', 'MPEG-DASH'],
    'Video Streaming': ['HLS', 'MPEG-DASH', 'WebRTC'],
    'Security and Delivery': ['JWT', 'HTTPS', 'Docker', 'Kubernetes'],
  },
  featuresTitle: 'Benefits of Creating an OTT App',
  featuresDescription:
    'Our OTT platform development lets you deliver your videos straight to viewers. Viewers can watch your content at any time, while you choose what to offer and how to earn.',
  features: [
    {
      title: 'Make Money From Your Content',
      description:
        'You can earn via monthly subscriptions, paid videos, or advertisements. This provides your business with multiple ways to generate revenue from the content you share.',
    },
    {
      title: 'Grow Your Audience',
      description:
        'Viewers can watch your videos from various locations. This helps you reach a larger audience without opening offices or launching a television channel.',
    },
    {
      title: 'Stay In Control Of Your Platform',
      description:
        'You choose which videos to upload, when to release them, and how much to charge. Your team can handle everything through a single admin panel.',
    },
    {
      title: 'Keep Viewers Coming Back',
      description:
        'Viewers can save shows and pick up where they left off later. Adding new episodes gives them a reason to open your app and watch again.',
    },
    {
      title: 'Discover What Captivates Viewers',
      description:
        'You can track which shows audiences complete and where they lose interest. This insight aids in determining what to promote and which series merit another season.',
    },
    {
      title: 'Incorporate Sponsors Into Your Programs',
      description:
        'You can offer brands sponsored episodes or branded collections. This gives sponsors a place to reach viewers interested in the topics your shows cover.',
    },
  ],
  integrations: ['CDNs', 'Payment providers', 'DRM services', 'Encoding pipelines', 'Analytics platforms', 'Ad networks', 'Identity providers', 'Push notifications', 'Smart TV SDKs', 'Customer support tools'],
  aiCapabilities: ['Title recommendations', 'Personalized home rows', 'Audience segmentation', 'Watch-behavior summaries', 'Content performance scoring', 'Churn risk signals', 'Search assistance', 'Moderation queue help'],
  testDescription:
    'We test sign-up, profiles, search, playback, resume, downloads, subscriptions, live events, and publishing, along with usability, permissions, performance, and integrations before release.',
  processTitle: 'Our OTT App Development Process',
  processSteps: [
    {
      title: 'Get clear on what you need',
      description:
        'Our experts talk about what you want to show, who will watch it, and how you plan to make money. After that, we settle on the features and the budget.',
    },
    {
      title: 'Map out the app',
      description:
        'We make a list of the screens and features your app needs. You get a clear plan that shows what we will build and how long it will take.',
    },
    {
      title: 'Create the screens',
      description:
        'We design how your app will look and how it will work. You can look over how viewers will find shows, play videos, and pay for subscriptions.',
    },
    {
      title: 'Develop the app',
      description:
        'Our developers build the app and link its features together. We add video playback, payments, and the tools your team needs to upload and manage content.',
    },
    {
      title: 'Evaluate the application',
      description:
        'We ensure that videos play seamlessly across various devices and internet speeds. Additionally, we assess the processes for sign-ups, payments, and content uploads prior to the app\'s launch.',
    },
    {
      title: 'Launch the app',
      description:
        'We submit your application to the selected app stores and verify that all functionalities operate correctly. After launch, we monitor playback and fix any issues viewers report.',
    },
  ],
  audiencesTitle: 'Who Can Use Our OTT Solutions?',
  audiencesDescription:
    'We create OTT solutions for businesses and creators who want to share videos, stream events, teach audiences, or make money from their own content.',
  audiencesClosing: '',
  audiences: [
    'Film production firms',
    'TV networks',
    'Creators who make content on their own',
    'Schools and coaching institutes',
    'Sports organizations',
    'Fitness trainers',
    'Event organizers',
    'Religious organizations',
  ],
  closeEyebrow: 'Ready for What’s Next?',
  closeTitle: 'Give Your Content a Screen of Its Own',
  closeDescription:
    'Reach viewers with our OTT platform development services.',
  closePrimaryCta: 'Let’s Build Your App',
  closeImage: asset('your-next-streaming-app-starts-here-cta-2.webp'),
  closeImageAlt: 'Give Your Content a Screen of Its Own',
  whyTitle: 'Why Choose MyCloudPulse for OTT App Development?',
  whyItems: [
    {
      title: 'Simple for your viewers',
      description:
        'Your viewers should be able to find shows without any confusion. We create clear screens that make it easy to search, pick, and watch content right from the first visit.',
    },
    {
      title: 'Features that suit your business',
      description:
        'Pick only the features your business actually needs. Our team helps you decide what to build first and what can wait until your audience grows.',
    },
    {
      title: 'See where your project stands',
      description:
        'Keep up to date as your app takes shape. We share progress, explain what comes next, and ask for your feedback before we move ahead with development.',
    },
    {
      title: 'Less work for your team',
      description:
        'Adding a new show should take just minutes. We build simple tools, so your team can add videos, change prices, and manage subscriptions more easily.',
    },
    {
      title: 'Checks before your viewers start watching',
      description:
        'Before launch, we test video playback, payments, and app performance on different devices. This lets us find problems before your viewers begin using it.',
    },
    {
      title: 'Support after your app goes live',
      description:
        'Launch day is only the start. Our team helps solve technical problems, update your app, and add new features as your business needs change.',
    },
  ],
  faqs: [
    {
      q: 'What is the cost of OTT app development?',
      a: 'OTT app development can cost from $5,000 to $120,000+. This cost can increase or decrease if your requirements are customized or changed.',
    },
    {
      q: 'How do OTT apps make money?',
      a: 'There are several ways an OTT app makes money such as subscriptions, In-App purchase, Freemium and many more.',
    },
    {
      q: 'How to choose the right on-demand OTT app development company?',
      a: 'Look at the company\'s earlier OTT projects, what clients say about them, and their experience with streaming. Before you choose a development partner, ask about pricing, delivery timelines, and support.',
    },
    {
      q: 'What is an ideal timeline for OTT app development?',
      a: 'Usually, it takes about some weeks to some months. But, on average, you can consider 2 to 7+ months, depending on the changing requirements, features you add, design preferences, and more.',
    },
    {
      q: 'Could you add live streaming to my OTT app?',
      a: 'Yes, we can add live streaming, which lets viewers watch events as they happen. The features may include live chat, scheduled streams, and replay options.',
    },
  ],
});
