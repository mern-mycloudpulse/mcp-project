/** Portfolio solutions — content migrated from Portfolio_html */
export type PortfolioCategory = 'delivery' | 'transport' | 'services' | 'healthcare' | 'commerce';

export type PortfolioProduct = {
  slug: string;
  category: PortfolioCategory;
  shortTitle: string;
  keywords: string[];
  title: string;
  description: string;
  badge: string;
  image: string;
  icon: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroLead: string;
};

export const PORTFOLIO_CATEGORY_TONE: Record<PortfolioCategory, string> = {
  delivery: 'tone-delivery',
  transport: 'tone-transport',
  services: 'tone-services',
  healthcare: 'tone-healthcare',
  commerce: 'tone-commerce',
};

export const PORTFOLIO_FILTERS: { id: 'all' | PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'transport', label: 'Transport' },
  { id: 'services', label: 'Services' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'commerce', label: 'Commerce' },
];

export const portfolioStats = [
  { value: '12+', label: 'Solution Verticals' },
  { value: '18+', label: 'Years Experience' },
  { value: '300+', label: 'Projects Delivered' },
  { value: '27+', label: 'Countries Served' },
];

export const portfolioWhy = [
  { title: '3 Mobile Apps', text: 'Customer, vendor & delivery apps for Android and iOS.' },
  { title: 'Responsive Website', text: 'SEO-friendly web ordering with payments and tracking.' },
  { title: 'Admin Panel', text: 'Dashboard, orders, vendors, payments, analytics & more.' },
  { title: 'White Label Ready', text: 'Brand, configure, and launch under your own identity.' },
];

