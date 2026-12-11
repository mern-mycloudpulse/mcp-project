import type { IndustryPageData } from './industryPageTypes';

const stackLogo = '/images/industries/food-delivery/stack/';
const asset = (name: string) => `/images/industries/wearable/${name}`;

export const wearablePage: IndustryPageData = {
  slug: 'wearable-devices-app-development',
  menuLabel: 'Wearables',
  seoTitle: 'Wearable App Development Services',
  seoDescription: 'Custom wearable app development services connecting smartwatches, fitness trackers, supported sensors, mobile apps, cloud systems, and analytics.',
  hero: {
    title: 'Wearable App Development',
    description: 'Our custom wearable app development services connect smartwatches, fitness trackers, and other supported devices with mobile apps and cloud systems, helping your business deliver timely information, useful insights, and simple everyday interactions.',
    cta: 'Discuss Your Wearable App',
    image: asset('ready-to-build-your-wearables-solution.webp'),
    imageAlt: 'Wearable App Development',
  },
  intro: {
    title: 'Build a Connected Wearable Experience with MyCloudPulse',
    description: 'MyCloudPulse develops wearable applications that bring together device integration, intuitive UI/UX design, companion mobile apps, secure APIs, and cloud analytics. Whether you are launching a new connected product or extending an existing application, we build around your users, supported hardware, and business goals.',
    image: asset('build-a-connected-wearable-experience-with-mycloudpulse.webp'),
    imageAlt: 'Build a Connected Wearable Experience with MyCloudPulse',
  },
  servicesCta: {
    eyebrow: 'Ready to build',
    title: 'Ready to Build Your Wearables Solution',
    description: 'Work with our wearable app specialists to design, develop, and launch smartwatch, companion app, and connected device platforms built for scale.',
    buttonLabel: 'Get a Free Quote!',
    image: asset('ready-to-build-your-wearables-solution.webp'),
    imageAlt: 'Ready to Build Your Wearables Solution',
  },
  services: {
    title: 'Wearable App Development Services',
    description: 'We provide end-to-end wearable app development services, from product consulting and device-specific design to development, integration, testing, deployment, and ongoing support.',
    items: [
      { title: 'Custom Wearable App Development', description: 'Build a wearable application around your business needs, target hardware, and user workflows. We develop quick interactions, useful notifications, sensor-driven features, and connected experiences for consumer products and enterprise applications.', image: asset('custom-wearable-app-development.webp'), imageAlt: 'Custom Wearable App Development' },
      { title: 'Wearable App Consulting', description: 'Define your product concept, target users, supported devices, architecture, and priority features. We help decide which functions belong on the wearable and which need a companion application.', image: asset('wearable-app-consulting.webp'), imageAlt: 'Wearable App Consulting' },
      { title: 'Companion Mobile App Development', description: 'Connect your wearable with iOS or Android applications for account management, device setup, detailed analytics, and synchronized user experiences.', image: asset('companion-mobile-app-development.webp'), imageAlt: 'Companion Mobile App Development' },
      { title: 'Device and Sensor Integration', description: 'Integrate supported sensors, Bluetooth connectivity, location services, and device frameworks to capture relevant data and enable reliable communication.', image: asset('device-and-sensor-integration.webp'), imageAlt: 'Device and Sensor Integration' },
      { title: 'Wearable Backend Development', description: 'Build the cloud services, APIs, data processing, device management, and analytics needed to connect your wearable application with a broader digital ecosystem.', image: asset('wearable-backend-development.webp'), imageAlt: 'Wearable Backend Development' },
      { title: 'Wearable App Modernization', description: 'Improve existing wearable applications with updated interfaces, platform compatibility, better performance, refined integrations, and new features aligned with evolving product requirements.', image: asset('wearable-app-modernization.webp'), imageAlt: 'Wearable App Modernization' },
    ],
  },
  solutions: {
    title: 'Wearable Solutions We Build',
    description: 'Our solutions support different device types and connected experiences, including:',
    items: [
      { title: 'Smartwatch Apps', description: 'Quick access to notifications, reminders, activity information, and everyday controls, with standalone functionality where supported.' },
      { title: 'Fitness and Wellness Apps', description: 'Workout tracking, activity goals, progress insights, and synchronization with supported trackers and mobile applications.' },
      { title: 'Healthcare Wearable Apps', description: 'Supported monitoring workflows, reminders, and patient engagement, with privacy and regulatory requirements assessed for each project.' },
      { title: 'Smart Glasses and Industrial Apps', description: 'Guided tasks, remote assistance, navigation, and operational alerts for field service, logistics, and manufacturing.' },
      { title: 'Hearables and Connected Products', description: 'Voice and audio interactions, supported device controls, and applications for sensor-enabled clothing and other connected products.' },
    ],
  },
  customer: {
    title: 'Wearable User App Features',
    description: 'The wearable experience should make essential information and everyday actions easy to access at a glance.',
    image: asset('wearable-user-app-features.webp'),
    imageAlt: 'Wearable User App Features',
    items: [
      { title: 'Accounts and Preferences', description: 'Users can access their profiles, manage relevant preferences, and synchronize settings across supported devices and companion applications.' },
      { title: 'Device Pairing and Synchronization', description: 'Support device setup, connection status, data exchange, and reconnection flows according to the selected hardware and platform capabilities.' },
      { title: 'Activity and Sensor Tracking', description: 'Capture supported activity, motion, and sensor information, then present useful summaries without overwhelming the device’s smaller screen.' },
      { title: 'Notifications and Reminders', description: 'Deliver timely updates, task alerts, and reminders with concise messages and clear actions suited to short wearable interactions.' },
      { title: 'Voice and Quick Controls', description: 'Enable supported voice commands, simple responses, and device controls so users can complete common actions with minimal navigation.' },
    ],
  },
  stakeholders: {
    title: 'Companion Apps and Management Tools',
    description: 'A connected wearable product needs practical tools for users, operational teams, and platform administrators.',
    panels: [
      { id: 'companion', label: 'Companion Mobile App', image: asset('companion-mobile-app.webp'), imageAlt: 'Companion Mobile App', intro: 'Users can manage:', points: ['Account details and preferences', 'Device pairing and setup', 'Notification settings', 'Activity history and trends', 'Goals and progress reports', 'Synchronization status', 'Detailed dashboards'] },
      { id: 'operations', label: 'Enterprise Operations Dashboard', image: asset('enterprise-operations-dashboard.webp'), imageAlt: 'Enterprise Operations Dashboard', intro: 'Operational teams can access:', points: ['Assigned tasks and instructions', 'Supported device status', 'Workforce communication', 'Equipment information', 'Operational alerts', 'Activity and incident reports', 'Workflow progress updates'] },
      { id: 'admin', label: 'Admin Dashboard', image: asset('admin-dashboard.webp'), imageAlt: 'Admin Dashboard', intro: 'The admin platform provides centralized control over:', points: ['Users and access roles', 'Connected devices', 'Application configurations', 'Notification workflows', 'Integration settings', 'Platform analytics', 'Reports and system monitoring'] },
    ],
  },
  features: {
    title: 'Wearable App Features That Matter',
    description: 'We focus on features that make wearable interactions useful while respecting screen size, connectivity, and battery limitations.',
    items: [
      { title: 'Glanceable Interfaces', description: 'Present essential information through readable screens, clear navigation, and brief interactions designed for the selected device.' },
      { title: 'Contextual Notifications', description: 'Deliver relevant reminders and updates based on user preferences, activity, and supported contextual signals.' },
      { title: 'Reliable Synchronization', description: 'Keep wearable, mobile, and cloud information aligned, with connection recovery designed around the product’s operating conditions.' },
      { title: 'Location-Based Features', description: 'Enable supported navigation, activity routes, location sharing, and location-aware alerts according to device capabilities and user permissions.' },
      { title: 'Battery-Aware Performance', description: 'Reduce unnecessary background activity and data transfers while balancing responsiveness, sensor use, and the device’s power limits.' },
      { title: 'Analytics and Reporting', description: 'Turn supported wearable data into trends, progress summaries, and operational reports for users and authorized teams.' },
    ],
  },
  integrations: {
    title: 'Wearable Device and Platform Integrations',
    paragraphs: ['A connected wearable application often needs to exchange information with several devices, platforms, and business systems.', 'MyCloudPulse can integrate wearable applications with:'],
    items: ['Bluetooth Low Energy devices', 'Supported motion and activity sensors', 'GPS and location services', 'Device notification frameworks', 'Companion mobile applications', 'Cloud storage and backend APIs', 'IoT platforms and connected equipment', 'Enterprise business systems', 'Analytics and reporting platforms', 'Supported healthcare data systems'],
    closing: 'We select integrations according to device capabilities, available APIs, user permissions, and the product’s data flows, keeping the wearable experience connected without adding unnecessary complexity.',
  },
  ai: {
    title: 'AI and Analytics for Wearables',
    paragraphs: ['AI can help turn wearable data into relevant insights and more contextual user experiences.', 'Depending on the use case and available data, we can integrate capabilities such as:'],
    items: ['Personalized recommendations', 'Activity classification', 'Trend and pattern analysis', 'Intelligent notifications', 'Conversational interactions', 'Anomaly detection', 'Predictive analytics', 'Contextual information summaries'],
    closing: 'Analytics can provide visibility into activity trends, engagement, device usage, and operational patterns. Features are scoped around available data, processing requirements, and the intended use of the product.',
  },
  security: {
    title: 'Hire Your Developer',
    image: asset('hire-your-developer.webp'),
    imageAlt: 'Hire Your Developer',
    cta: 'Talk to Experts!',
    paragraphs: ['Wearable applications may handle personal information, location, activity, and health-related data. We plan security across the wearable, companion application, APIs, communication channels, and backend infrastructure.', 'Our approach includes secure authentication, role-based access, encrypted communication, protected storage, and security testing. Healthcare-related projects also require assessment of applicable privacy and regulatory requirements.', 'The architecture can scale with your user base, connected devices, data volumes, and integrations while accounting for intermittent connectivity and the resource limits of wearable hardware.'],
  },
  stack: {
    title: 'Technology Stack',
    description: 'We select technologies according to the target hardware, platform capabilities, integrations, performance needs, and maintainability requirements.',
    groups: [
      { label: 'Wearable Platforms', items: [{ name: 'watchOS' }, { name: 'Wear OS' }, { name: 'Device-specific SDKs' }] },
      { label: 'Mobile & Programming', items: [{ name: 'iOS' }, { name: 'Android' }, { name: 'Swift', logo: `${stackLogo}swift.svg` }, { name: 'Kotlin', logo: `${stackLogo}kotlin.svg` }, { name: 'Java', logo: `${stackLogo}java.svg` }, { name: 'JavaScript' }, { name: 'TypeScript' }] },
      { label: 'Connectivity & APIs', items: [{ name: 'Bluetooth Low Energy' }, { name: 'Wi-Fi' }, { name: 'NFC' }, { name: 'REST' }, { name: 'Cloud APIs' }, { name: 'WebSockets' }] },
      { label: 'Data & Cloud', items: [{ name: 'PostgreSQL', logo: `${stackLogo}postgresql.svg` }, { name: 'MySQL', logo: `${stackLogo}mysql.svg` }, { name: 'MongoDB', logo: `${stackLogo}mongodb.svg` }, { name: 'SQLite' }, { name: 'AWS', logo: `${stackLogo}aws.svg` }, { name: 'Microsoft Azure', logo: `${stackLogo}azure.svg` }, { name: 'Google Cloud', logo: `${stackLogo}googlecloud.svg` }, { name: 'Firebase' }] },
    ],
  },
  process: {
    title: 'Our Wearable App Development Process',
    items: [
      { title: 'Strategy and Requirement Analysis', description: 'We define your business goals, target users, supported devices, priority features, integrations, and architecture, validating key hardware assumptions through prototyping where needed.' },
      { title: 'UI/UX Design', description: 'We design readable interfaces and short interaction flows suited to the wearable, with companion screens for detailed information and account management.' },
      { title: 'Development', description: 'Our team builds the wearable application, companion apps, backend services, APIs, dashboards, and integrations required for the agreed product scope.' },
      { title: 'Testing and Quality Assurance', description: 'We test functionality, usability, security, device compatibility, sensor behavior, connectivity recovery, synchronization, responsiveness, and battery consumption on the target hardware.' },
      { title: 'Launch and Deployment', description: 'After validation, we prepare the application for the relevant store, enterprise environment, or distribution channel and support the deployment process.' },
      { title: 'Support and Optimization', description: 'After launch, we provide maintenance, bug fixes, platform compatibility updates, integration improvements, performance optimization, and further feature development as required.' },
    ],
  },
  audiences: {
    title: 'Who Can Use Our Wearable Solutions?',
    description: 'MyCloudPulse develops wearable solutions for:',
    items: ['Healthcare Organizations', 'Fitness and Sports Businesses', 'Consumer Product Companies', 'Manufacturing Enterprises', 'Logistics and Warehousing Teams', 'Retail and Hospitality Businesses', 'Education and Training Providers', 'Startups and Enterprise Teams'],
    closing: 'The solution can be tailored to a consumer wearable, a connected product, or an enterprise workflow, with features and integrations matched to the selected devices and users.',
  },
  why: {
    title: 'Why Choose MyCloudPulse for Wearable App Development?',
    items: [
      { title: 'Business-Focused Development', description: 'We align the product’s features, device choices, and technical decisions with your audience, use case, and business goals.' },
      { title: 'Scalable Architecture', description: 'We plan for growth across users, connected devices, data processing, and integrations as your wearable product evolves.' },
      { title: 'Complete Development Support', description: 'We support discovery, prototyping, UI/UX design, wearable and mobile development, backend integration, testing, deployment, and ongoing maintenance.' },
      { title: 'Device-Specific Experiences', description: 'We design around screen size, available controls, sensor access, connectivity, and battery limits to keep interactions practical and responsive.' },
      { title: 'Custom Solutions', description: 'We tailor the application to your hardware and workflows, whether you are building a new wearable product or extending an existing platform.' },
    ],
  },
  close: {
    eyebrow: "Ready for what's next?",
    title: 'Build Your Wearable App with MyCloudPulse',
    paragraphs: ['Whether you are launching a connected product, extending a mobile application, or improving an enterprise workflow, MyCloudPulse can help you plan and build a wearable solution around your users, devices, and business requirements.'],
    primaryCta: 'Talk to Our Wearable App Experts',
    secondaryCta: 'Discuss Your Project',
    image: asset('build-your-wearable-app-with-mycloudpulse.webp'),
    imageAlt: 'Build Your Wearable App with MyCloudPulse',
  },
  faqs: [
    { q: 'How much does it cost to develop a wearable app?', a: 'The cost depends on supported devices, features, sensor integrations, UI/UX requirements, companion applications, backend systems, and testing needs. A simple smartwatch companion app requires a different scope from a connected platform. We assess your requirements before providing an estimate.' },
    { q: 'How long does wearable app development take?', a: 'The timeline depends on the device ecosystem and product complexity. A focused app with notifications and basic synchronization generally needs less development work than a multi-device solution with companion apps, cloud processing, enterprise integrations, and advanced analytics.' },
    { q: 'Can you develop both wearable and mobile applications?', a: 'Yes. We can develop wearable applications alongside companion iOS or Android apps. Standalone operation depends on the wearable’s hardware, operating system, and connectivity, so we define the appropriate architecture around the functions your product needs.' },
    { q: 'Can wearable apps connect with existing software and devices?', a: 'Yes. We can integrate supported sensors, mobile applications, backend APIs, cloud services, IoT platforms, and enterprise systems. Integration options depend on the selected hardware, available SDKs and APIs, access permissions, and data-handling requirements.' },
    { q: 'Do you provide post-launch support?', a: 'Yes. Support can include bug fixes, operating-system compatibility updates, integration maintenance, security improvements, performance and battery optimization, monitoring, and new features as your wearable product and supported device ecosystem evolve.' },
  ],
};
