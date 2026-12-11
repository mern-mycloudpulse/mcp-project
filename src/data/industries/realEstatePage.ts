import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/real-estate/${name}`;

export const realEstatePage: IndustryPageData = {
  "slug": "real-estate-app-development",
  "menuLabel": "Real Estate",
  "seoTitle": "Real Estate App Development",
  "seoDescription": "Build real estate applications that connect buyers, sellers, agents, and property managers through practical property experiences. Our solutions bring property listings, search, virtual tours, communication, and transaction management together.",
  "hero": {
    "title": "Real Estate App Development",
    "description": "Build real estate applications that connect buyers, sellers, agents, and property managers through practical property experiences. Our solutions bring property listings, search, virtual tours, communication, and transaction management together.",
    "cta": "Discuss Your Real Estate Project",
    "image": asset('build-your-real-estate-platform-with-mycloudpulse.webp'),
    "imageAlt": "Real estate property discovery, sales, and property management platform"
  },
  "intro": {
    "title": "Build Your Real Estate Platform with MyCloudPulse",
    "description": "MyCloudPulse develops real estate applications for brokerages, property developers, property management companies, and real estate startups. We connect property listings, search, lead management, virtual tours, document handling, and analytics into platforms designed around your real estate business model.",
    "image": asset('build-your-real-estate-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Real Estate Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Real Estate Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-real-estate-solution.webp'),
    "imageAlt": "Ready to Build Your Real Estate Solution"
  },
  "services": {
    "title": "Real Estate App Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your properties, buyers, sellers, agents, and property management.",
    "items": [
      {
        "title": "Real Estate App Consulting",
        "description": "Define your property business model, target users, listing workflows, and first-release priorities before choosing the platform and architecture.",
        "image": asset('real-estate-app-consulting.webp'),
        "imageAlt": "Real Estate App Consulting"
      },
      {
        "title": "Property Listing Platform Development",
        "description": "Build search, listing, filtering, and property discovery experiences for buyers, renters, and investors.",
        "image": asset('property-listing-platform-development.webp'),
        "imageAlt": "Property Listing Platform Development"
      },
      {
        "title": "Real Estate App UI/UX Design",
        "description": "Design property browsing, virtual tour, and inquiry interfaces that help users explore and evaluate properties.",
        "image": asset('real-estate-app-ui-ux-design.webp'),
        "imageAlt": "Real Estate App UI/UX Design"
      },
      {
        "title": "Real Estate CRM Development",
        "description": "Build customer relationship management for leads, buyer preferences, communication, and transaction tracking.",
        "image": asset('real-estate-crm-development.webp'),
        "imageAlt": "Real Estate CRM Development"
      },
      {
        "title": "Property Management Software",
        "description": "Develop tenant management, lease tracking, maintenance requests, rent collection, and property operations platforms.",
        "image": asset('property-management-software.webp'),
        "imageAlt": "Property Management Software"
      },
      {
        "title": "Real Estate App Modernization",
        "description": "Improve existing real estate applications with updated interfaces, better search, and new features.",
        "image": asset('real-estate-app-modernisation.webp'),
        "imageAlt": "Real Estate App Modernization"
      }
    ]
  },
  "solutions": {
    "title": "Real Estate Solutions We Build",
    "description": "We develop solutions for different real estate business models and operational needs, including:",
    "items": [
      {
        "title": "Property Search Platforms",
        "description": "Help users discover properties through location, price, features, maps, and saved search preferences.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Real Estate Marketplace Platforms",
        "description": "Connect buyers, sellers, and agents through property listings, inquiries, and transaction workflows.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Property Management Platforms",
        "description": "Manage tenants, leases, maintenance, rent collection, and property portfolios for landlords and property managers.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Real Estate CRM Systems",
        "description": "Track leads, buyer preferences, property matching, communication, and deal pipeline for agents and brokerages.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Real Estate Investment Platforms",
        "description": "Support property investment analysis, portfolio management, and investor communication.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "Real Estate Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('real-estate-platform-features.webp'),
    "imageAlt": "Real Estate Platform Features",
    "items": [
      {
        "title": "Property Search and Filters",
        "description": "Help users find properties through location search, map views, price ranges, amenity filters, and property type selection."
      },
      {
        "title": "Property Listings",
        "description": "Present property details, photos, floor plans, virtual tours, pricing, and agent contact information."
      },
      {
        "title": "Lead Management",
        "description": "Capture and track property inquiries, buyer preferences, and follow-up activities for agents and brokerages."
      },
      {
        "title": "Virtual Tours and Media",
        "description": "Support 360-degree tours, photo galleries, video walkthroughs, and interactive floor plans."
      },
      {
        "title": "Document Management",
        "description": "Handle property documents, contracts, agreements, and transaction paperwork."
      }
    ]
  },
  "stakeholders": {
    "title": "Real Estate Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "buyer-and-renter-app",
        "label": "Buyer and Renter App",
        "intro": "Capabilities can include:",
        "points": [
          "Property search",
          "Saved properties",
          "Virtual tours",
          "Inquiries",
          "Appointments",
          "Document access",
          "Notifications"
        ],
        "image": asset('buyer-and-renter-app.webp'),
        "imageAlt": "Buyer and Renter App"
      },
      {
        "id": "agent-and-manager-dashboard",
        "label": "Agent and Manager Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Property listings",
          "Lead management",
          "Client communication",
          "Transaction tracking",
          "Tenant management",
          "Revenue analytics",
          "Performance reports"
        ],
        "image": asset('agent-and-manager-dashboard.webp'),
        "imageAlt": "Agent and Manager Dashboard"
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
        "imageAlt": "Real Estate Admin Dashboard"
      }
    ]
  },
  "features": {
    "title": "Real Estate Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your real estate platform.",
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
    "title": "Real Estate Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "MLS systems",
      "Payment gateways",
      "Maps and location services",
      "CRM platforms",
      "Document signing services",
      "Virtual tour platforms",
      "Email and SMS services",
      "Analytics platforms",
      "Accounting software",
      "Identity verification services"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Real Estate",
    "paragraphs": [
      "AI and analytics can help real estate teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Property recommendations",
      "Price estimation assistance",
      "Lead scoring",
      "Market trend analysis",
      "Property valuation insights",
      "Customer preference matching",
      "Demand forecasting",
      "Portfolio performance analytics"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Real Estate platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your real estate software developer"
  },
  "stack": {
    "title": "Technology Stack",
    "description": "We select the stack according to platform needs, existing systems, integration constraints, performance requirements, and maintainability.",
    "groups": [
      {
        "label": "Mobile",
        "items": [
          {
            "name": "Flutter"
          },
          {
            "name": "React Native"
          },
          {
            "name": "Swift"
          },
          {
            "name": "Kotlin"
          }
        ]
      },
      {
        "label": "Frontend",
        "items": [
          {
            "name": "React"
          },
          {
            "name": "Next.js"
          }
        ]
      },
      {
        "label": "Backend",
        "items": [
          {
            "name": "Node.js"
          },
          {
            "name": "Python"
          },
          {
            "name": "Java"
          },
          {
            "name": ".NET"
          }
        ]
      },
      {
        "label": "Database",
        "items": [
          {
            "name": "PostgreSQL"
          },
          {
            "name": "MySQL"
          },
          {
            "name": "MongoDB"
          }
        ]
      },
      {
        "label": "Cloud",
        "items": [
          {
            "name": "AWS"
          },
          {
            "name": "Microsoft Azure"
          },
          {
            "name": "Google Cloud"
          }
        ]
      },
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
    "title": "Our Real Estate Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your properties, buyers, sellers, agents, and property management, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test property search, listing management, inquiry workflows, document handling, and payment processing, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Real Estate Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Real Estate Brokerages",
      "Property Developers",
      "Property Management Companies",
      "Real Estate Agents",
      "Real Estate Startups",
      "Commercial Real Estate Firms",
      "Rental Platforms",
      "Real Estate Investment Companies"
    ],
    "closing": "The final platform is tailored to your properties, buyers, sellers, agents, and property management, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Real Estate Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your properties, buyers, sellers, agents, and property management, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful real estate platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Real Estate Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new real estate product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Real Estate Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-real-estate-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Real Estate Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does real estate development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your properties, buyers, sellers, agents, and property management before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a real estate platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your properties, buyers, sellers, agents, and property management. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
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

