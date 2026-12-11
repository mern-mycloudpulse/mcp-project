import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/retail/${name}`;

export const retailPage: IndustryPageData = {
  "slug": "retail-software-development",
  "menuLabel": "Retail",
  "seoTitle": "Retail Software Development",
  "seoDescription": "Build retail software that connects store operations, inventory, customers, and sales channels through unified commerce experiences. Our solutions help retailers manage physical and digital sales with practical tools for staff, managers, and customers.",
  "hero": {
    "title": "Retail Software Development",
    "description": "Build retail software that connects store operations, inventory, customers, and sales channels through unified commerce experiences. Our solutions help retailers manage physical and digital sales with practical tools for staff, managers, and customers.",
    "cta": "Discuss Your Retail Project",
    "image": asset('build-your-retail-platform-with-mycloudpulse.webp'),
    "imageAlt": "Retail software platform connecting customers, commerce, inventory, and operations"
  },
  "intro": {
    "title": "Build Your Retail Platform with MyCloudPulse",
    "description": "MyCloudPulse develops retail software for brick-and-mortar stores, retail chains, specialty retailers, and omnichannel businesses. We connect POS systems, inventory management, customer engagement, workforce management, and analytics into platforms designed around your retail operations and sales channels.",
    "image": asset('build-your-retail-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Retail Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Retail Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-retail-solution.webp'),
    "imageAlt": "Ready to Build Your Retail Solution"
  },
  "services": {
    "title": "Retail Software Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your stores, inventory, customers, staff, and sales channels.",
    "items": [
      {
        "title": "Retail Software Consulting",
        "description": "Define your retail operations, sales channels, customer experience, and technology priorities before choosing the platform scope.",
        "image": asset('retail-software-consulting.webp'),
        "imageAlt": "Retail Software Consulting"
      },
      {
        "title": "POS System Development",
        "description": "Build point-of-sale systems with sales processing, product scanning, payment handling, and receipt management.",
        "image": asset('pos-system-development.webp'),
        "imageAlt": "POS System Development"
      },
      {
        "title": "Retail Inventory Management",
        "description": "Develop inventory tracking, stock management, replenishment, and multi-location inventory systems.",
        "image": asset('retail-inventory-management.webp'),
        "imageAlt": "Retail Inventory Management"
      },
      {
        "title": "Customer Engagement Platforms",
        "description": "Build loyalty programs, customer profiles, marketing automation, and personalized shopping experiences.",
        "image": asset('customer-engagement-platforms.webp'),
        "imageAlt": "Customer Engagement Platforms"
      },
      {
        "title": "Retail Analytics Platforms",
        "description": "Consolidate sales, inventory, customer, and operational data into dashboards and reports for retail decision-makers.",
        "image": asset('retail-analytics-platforms.webp'),
        "imageAlt": "Retail Analytics Platforms"
      },
      {
        "title": "Omnichannel Retail Solutions",
        "description": "Connect online and offline sales channels with unified inventory, orders, and customer experiences.",
        "image": asset('omnichannel-retail-solutions.webp'),
        "imageAlt": "Omnichannel Retail Solutions"
      }
    ]
  },
  "solutions": {
    "title": "Retail Solutions We Build",
    "description": "We develop solutions for different retail business models and operational needs, including:",
    "items": [
      {
        "title": "Point-of-Sale Systems",
        "description": "Process sales, manage transactions, handle payments, and track sales activity across retail locations.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Inventory Management Systems",
        "description": "Track stock across locations with receiving, transfers, adjustments, counts, and replenishment workflows.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Customer Loyalty Platforms",
        "description": "Build points, rewards, membership, and engagement programs to encourage repeat purchases.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Retail Workforce Management",
        "description": "Schedule staff, track hours, manage roles, and coordinate tasks across retail locations.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Omnichannel Commerce",
        "description": "Unify online ordering, in-store pickup, ship-from-store, and returns across sales channels.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "Retail Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('retail-platform-features.webp'),
    "imageAlt": "Retail Platform Features",
    "items": [
      {
        "title": "Sales Processing",
        "description": "Support product scanning, pricing, discounts, payment processing, and receipt generation."
      },
      {
        "title": "Inventory Visibility",
        "description": "Monitor stock levels, product availability, and inventory movements across stores and warehouses."
      },
      {
        "title": "Customer Profiles",
        "description": "Track customer purchase history, preferences, loyalty points, and communication preferences."
      },
      {
        "title": "Promotions and Pricing",
        "description": "Manage discounts, promotional campaigns, dynamic pricing, and seasonal offers."
      },
      {
        "title": "Sales Analytics",
        "description": "Track sales performance, product trends, staff productivity, and revenue across locations."
      }
    ]
  },
  "stakeholders": {
    "title": "Retail Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "store-staff-app",
        "label": "Store Staff App",
        "intro": "Capabilities can include:",
        "points": [
          "Sales processing",
          "Inventory checks",
          "Customer lookup",
          "Task lists",
          "Promotions",
          "Stock requests",
          "Shift schedules"
        ],
        "image": asset('store-staff-app.webp'),
        "imageAlt": "Retail Store Staff App"
      },
      {
        "id": "store-manager-dashboard",
        "label": "Store Manager Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Sales analytics",
          "Inventory management",
          "Staff scheduling",
          "Customer insights",
          "Promotions",
          "Receiving",
          "Performance reports"
        ],
        "image": asset('store-manager-dashboard.webp'),
        "imageAlt": "Store Manager Dashboard"
      },
      {
        "id": "admin-dashboard",
        "label": "Admin Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Users and access roles",
          "Platform settings",
          "Content and records",
          "Notifications",
          "Integration settings",
          "Usage analytics",
          "Reports and audit activity"
        ],
        "image": asset('admin-dashboard.webp'),
        "imageAlt": "Retail Admin Dashboard"
      }
    ]
  },
  "features": {
    "title": "Retail Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your retail platform.",
    "items": [
      {
        "title": "Role-Based Experiences",
        "description": "Give users access to the screens, actions, and records needed for their responsibilities, with clear permissions for shared workflows."
      },
      {
        "title": "Connected Workflows",
        "description": "Reduce repeated data entry by connecting related records and activities across the platform and compatible external systems."
      },
      {
        "title": "Timely Notifications",
        "description": "Provide relevant status updates, reminders, and exception alerts so users can follow progress and respond to outstanding work."
      },
      {
        "title": "Search and Information Access",
        "description": "Help users find the information they need through relevant filters, organized records, and clear summaries."
      },
      {
        "title": "Operational Visibility",
        "description": "Bring important activity and status information together in dashboards suited to the people managing the service."
      },
      {
        "title": "Analytics and Reporting",
        "description": "Track usage and operational results through reports built around agreed metrics, available data, and business priorities."
      }
    ]
  },
  "integrations": {
    "title": "Retail Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "Payment terminals and processors",
      "ERP systems",
      "Accounting software",
      "eCommerce platforms",
      "CRM systems",
      "Barcode and RFID systems",
      "Supply chain platforms",
      "Email marketing tools",
      "Analytics platforms",
      "Workforce management tools"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Retail",
    "paragraphs": [
      "AI and analytics can help retail teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Demand forecasting",
      "Inventory optimization",
      "Customer segmentation",
      "Personalized recommendations",
      "Price optimization",
      "Sales trend analysis",
      "Staff scheduling optimization",
      "Loss prevention insights"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Retail platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your retail software developer"
  },
  "stack": {
    "title": "Technology Stack",
    "description": "We select the stack according to platform needs, existing systems, integration constraints, performance requirements, and maintainability.",
    "groups": [
      {
        "label": "Specialized",
        "items": [
          {
            "name": "DASH"
          }
        ]
      }
    ]
  },
  "process": {
    "title": "Our Retail Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your stores, inventory, customers, staff, and sales channels, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
      },
      {
        "title": "UI/UX Design",
        "description": "We design clear journeys and interfaces for the platform’s user groups, using prototypes to review key actions, information needs, and access controls."
      },
      {
        "title": "Development and Integration",
        "description": "Our team develops the agreed applications, business workflows, backend services, dashboards, and integrations, with reviews throughout implementation."
      },
      {
        "title": "Testing and Quality Assurance",
        "description": "We test sales transactions, inventory updates, loyalty points, payment processing, and staff scheduling, alongside usability, access permissions, performance, and integration behavior before release."
      },
      {
        "title": "Launch and Deployment",
        "description": "We prepare the release for the selected environments, validate configuration and data handling, and support deployment of the agreed product scope."
      },
      {
        "title": "Support and Optimization",
        "description": "After launch, support can include bug fixes, compatibility updates, security improvements, integration maintenance, performance optimization, and further feature development."
      }
    ]
  },
  "audiences": {
    "title": "Who Can Use Our Retail Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Retail Chains",
      "Specialty Retailers",
      "Department Stores",
      "Convenience Stores",
      "Fashion Retailers",
      "Grocery Retailers",
      "Franchise Operations",
      "Direct-to-Consumer Brands"
    ],
    "closing": "The final platform is tailored to your stores, inventory, customers, staff, and sales channels, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Retail Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your stores, inventory, customers, staff, and sales channels, connecting product decisions to the work your users need to complete."
      },
      {
        "title": "Scalable Architecture",
        "description": "We plan for growing usage, additional integrations, and evolving workflows so the product can develop alongside your business."
      },
      {
        "title": "Complete Development Support",
        "description": "Our services connect discovery, design, development, testing, deployment, and ongoing improvements within a coordinated product lifecycle."
      },
      {
        "title": "Integration-Focused Engineering",
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful retail platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Retail Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new retail product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Retail Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-retail-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Retail Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does retail development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your stores, inventory, customers, staff, and sales channels before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a retail platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your stores, inventory, customers, staff, and sales channels. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
    },
    {
      "q": "Can the platform integrate with existing systems?",
      "a": "Yes. We can connect compatible systems through supported APIs and integration methods. Feasibility depends on provider access, data formats, permissions, and the workflows involved. We review these dependencies before committing to the integration scope."
    },
    {
      "q": "Do you provide post-launch support?",
      "a": "Yes. Support can include maintenance, bug fixes, security updates, compatibility improvements, integration monitoring, performance optimization, and additional features. The scope is agreed around the product’s needs and the systems it depends on."
    }
  ]
};

