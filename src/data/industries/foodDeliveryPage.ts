import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/food-delivery/${name}`;
const image = asset('food-delivery-app-development-hero-background-1343x571.webp');

const serviceImages = {
  custom: asset('food-delivery-app-custom-development.webp'),
  restaurant: asset('restaurant-app-development.webp'),
  marketplace: asset('multi-vendor-food-marketplace-development.webp'),
  posIntegration: asset('restaurant-pos-integration-food-delivery.webp'),
  appDesign: asset('food-delivery-app-ui-ux-design.webp'),
  foodOrdering: asset('cta-3.webp'),
};

export const foodDeliveryPage: IndustryPageData = {
  slug: 'food-delivery-app-development',
  menuLabel: 'Food Delivery',
  seoTitle: 'Food Delivery App Development Company',
  seoDescription:
    'Create a food delivery app that customers enjoy using. As a prominent food delivery app development company, MyCloudPulse develops outstanding applications personalized for restaurants, cloud kitchens, and delivery startups.',
  hero: {
    title: 'Food Delivery App Development Company',
    description:
      'Create a food delivery app that customers enjoy using. As a prominent food delivery app development company, MyCloudPulse develops outstanding applications personalized for restaurants, cloud kitchens, and delivery startups. Our experts can work on design, development, and deployment, while you focus on growing the business.',
    cta: 'Discuss Your Food Delivery App Project',
    image,
    imageAlt: 'Food delivery app development company hero with restaurant ordering and live tracking on a phone',
  },
  intro: {
    title: 'Build Food Delivery App That Keeps Orders Coming',
    description:
      'When looking for food ordering app development, you should ensure that the app works as easily as possible. Hungry customers cannot wait around to find out how to order on your app. If you are wondering how to build a food delivery app that surpasses all these issues, well, we are experts in this. We make onboarding easy, carts are straightforward, checkout takes seconds, and menus load quickly.\n\nOur solution is more than just a menu and a pay button. An admin dashboard, a customer app, a restaurant panel, and a driver app that all communicate with one another are necessary. As a single system, we develop a food delivery app with all four in it. From a single location, you may handle orders, keep track of riders, and make payments to partners.',
    image: asset('food-delivery-app-development-keeps-orders-coming.webp'),
    imageAlt: 'Food delivery app development intro with a couple reviewing ordering on a laptop and phone',
  },
  services: {
    title: 'Our Food Delivery App Development Services',
    description:
      'If you are looking for on-demand food delivery app development services, we might be your best pick. Our services range from custom to AI solutions.',
    items: [
      {
        title: 'Custom Food Delivery App Development',
        description:
          'We offer custom food delivery app development that’s built from scratch as per your project requirements. You get clean design, solid code, and the best features that match how your customers see you.',
        image: serviceImages.custom,
        imageAlt: 'Custom food delivery app development screens for browsing, ordering, and tracking',
      },
      {
        title: 'Restaurant App Development',
        description:
          'Ready for restaurant app development? We provide applications for both single-restaurant and multi-chain systems. With only a few touches, customers can easily peruse the menu, personalize items, and make payments.',
        image: serviceImages.restaurant,
        imageAlt: 'Food delivery app development for restaurants with a digital menu and staff',
      },
      {
        title: 'Multi-Vendor Marketplace Development',
        description:
          'We can create a marketplace where various eateries may sell their goods on a single platform. Each vendor has a panel of their own to handle menus and orders. From a single dashboard, you manage commissions, payments, and quality.',
        image: serviceImages.marketplace,
        imageAlt: 'Multi-vendor food delivery app development marketplace on a laptop',
      },
      {
        title: 'Integration of Restaurant POS',
        description:
          'To coordinate orders, update menus, manage inventory, and reduce manual labor, we link your food delivery application with your existing point-of-sale systems.',
        image: serviceImages.posIntegration,
        imageAlt: 'Restaurant POS integration for food delivery app development',
      },
      {
        title: 'App Design for Food Delivery',
        description:
          'We have expert designers who can develop convenient interface that enable customers to search for restaurants, tailor meals, submit orders, and finalize payments without any unnecessary steps.',
        image: serviceImages.appDesign,
        imageAlt: 'Food delivery app development design with restaurant menus and delivery options',
      },
      {
        title: 'Food Ordering System Development',
        description:
          'We develop online food ordering systems that let users browse menus, customize meals, schedule orders, and make payments right on your website.',
        image: serviceImages.foodOrdering,
        imageAlt: 'Food delivery app development ordering system with dashboard, kitchen staff, and receipt printer',
      },
    ],
  },
  solutions: {
    title: 'Food Delivery App Solutions We Offer',
    description:
      "One size does not fit all, and each culinary business has unique requirements. We provide options that match your company's business strategy and client expectations, regardless of whether you're looking to create a food ordering app for several suppliers or start a restaurant ordering platform.",
    items: [
      {
        title: 'Food Ordering Application',
        description:
          'A custom app for your restaurant branding. Customers place orders directly with you, gain rewards, and quickly reorder their favorites. You possess the customer information and reduce expenses on external charges.',
        image: asset('food-delivery-app-development-restaurant-ordering-apps-400x220.webp'),
        imageAlt: 'Food delivery app development solution for restaurant food ordering',
      },
      {
        title: 'App for Delivery from Multiple Restaurants',
        description:
          'Imagine Uber Eats or Zomato available in your city. Customers choose from a variety of restaurants, evaluate menus, and receive food delivery. You generate income from commissions, advertisements, and delivery charges.',
        image: asset('food-delivery-app-development-food-delivery-marketplaces-400x220.webp'),
        imageAlt: 'Multi-restaurant food delivery app development marketplace solution',
      },
      {
        title: 'Cloud Kitchen Application',
        description:
          'Created for kitchens that operate solely on delivery. Oversee various brands, monitor orders from multiple sources, and maintain brief preparation times. No need for a dining room to expand.',
        image: asset('food-delivery-app-development-cloud-kitchen-platforms-400x220.webp'),
        imageAlt: 'Cloud kitchen food delivery app development platform',
      },
      {
        title: 'Grocery Delivery Application',
        description:
          'With a grocery delivery app, your customers can request fresh fruits and vegetables easily. Instead of going to a shop every time, they can easily place an order and enjoy doorstep delivery.',
        image: asset('food-delivery-app-development-food-delivery-management-software-400x220.webp'),
        imageAlt: 'Food delivery app development for grocery ordering and fresh produce',
      },
      {
        title: 'Food Delivery App',
        description:
          'Wondering how to create a food delivery app that’s successful in the market? We can help you launch a solution successfully that helps you receive consistent and reliable earnings.',
        image: asset('food-delivery-app-development-white-label-food-delivery-platforms-400x220.webp'),
        imageAlt: 'White-label food delivery app development for restaurant orders',
      },
      {
        title: 'Reservation and Pre-Order Application',
        description:
          'Combine in-person dining and takeaway into a single application. User can reserve a table, choose dishes in advance, and avoid the wait. This can help your app stand out in this competitive market.',
        image: asset('food-delivery-app-development-restaurant-ordering-apps-400x220.webp'),
        imageAlt: 'Reservation and pre-order food delivery app development solution',
      },
    ],
  },
  customer: {
    title: 'AI Features for Smarter Food Delivery Apps',
    description:
      'Bring AI to your app and streamline the whole ordering process. With our food ordering app development services, you can understand your users in depth and offer them a better experience.',
    image: asset('food-delivery-app-development-customer-app-features-540x550.webp'),
    imageAlt: 'AI features for food delivery app development shown on a smartphone',
    cta: 'Integrate AI Into Your App',
    items: [
      {
        title: 'Intelligent Meal Suggestions',
        description:
          'Help clients by recommending better meals based on their past orders, taste preferences, and browsing behavior to boost order values and promote repeat buying.',
      },
      {
        title: 'Better Delivery Time Estimation',
        description:
          'AI can help you to evaluate traffic conditions, prep durations, and driver positions to reduce the overall delays and reach the user doorstep in time.',
      },
      {
        title: 'Route Optimization',
        description:
          'Help delivery drivers choose the right routes with less traffic, and assist them in increasing the overall number of deliveries in a shorter timeframe and lowering fuel costs.',
      },
      {
        title: 'Assistance from AI Chatbot',
        description:
          'AI chatbot can be a great way for your food delivery app to handle user queries. These systems can help manage queries and offer immediate answers.',
      },
      {
        title: 'Forecasting Demand',
        description:
          'With the help of AI, it becomes easy to forecast peak times and future order quantities by analyzing past sales, weather factors, and customer habits to improve overall operations.',
      },
      {
        title: 'Optimizing Dynamic Pricing',
        description:
          'Modify delivery fees according to customer needs, distance, busy times, and market factors to control operational costs and ensure competitive pricing in various areas.',
      },
    ],
  },
  stakeholders: {
    title: 'Must-Have Features of Food Delivery App',
    description:
      'Every aspect is important, from selecting a preferred dish to monitoring its delivery. The food ordering app development aims to simplify each process for customers, restaurants, and delivery partners.',
    panels: [
      {
        id: 'restaurant',
        label: 'Customer Panel',
        image: asset('customer-panel.webp'),
        imageAlt: 'Customer panel for food delivery app development ordering and tracking',
        intro: 'Make food ordering easier with features that help customers discover restaurants, place orders, track deliveries, and manage payments.',
        points: [
          'Easy Phone & Social Login',
          'Restaurant & Dish Search Filters',
          'Real-Time Order Tracking',
          'Multiple Payment Options',
          'Saved Addresses & Favorites',
          'Promo Codes & Special Offers',
          'Ratings & Reviews',
          'Order History & Quick Reorder',
          'Order Status Notifications',
        ],
      },
      {
        id: 'delivery',
        label: 'Restaurant Panel',
        image: asset('food-restaurant-panel.webp'),
        imageAlt: 'Restaurant panel for food delivery app development menus and orders',
        intro: 'Give restaurant owners the tools to manage incoming orders, update menus, track sales, and handle daily operations from one place.',
        points: [
          'New Order Notifications',
          'Quick Order Accept/Reject',
          'Menu & Pricing Management',
          'Item Availability Toggle',
          'Preparation Time Settings',
          'Revenue & Profit Reports',
          'Offers & Discount Management',
          'Customer Review Responses',
          'Business Hours & Holiday Settings',
        ],
      },
      {
        id: 'admin',
        label: 'Delivery Partner Panel',
        image: asset('food-delivery-partner-panel.webp'),
        imageAlt: 'Delivery partner panel for food delivery app development navigation and earnings',
        intro: 'Help delivery partners accept orders, navigate routes, track earnings, and complete deliveries efficiently through a dedicated app.',
        points: [
          'Easy Signup & Document Upload',
          'Online/Offline Status Toggle',
          'New Order Alerts',
          'In-App GPS Navigation',
          'Live Location Sharing',
          'Earnings & Tips Overview',
          'Photo & OTP Delivery Proof',
          'Delivery History',
          'Payout & Withdrawal Requests',
        ],
      },
    ],
  },
  features: {
    title: 'Benefits of Building Your Own Food Delivery App',
    description:
      'The market for food delivery is growing, and so is the competition. It is time to build a food delivery app that provides your company with uniqueness and draws loyal customers.',
    items: [
      {
        title: 'Direct Client Contact',
        description:
          'If you have the app, you have the customers. Instead of paying aggregators a percentage of every transaction, you create loyalty through incentives and deals.',
      },
      {
        title: 'Reduced Commission Expenses',
        description:
          'Often, third-party applications charge 20% or more per transaction. You can reduce the overall cost and get more profit from each meal sold by using your own platform.',
      },
      {
        title: 'Higher Order Value',
        description:
          'Grow your business revenue without relying on new customers. You can offer bundle deals, premium meal options, and a lot more to increase their spending and make more money.',
      },
      {
        title: 'Smoother, Faster Operations',
        description:
          'If you make a food delivery app, it gives you more control over the whole operation and reduces manual labor. It can lead to fewer errors but speedier delivery.',
      },
      {
        title: 'Repeated Orders',
        description:
          'Customers return thanks to loyalty points, reorder buttons, and timely push notifications. A user who orders easily will often place another order. New clients are far more expensive than the usual ones.',
      },
      {
        title: 'Scale Space',
        description:
          'Start small, maybe with a single kitchen or single city. As the demand grows, you can add new features, restaurants, and zones. Without slowing down, the app manages more orders.',
      },
    ],
  },
  integrations: {
    title: 'Food Delivery Payments & Integrations',
    paragraphs: [
      'A modern food delivery platform often needs to connect with several third-party systems.',
      'MyCloudPulse can integrate food delivery platforms with:',
    ],
    closing:
      'These integrations help connect ordering, payments, restaurant operations, delivery, and customer communication within one ecosystem.',
    items: [
      'Payment gateways',
      'UPI and digital wallets',
      'Maps and GPS services',
      'SMS and email services',
      'Push notification platforms',
      'Restaurant POS systems',
      'Inventory systems',
      'Analytics platforms',
      'CRM and marketing tools',
      'Cloud and storage services',
    ],
  },
  ai: {
    title: 'AI & Analytics for Food Delivery',
    paragraphs: [
      'AI can help food delivery platforms improve both customer experience and operational efficiency.',
      'Depending on the business requirement, we can integrate AI-driven capabilities such as:',
    ],
    closing:
      'Analytics can also provide visibility into order trends, popular products, customer retention, delivery performance, and revenue patterns.',
    items: [
      'Personalized food recommendations',
      'Demand forecasting',
      'Delivery time prediction',
      'Route optimization',
      'Intelligent search',
      'Customer behavior analysis',
      'Automated customer support',
      'Fraud and unusual-activity detection',
    ],
  },
  security: {
    title: 'Hire Food Delivery App Developers',
    paragraphs: [
      'Is your food delivery business in need of more staff? On an hourly, monthly, or fixed-price basis, hire our committed food delivery app developers. Mobile developers, backend engineers, UI/UX designers, and testers are among the members of our team who have experience creating food ordering platforms. We will pair you with the best experts who serve as an extension of your team after you select the skills you require.',
      'You keep control during the entire development process. Weekly demos, daily updates, and direct contact with your developers are all available. We get an NDA signed before we begin, and you maintain ownership of the code we write. You may expand or reduce the size of your team as your project demands change without making a long-term commitment. There are no hidden costs in our pricing.',
    ],
    cta: 'Hire Experts Today',
    image: asset('food-delivery-app-developer-team.webp'),
    imageAlt: 'Hire food delivery app development experts building ordering and delivery platforms',
  },
  stack: {
    title: 'Tech Stack We Use',
    description:
      'Your solution should be able to manage ten thousand orders without becoming slower. This is why our food ordering app development company utilizes tried-and-true technology.',
    groups: [
      {
        label: 'Mobile',
        items: [
          { name: 'Swift', logo: asset('stack/swift.svg') },
          { name: 'Kotlin', logo: asset('stack/kotlin.svg') },
          { name: 'Flutter', logo: asset('stack/flutter.svg') },
          { name: 'React Native', logo: asset('stack/react.svg') },
        ],
      },
      {
        label: 'Backend',
        items: [
          { name: 'Node.js', logo: asset('stack/nodejs.svg') },
          { name: 'Python', logo: asset('stack/python.svg') },
          { name: 'Laravel' },
          { name: 'Java', logo: asset('stack/java.svg') },
        ],
      },
      {
        label: 'Database',
        items: [
          { name: 'MongoDB', logo: asset('stack/mongodb.svg') },
          { name: 'PostgreSQL', logo: asset('stack/postgresql.svg') },
          { name: 'MySQL', logo: asset('stack/mysql.svg') },
          { name: 'Redis' },
        ],
      },
      {
        label: 'Cloud and DevOps',
        items: [
          { name: 'AWS', logo: asset('stack/aws.svg') },
          { name: 'Google Cloud', logo: asset('stack/googlecloud.svg') },
          { name: 'Azure', logo: asset('stack/azure.svg') },
          { name: 'Docker', logo: asset('stack/docker.svg') },
          { name: 'Kubernetes' },
        ],
      },
      {
        label: 'Payments',
        items: [
          { name: 'Stripe' },
          { name: 'PayPal' },
          { name: 'Razorpay' },
          { name: 'Square' },
        ],
      },
      {
        label: 'Maps and Tracking',
        items: [
          { name: 'Google Maps API' },
          { name: 'Mapbox' },
          { name: 'Socket.io' },
        ],
      },
      {
        label: 'Notifications and Communication',
        items: [
          { name: 'Firebase Cloud Messaging' },
          { name: 'Twilio' },
          { name: 'OneSignal' },
        ],
      },
    ],
  },
  process: {
    title: 'Our Food Delivery App Development Process',
    items: [
      {
        title: 'Market Research',
        description:
          'We get to know your company, market, and objectives. After that, we will map out the features, select the most appropriate app model, and then share a clear plan along with a timeline and cost.',
      },
      {
        title: 'UI/UX Design',
        description:
          "Simple order, payment, and tracking processes are sketched by our designers. You'll view clickable prototypes ahead of time, allowing you to test out the experience before we even start coding.",
      },
      {
        title: 'Development',
        description:
          'Developers create the admin dashboard, driver app, restaurant panel, and customer app in little sprints. You receive routine builds to examine and provide criticism on.',
      },
      {
        title: 'Integration',
        description:
          'Push notifications, SMS, maps, and payment gateways are all integrated into our systems. To ensure that orders, payments, and live tracking function together without any gaps or delays, each component is tried and tested.',
      },
      {
        title: 'Testing',
        description:
          'Across devices and networks, our QA staff conducts tests on actual phones. Before anything goes live, we check the order flow, payment security, and load during peak hours.',
      },
      {
        title: 'Maintenance & Support',
        description:
          'We publish your software to the Google Play Store and App Store, then keep a tight eye on its performance. Our team will assist you in growing after launch by fixing bugs and adding new features.',
      },
    ],
  },
  audiences: {
    title: 'Who Needs Food Delivery App?',
    description:
      'Regardless of their size, all food businesses can gain from food delivery app development for direct orders and better customer relations.',
    items: [
      'Restaurant owners and chains',
      'Cloud kitchen operators',
      'Food startups and new entrepreneurs',
      'Grocery stores and supermarkets',
      'Cafes and bakeries',
      'Catering businesses',
      'Meal prep and subscription brands',
      'Franchise brands and local delivery aggregators',
    ],
    cta: "Let's Build Your App",
  },
  why: {
    title: 'Why Choose MyCloudPulse as Your Food Delivery App Development Company?',
    items: [
      {
        title: 'Genuine Food Delivery Experience',
        description:
          'For numerous food companies, we have developed ordering and delivery platforms. We prepare early for daily issues, from late orders to rider shortages, because we are aware of them.',
      },
      {
        title: 'Complete Code Ownership',
        description:
          'You own every line of code we write. There are no concealed licenses or lock-ins. You may expand, edit, or move the app with any team you select.',
      },
      {
        title: 'Transparent Pricing',
        description:
          'Before beginning, we provide a thorough estimate. You are aware of the cost and availability of each feature. Halfway through, there are no unexpected charges.',
      },
      {
        title: 'Secure Design',
        description:
          'Our app provides an easy-to-use and secure design, making sure that every purchase customers make is safe.',
      },
      {
        title: 'Continuous Support',
        description:
          'Once you launch a food delivery app, our experts stay by your side. You get regular updates and bug fixes to make sure that the app meets user needs.',
      },
      {
        title: 'Expert Development Team',
        description:
          'As per your budget and project requirements, you can hire food developers. Be it scaling your team or changing requirements, you stay in control of the whole process.',
      },
    ],
  },
  close: {
    eyebrow: "Ready for what's next?",
    title: 'Turn Your Food Delivery Idea Into Profitable Business',
    paragraphs: [
      "Let's develop an application that benefits you. Start working on your project this week by speaking with our experts.",
    ],
    primaryCta: 'Schedule a Free Consultation',
    secondaryCta: 'Discuss Your Food Delivery App',
    image: asset('food-profitable-business-cta-cutout.webp'),
    imageAlt: 'Food delivery app development closing CTA with tracking map and scooter courier',
  },
  faqs: [
    {
      q: 'How much does it cost to create an app for food delivery?',
      a: 'Features, platforms, and app type all affect the total food delivery app development cost. A multi-vendor platform with driver and admin apps is more expensive than a simple single-restaurant app. Within a few days, we will provide you with a precise quotation if you share your idea with us.',
    },
    {
      q: 'How much time does it take to develop an app for food delivery?',
      a: 'It takes three to four months to develop a basic ordering app. It can take six to nine months to build a complete marketplace with driver, restaurant, consumer, and admin apps. We divided up the task into sprints.',
    },
    {
      q: 'Can you create an app similar to DoorDash or Uber Eats?',
      a: 'Indeed. We create apps with the same essential functionality, like driver dispatch, live tracking, and ordering from many restaurants. To make your app stand out in your industry, we then incorporate your own brand, guidelines, and concepts.',
    },
    {
      q: 'What features should I start with?',
      a: 'Start with the fundamentals: live tracking, secure payments, simple search, cart, and order alerts. Include the admin dashboard, driver app, and restaurant panel. We can add loyalty points and AI capabilities after you see how clients place orders.',
    },
    {
      q: 'Will the source code belong to me?',
      a: 'Indeed. After the project is finished, you have complete ownership of the designs, source code, and app data. In order to keep your idea confidential from the first conversation to the last release, we also sign an NDA.',
    },
  ],
};
