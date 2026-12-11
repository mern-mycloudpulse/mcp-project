import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/energy/${name}`;

export const energyPage: IndustryPageData = {
  "slug": "energy",
  "menuLabel": "Energy",
  "seoTitle": "Energy Software Development",
  "seoDescription": "Build energy software that connects generation, distribution, monitoring, and customer management operations. Our solutions help energy companies manage assets, grid operations, customer services, and sustainability reporting through connected digital platforms.",
  "hero": {
    "title": "Energy Software Development",
    "description": "Build energy software that connects generation, distribution, monitoring, and customer management operations. Our solutions help energy companies manage assets, grid operations, customer services, and sustainability reporting through connected digital platforms.",
    "cta": "Discuss Your Energy Project",
    "image": asset('build-your-energy-platform-with-mycloudpulse.webp'),
    "imageAlt": "Energy software platform for utilities, renewables, grid, and customer operations"
  },
  "intro": {
    "title": "Build Your Energy Platform with MyCloudPulse",
    "description": "MyCloudPulse develops energy software for utilities, renewable energy companies, grid operators, energy service providers, and cleantech businesses. We connect asset management, grid monitoring, customer portals, billing, energy trading, and analytics into platforms designed around your energy operations and regulatory requirements.",
    "image": asset('build-your-energy-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Energy Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Energy Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-energy-solution.webp'),
    "imageAlt": "Ready to Build Your Energy Solution"
  },
  "services": {
    "title": "Energy Software Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your generation, distribution, consumption, customers, and regulatory requirements.",
    "items": [
      {
        "title": "Energy Management Platform Development",
        "description": "Build systems for energy monitoring, consumption tracking, demand management, and operational optimization.",
        "image": asset('energy-management-platform-development.webp'),
        "imageAlt": "Energy Management Platform Development"
      },
      {
        "title": "Utility Customer Portal Development",
        "description": "Create customer-facing portals for billing, usage information, account management, service requests, and communication.",
        "image": asset('utility-customer-portal-development.webp'),
        "imageAlt": "Utility Customer Portal Development"
      },
      {
        "title": "Renewable Energy Software",
        "description": "Develop platforms for solar, wind, and other renewable energy asset management, monitoring, and performance tracking.",
        "image": asset('renewable-energy-software.webp'),
        "imageAlt": "Renewable Energy Software"
      },
      {
        "title": "Grid Management Systems",
        "description": "Build systems for grid monitoring, load management, outage tracking, and distribution operations.",
        "image": asset('grid-management-systems.webp'),
        "imageAlt": "Grid Management Systems"
      },
      {
        "title": "Energy Analytics Platforms",
        "description": "Consolidate generation, distribution, consumption, and financial data into operational dashboards and reports.",
        "image": asset('energy-analytics-platforms.webp'),
        "imageAlt": "Energy Analytics Platforms"
      },
      {
        "title": "Energy Trading Software",
        "description": "Develop platforms for energy market participation, contract management, pricing, and trading operations.",
        "image": asset('energy-trading-software.webp'),
        "imageAlt": "Energy Trading Software"
      }
    ]
  },
  "solutions": {
    "title": "Energy Solutions We Build",
    "description": "We develop solutions for different energy business models and operational needs, including:",
    "items": [
      {
        "title": "Utility Management Platforms",
        "description": "Bring together customer accounts, metering, billing, outage management, and operational reporting.",
        "image": ''
      },
      {
        "title": "Renewable Energy Management",
        "description": "Monitor solar, wind, and other renewable assets with performance tracking, maintenance, and generation analytics.",
        "image": ''
      },
      {
        "title": "Smart Grid Solutions",
        "description": "Connect grid monitoring, load balancing, demand response, and distribution management systems.",
        "image": ''
      },
      {
        "title": "Energy Marketplace Platforms",
        "description": "Enable energy trading, peer-to-peer transactions, and marketplace operations for energy producers and consumers.",
        "image": ''
      },
      {
        "title": "Sustainability Reporting Platforms",
        "description": "Track carbon emissions, energy consumption, sustainability metrics, and regulatory compliance reporting.",
        "image": ''
      }
    ]
  },
  "customer": {
    "title": "Energy Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('energy-platform-features.webp'),
    "imageAlt": "Energy platform features",
    "items": [
      {
        "title": "Energy Monitoring",
        "description": "Track generation, distribution, and consumption data from connected meters, sensors, and energy systems."
      },
      {
        "title": "Customer Account Management",
        "description": "Manage customer accounts, billing, payments, service requests, and communication through digital portals."
      },
      {
        "title": "Asset Management",
        "description": "Track energy assets including equipment, installations, maintenance schedules, and performance metrics."
      },
      {
        "title": "Grid Operations",
        "description": "Monitor grid status, load information, outage tracking, and distribution operations in connected dashboards."
      },
      {
        "title": "Sustainability Tracking",
        "description": "Record and report on energy efficiency, carbon emissions, renewable generation, and sustainability targets."
      }
    ]
  },
  "stakeholders": {
    "title": "Energy Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "customer-portal",
        "label": "Customer Portal",
        "intro": "Capabilities can include:",
        "points": [
          "Account information",
          "Usage data",
          "Billing history",
          "Payment options",
          "Service requests",
          "Outage information",
          "Notifications"
        ],
        "image": asset('customer-portal.webp'),
        "imageAlt": "Energy customer portal"
      },
      {
        "id": "operations-dashboard",
        "label": "Operations Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Generation monitoring",
          "Grid status",
          "Asset management",
          "Maintenance schedules",
          "Outage tracking",
          "Load management",
          "Performance reports"
        ],
        "image": asset('operations-dashboard.webp'),
        "imageAlt": "Energy operations dashboard"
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
        "imageAlt": "Energy admin dashboard"
      }
    ]
  },
  "features": {
    "title": "Energy Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your energy platform.",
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
    "title": "Energy Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "Smart meter systems",
      "SCADA platforms",
      "IoT devices and sensors",
      "Billing systems",
      "Payment gateways",
      "Weather data services",
      "Grid management systems",
      "GIS platforms",
      "Analytics platforms",
      "Regulatory reporting tools"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Energy",
    "paragraphs": [
      "AI and analytics can help energy teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Energy demand forecasting",
      "Grid load optimization",
      "Equipment failure prediction",
      "Consumption pattern analysis",
      "Renewable generation forecasting",
      "Carbon footprint analysis",
      "Customer usage insights",
      "Operational efficiency analytics"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Energy platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your energy software developer"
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
    "title": "Our Energy Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your generation, distribution, consumption, customers, and regulatory requirements, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test meter data integration, billing calculations, asset tracking, grid monitoring, and customer account management, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Energy Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Electric Utilities",
      "Renewable Energy Companies",
      "Grid Operators",
      "Energy Service Providers",
      "Cleantech Startups",
      "Energy Trading Companies",
      "Solar and Wind Businesses",
      "Energy Cooperatives"
    ],
    "closing": "The final platform is tailored to your generation, distribution, consumption, customers, and regulatory requirements, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Energy Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your generation, distribution, consumption, customers, and regulatory requirements, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful energy platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Energy Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new energy product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Energy Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-energy-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Energy Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does energy development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your generation, distribution, consumption, customers, and regulatory requirements before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a energy platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your generation, distribution, consumption, customers, and regulatory requirements. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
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