export const portfolioShared = {
  overview: [
    { title: 'What It Is', text: 'A ready-to-launch food delivery ecosystem with native apps, web ordering, and centralized operations control.' },
    { title: 'Who It’s For', text: 'Startups, restaurant chains, aggregators, and enterprises seeking a white-label alternative to build their brand.' },
    { title: 'Business Benefits', text: 'Faster go-to-market, lower build cost, automation-ready workflows, and real-time visibility across every order.' },
    { title: 'Why Choose It', text: 'Proven modules, scalable cloud architecture, and MyCloudPulse’s 18+ years of delivery expertise behind every launch.' },
  ],
  packages: [
    {
      id: 'pane-customer',
      label: 'Customer App',
      title: 'Customer Mobile App',
      text: 'Native Android & iOS apps that let customers browse menus, place orders, track deliveries, and pay securely.',
      bullets: ['Android & iOS builds ready for store publishing', 'Menu browsing, search, filters & favorites', 'Cart, coupons, wallet & multiple payment gateways', 'Live order tracking & push notifications', 'Ratings, reviews, referrals & loyalty'],
    },
    {
      id: 'pane-vendor',
      label: 'Vendor App',
      title: 'Vendor / Restaurant App',
      text: 'Empower restaurants and stores to manage menus, accept orders, and track fulfillment in real time.',
      bullets: ['Android & iOS vendor applications', 'Store & menu management', 'Instant order accept / reject workflows', 'Inventory & availability controls', 'Earnings, settlements & performance insights'],
    },
    {
      id: 'pane-delivery',
      label: 'Delivery App',
      title: 'Delivery Partner App',
      text: 'Purpose-built for riders with live navigation, assignment management, and proof-of-delivery tools.',
      bullets: ['Android & iOS rider applications', 'Live tracking & optimized routing support', 'Order assignment & status updates', 'Earnings & trip history', 'In-app chat & delivery confirmation'],
    },
    {
      id: 'pane-website',
      label: 'Website',
      title: 'Responsive Customer Website',
      text: 'A conversion-focused web ordering experience that works seamlessly on desktop, tablet, and mobile browsers.',
      bullets: ['SEO-friendly customer website', 'Online booking & checkout system', 'Payment gateway integration', 'Real-time order tracking', 'Fully responsive across devices'],
    },
    {
      id: 'pane-admin',
      label: 'Admin Panel',
      title: 'Admin Panel Modules',
      text: 'Centralized control for users, vendors, orders, payments, and growth—already built and ready to showcase.',
      bullets: ['Dashboard & KPI overview', 'User, vendor & rider management', 'Order management & dispatch controls', 'Payments, settlements & refunds', 'Coupons, notifications & CMS settings', 'Reports & analytics'],
    },
  ],
  features: [
    { title: 'Live Tracking', text: 'Real-time map tracking for customers, vendors, and riders.', icon: 'geo-alt' },
    { title: 'Push Notifications', text: 'Instant alerts for orders, offers, and delivery updates.', icon: 'phone-vibrate' },
    { title: 'Wallet System', text: 'In-app wallet for faster checkout and refunds.', icon: 'wallet2' },
    { title: 'Coupons & Offers', text: 'Promo codes, discounts, and campaign management.', icon: 'percent' },
    { title: 'Ratings & Reviews', text: 'Collect feedback on restaurants, riders, and orders.', icon: 'star' },
    { title: 'Referral System', text: 'Grow organically with invite-and-earn programs.', icon: 'gift' },
    { title: 'Loyalty Program', text: 'Reward repeat customers with points and perks.', icon: 'award' },
    { title: 'OTP Login', text: 'Secure, passwordless authentication via OTP.', icon: 'shield-lock' },
    { title: 'Multiple Payment Gateways', text: 'Cards, UPI, wallets, and COD-ready integrations.', icon: 'credit-card-2-front' },
    { title: 'Multi-language Support', text: 'Serve global audiences in their preferred language.', icon: 'translate' },
    { title: 'Multi-currency Support', text: 'Price and settle in local currencies worldwide.', icon: 'currency-exchange' },
    { title: 'Reports & Analytics', text: 'Actionable dashboards for sales and operations.', icon: 'graph-up' },
    { title: 'Inventory Management', text: 'Track stock, availability, and menu items.', icon: 'box' },
    { title: 'CRM Integration', text: 'Connect customer data with your CRM stack.', icon: 'person-lines-fill' },
    { title: 'Invoice Generation', text: 'Automated invoices for orders and settlements.', icon: 'receipt' },
    { title: 'In-app Chat', text: 'Direct messaging between stakeholders.', icon: 'chat-dots' },
    { title: 'Notification System', text: 'Email, SMS, and push orchestration.', icon: 'broadcast' },
    { title: 'Geo-fencing', text: 'Define serviceable zones and delivery radii.', icon: 'bounding-box-circles' },
    { title: 'Scheduling System', text: 'Schedule orders and delivery time slots.', icon: 'calendar-check' },
  ],
  steps: [
    { title: 'Customer Places Order', text: 'Customer browses restaurants, customizes items, applies offers, and checks out via app or website.' },
    { title: 'Vendor Accepts', text: 'Restaurant receives the order instantly, confirms availability, and starts preparation.' },
    { title: 'Delivery Assigned', text: 'A nearby rider is assigned automatically or manually based on your dispatch rules.' },
    { title: 'Live Tracking', text: 'Customer and admin monitor pickup and drop-off with real-time location updates.' },
    { title: 'Order Delivered', text: 'Rider completes delivery with confirmation; customer can rate the experience.' },
    { title: 'Admin Monitoring', text: 'Operations team oversees SLAs, settlements, disputes, and performance analytics.' },
  ],
  benefits: [
    { title: 'Increase Revenue', text: 'Unlock new order channels and upsell with offers, wallets, and loyalty.' },
    { title: 'Faster Operations', text: 'Streamline accept, assign, and deliver cycles with automation-ready flows.' },
    { title: 'Automation', text: 'Reduce manual work across dispatch, notifications, and settlements.' },
    { title: 'Better CX', text: 'Delight customers with tracking, chat, and consistent order updates.' },
    { title: 'Real-time Monitoring', text: 'Watch live order health, rider status, and SLA risks from one panel.' },
    { title: 'Business Growth', text: 'Expand cities, vendors, and verticals without rebuilding core systems.' },
    { title: 'Scalable Solution', text: 'Architecture designed to grow with demand and multi-vendor complexity.' },
    { title: 'Cloud Based', text: 'Secure, reliable cloud hosting with flexible deployment options.' },
  ],
  faqs: [
    { q: 'What is included in the Food Delivery on-demand package?', a: 'Customer, vendor, and delivery mobile apps (Android & iOS), a responsive customer website, and a full admin panel with modules for users, vendors, orders, payments, reports, analytics, coupons, notifications, and settings.' },
    { q: 'Can the solution be white-labeled with our brand?', a: 'Yes. Logos, colors, app names, store listings, and domain branding can be customized so the product launches under your brand identity.' },
    { q: 'How long does it take to launch?', a: 'Timelines depend on branding, payment/SMS integrations, and customization scope. Many clients start with a demo and move to a phased go-live after configuration and UAT.' },
    { q: 'Do you support multi-vendor and multi-city setups?', a: 'Yes. The admin panel supports vendor onboarding, city/zone configuration, geo-fencing, and operational controls suitable for multi-vendor marketplaces.' },
    { q: 'Which payment gateways are supported?', a: 'The platform is designed for multiple payment gateway integrations (cards, UPI, wallets, COD where applicable). Final gateways are confirmed during discovery based on your target markets.' },
    { q: 'Is source code or ownership transferable?', a: 'Licensing and ownership terms depend on the commercial package you select. Our sales team will outline options clearly in your proposal.' },
    { q: 'Can this template be reused for grocery, pharmacy, or taxi?', a: 'Absolutely. This page is a master template—swap the solution name, screenshots, videos, features, and copy while keeping the same layout and MyCloudPulse branding.' },
    { q: 'Do you provide post-launch support?', a: 'Yes. MyCloudPulse offers flexible engagement models including managed teams, staff augmentation, and ongoing support retainers.' },
    { q: 'How do I request a demo or quote?', a: 'Use the enquiry form below, email sales@mycloudpulse.com, or call +91-8905817413. We typically respond within 24 hours.' },
  ],
} as const;

export const portfolioProducts: PortfolioProduct[] = [
  {
    slug: 'pharmacy-delivery',
    category: 'healthcare',
    shortTitle: 'Pharmacy Delivery',
    title: 'Pharmacy Delivery App',
    description: 'Prescription uploads, medicine ordering, store management & doorstep delivery tracking.',
    badge: 'White Label',
    image: 'https://placehold.co/640x400/077ac7/ffffff?text=Pharmacy+Delivery',
    icon: 'capsule',
    seoTitle: 'Pharmacy Delivery App Development | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Launch a white-label Pharmacy Delivery platform with customer, vendor & delivery apps, responsive website, and powerful admin panel. Request a demo from MyCloudPulse.',
    heroHeadline: 'Launch Your Own Pharmacy Delivery Platform Faster',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand and scale for your pharmacy delivery market.',
    keywords: ['medicine', 'drugs', 'prescription'],
    tags: ['OTP Login', 'Geo-fencing', 'Reports'],
  },
  {
    slug: 'courier-delivery',
    category: 'delivery',
    shortTitle: 'Courier Delivery',
    title: 'Courier Delivery App',
    description: 'Parcel booking, real-time updates, delivery management & proof-of-delivery workflows.',
    badge: 'White Label',
    image: 'https://placehold.co/640x400/6b21ef/ffffff?text=Courier+Delivery',
    icon: 'truck',
    seoTitle: 'Courier Delivery App Development | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Launch a white-label Courier Delivery platform with customer, vendor & delivery apps, responsive website, and powerful admin panel. Request a demo from MyCloudPulse.',
    heroHeadline: 'Launch Your Own Courier Delivery Platform Faster',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand and scale for your courier delivery market.',
    keywords: ['parcel', 'logistics', 'shipping'],
    tags: ['Tracking', 'Dispatch', 'Analytics'],
  },
  {
    slug: 'laundry-app',
    category: 'services',
    shortTitle: 'Laundry',
    title: 'Laundry App',
    description: 'Pickup & delivery scheduling, service catalog, order tracking & subscription plans.',
    badge: 'White Label',
    image: 'https://placehold.co/640x400/04d9ff/0e1929?text=Laundry+App',
    icon: 'droplet',
    seoTitle: 'Laundry App Development | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Launch a white-label Laundry platform with customer, vendor & delivery apps, responsive website, and powerful admin panel. Request a demo from MyCloudPulse.',
    heroHeadline: 'Launch Your Own Laundry Platform Faster',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand and scale for your laundry market.',
    keywords: ['wash', 'dry', 'clean', 'clothes'],
    tags: ['Scheduling', 'Pickup', 'Payments'],
  },
  {
    slug: 'home-services',
    category: 'services',
    shortTitle: 'Home Services',
    title: 'Home Services App',
    description: 'Book technicians, view profiles, track service visits & process payments seamlessly.',
    badge: 'White Label',
    image: 'https://placehold.co/640x400/2e2ed1/ffffff?text=Home+Services',
    icon: 'tools',
    seoTitle: 'Home Services App Development | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Launch a white-label Home Services platform with customer, vendor & delivery apps, responsive website, and powerful admin panel. Request a demo from MyCloudPulse.',
    heroHeadline: 'Launch Your Own Home Services Platform Faster',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand and scale for your home services market.',
    keywords: ['handyman', 'plumber', 'electrician', 'repair'],
    tags: ['Booking', 'Technician App', 'Reviews'],
  },
  {
    slug: 'salon-booking',
    category: 'services',
    shortTitle: 'Salon',
    title: 'Salon Booking App',
    description: 'Salon discovery, stylist booking, slot management & in-app payments for beauty services.',
    badge: 'White Label',
    image: 'https://placehold.co/640x400/fe0058/ffffff?text=Salon+Booking',
    icon: 'scissors',
    seoTitle: 'Salon App Development | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Launch a white-label Salon platform with customer, vendor & delivery apps, responsive website, and powerful admin panel. Request a demo from MyCloudPulse.',
    heroHeadline: 'Launch Your Own Salon Platform Faster',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand and scale for your salon market.',
    keywords: ['beauty', 'spa', 'haircut', 'appointment'],
    tags: ['Appointments', 'Staff App', 'Loyalty'],
  },
  {
    slug: 'doctor-booking',
    category: 'healthcare',
    shortTitle: 'Doctor Booking',
    title: 'Doctor Booking App',
    description: 'Find doctors, book appointments, video consultations & prescription management.',
    badge: 'White Label',
    image: 'https://placehold.co/640x400/27c200/ffffff?text=Doctor+Booking',
    icon: 'heart-pulse',
    seoTitle: 'Doctor Booking App Development | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Launch a white-label Doctor Booking platform with customer, vendor & delivery apps, responsive website, and powerful admin panel. Request a demo from MyCloudPulse.',
    heroHeadline: 'Launch Your Own Doctor Booking Platform Faster',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand and scale for your doctor booking market.',
    keywords: ['telemedicine', 'clinic', 'appointment', 'health'],
    tags: ['Telemedicine', 'Scheduling', 'EMR Ready'],
  },
  {
    slug: 'rental-app',
    category: 'services',
    shortTitle: 'Rental',
    title: 'Rental App',
    description: 'List assets, manage bookings, availability calendars & secure rental payments.',
    badge: 'White Label',
    image: 'https://placehold.co/640x400/4d4cfe/ffffff?text=Rental+App',
    icon: 'key',
    seoTitle: 'Rental App Development | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Launch a white-label Rental platform with customer, vendor & delivery apps, responsive website, and powerful admin panel. Request a demo from MyCloudPulse.',
    heroHeadline: 'Launch Your Own Rental Platform Faster',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand and scale for your rental market.',
    keywords: ['car', 'bike', 'property', 'rent', 'lease'],
    tags: ['Listings', 'Calendar', 'Contracts'],
  },
  {
    slug: 'ecommerce-marketplace',
    category: 'commerce',
    shortTitle: 'Ecommerce Marketplace',
    title: 'Ecommerce Marketplace',
    description: 'Multi-vendor marketplace with product listing, order management & secure checkout.',
    badge: 'White Label',
    image: 'https://placehold.co/640x400/ff9b26/ffffff?text=Ecommerce',
    icon: 'bag',
    seoTitle: 'Ecommerce Marketplace App Development | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Launch a white-label Ecommerce Marketplace platform with customer, vendor & delivery apps, responsive website, and powerful admin panel. Request a demo from MyCloudPulse.',
    heroHeadline: 'Launch Your Own Ecommerce Marketplace Platform Faster',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand and scale for your ecommerce marketplace market.',
    keywords: ['multi', 'vendor', 'shop', 'store', 'marketplace'],
    tags: ['Multi-vendor', 'Catalog', 'Payments'],
  },
  {
    slug: 'pet-care',
    category: 'services',
    shortTitle: 'Pet Care',
    title: 'Pet Care App',
    description: 'Book grooming, walking, vet visits & pet supplies with provider management tools.',
    badge: 'White Label',
    image: 'https://placehold.co/640x400/7c65a1/ffffff?text=Pet+Care',
    icon: 'paw',
    seoTitle: 'Pet Care App Development | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Launch a white-label Pet Care platform with customer, vendor & delivery apps, responsive website, and powerful admin panel. Request a demo from MyCloudPulse.',
    heroHeadline: 'Launch Your Own Pet Care Platform Faster',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand and scale for your pet care market.',
    keywords: ['pet', 'grooming', 'vet', 'walking'],
    tags: ['Booking', 'Provider App', 'Chat'],
  },
  {
    slug: 'product-template',
    category: 'commerce',
    shortTitle: 'Product Template',
    title: 'Product Template',
    description: 'Master white-label on-demand template with apps, website, and admin panel—ready to brand for any vertical.',
    badge: 'Template',
    image: 'https://placehold.co/640x400/2563eb/ffffff?text=Product+Template',
    icon: 'grid',
    seoTitle: 'Product Template | On-Demand Solutions | MyCloudPulse',
    seoDescription: 'Explore the MyCloudPulse white-label on-demand product template with mobile apps, website, and admin panel.',
    heroHeadline: 'White-Label On-Demand Product Template',
    heroLead: 'A complete white-label on-demand stack—customer, vendor & delivery apps, SEO-ready website, and a full admin panel—ready to brand for any vertical.',
    keywords: ['template', 'white', 'label', 'on-demand'],
    tags: ['Template', 'White Label', 'Admin Panel'],
  },
];

export function getPortfolioProduct(slug: string) {
  return portfolioProducts.find((p) => p.slug === slug);
}

export function getPortfolioOverview(shortTitle: string) {
  const name = shortTitle.toLowerCase();
  return portfolioShared.overview.map((item) => ({
    ...item,
    text: item.text
      .replace(/food delivery/gi, name)
      .replace(/restaurants/gi, 'providers')
      .replace(/restaurant chains/gi, 'businesses'),
  }));
}

export function getPortfolioFaqs(shortTitle: string) {
  return portfolioShared.faqs.map((item) => ({
    q: item.q.replace(/Food Delivery/g, shortTitle),
    a: item.a,
  }));
}
