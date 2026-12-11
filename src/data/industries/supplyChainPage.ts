import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/supply-chain/${name}`;

export const supplyChainPage: IndustryPageData = {
  "slug": "supply-chain-services",
  "menuLabel": "Supply Chain",
  "seoTitle": "Supply Chain Software Development",
  "seoDescription": "Build supply chain software that connects procurement, warehousing, logistics, inventory, and distribution operations. Our solutions help businesses gain visibility and coordination across their supply chain from sourcing through delivery.",
  "hero": {
    "title": "Supply Chain Software Development",
    "description": "Build supply chain software that connects procurement, warehousing, logistics, inventory, and distribution operations. Our solutions help businesses gain visibility and coordination across their supply chain from sourcing through delivery.",
    "cta": "Discuss Your Supply Chain Project",
    "image": asset('build-your-supply-chain-platform-with-mycloudpulse.webp'),
    "imageAlt": "Supply chain visibility, warehouse, inventory, and logistics network platform"
  },
  "intro": {
    "title": "Build Your Supply Chain Platform with MyCloudPulse",
    "description": "MyCloudPulse develops supply chain software for manufacturers, distributors, retailers, logistics providers, and supply chain businesses. We connect procurement, warehouse management, inventory tracking, transportation, and demand planning into platforms designed around your supply chain operations and partner network.",
    "image": asset('build-your-supply-chain-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Supply Chain Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Supply Chain Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-supply-chain-solution.webp'),
    "imageAlt": "Ready to Build Your Supply Chain Solution"
  },
  "services": {
    "title": "Supply Chain Software Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your suppliers, inventory, warehouses, transportation, and demand planning.",
    "items": [
      {
        "title": "Supply Chain Consulting",
        "description": "Assess your supply chain operations, technology requirements, integration needs, and first-release priorities before defining the platform scope.",
        "image": asset('supply-chain-consulting.webp'),
        "imageAlt": "Supply Chain Consulting"
      },
      {
        "title": "Procurement Management Software",
        "description": "Build systems for supplier management, purchase orders, contract management, approvals, and procurement analytics.",
        "image": asset('procurement-management-software.webp'),
        "imageAlt": "Procurement Management Software"
      },
      {
        "title": "Warehouse Management Systems",
        "description": "Develop receiving, storage, picking, packing, shipping, and warehouse operations management platforms.",
        "image": asset('warehouse-management-systems.webp'),
        "imageAlt": "Warehouse Management Systems"
      },
      {
        "title": "Inventory Management Software",
        "description": "Create inventory tracking systems with stock levels, reorder points, movement history, and multi-location management.",
        "image": asset('inventory-management-software.webp'),
        "imageAlt": "Inventory Management Software"
      },
      {
        "title": "Transportation Management Software",
        "description": "Build shipment planning, carrier management, route optimization, and freight management platforms.",
        "image": asset('transportation-management-software.webp'),
        "imageAlt": "Transportation Management Software"
      },
      {
        "title": "Supply Chain Analytics Platforms",
        "description": "Consolidate procurement, inventory, logistics, and demand data into dashboards and reports for supply chain decision-makers.",
        "image": asset('supply-chain-analytics-platforms.webp'),
        "imageAlt": "Supply Chain Analytics Platforms"
      }
    ]
  },
  "solutions": {
    "title": "Supply Chain Solutions We Build",
    "description": "We develop solutions for different supply chain business models and operational needs, including:",
    "items": [
      {
        "title": "End-to-End Supply Chain Platforms",
        "description": "Connect procurement, manufacturing, warehousing, logistics, and distribution in a unified supply chain management system.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Warehouse Management Systems",
        "description": "Manage receiving, putaway, inventory, picking, packing, and shipping operations with barcode and RFID support.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Inventory Optimization Platforms",
        "description": "Track inventory across locations with demand forecasting, reorder planning, and stock optimization.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Supplier Management Portals",
        "description": "Connect with suppliers for order management, performance tracking, compliance, and communication.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Demand Planning and Forecasting",
        "description": "Support demand analysis, forecasting, inventory planning, and supply-demand alignment.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "Supply Chain Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('supply-chain-platform-features.webp'),
    "imageAlt": "Supply Chain Platform Features",
    "items": [
      {
        "title": "Purchase Order Management",
        "description": "Create, approve, track, and manage purchase orders across suppliers and procurement categories."
      },
      {
        "title": "Inventory Visibility",
        "description": "Monitor stock levels, locations, movements, and availability across warehouses and distribution centers."
      },
      {
        "title": "Shipment Tracking",
        "description": "Follow shipments from origin to destination with status updates, carrier information, and delivery confirmation."
      },
      {
        "title": "Supplier Performance",
        "description": "Track supplier delivery performance, quality metrics, pricing, and compliance against agreed terms."
      },
      {
        "title": "Demand Forecasting",
        "description": "Analyze historical data and trends to support demand planning and inventory decisions."
      }
    ]
  },
  "stakeholders": {
    "title": "Supply Chain Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "warehouse-worker-app",
        "label": "Warehouse Worker App",
        "intro": "Capabilities can include:",
        "points": [
          "Receiving tasks",
          "Picking lists",
          "Packing instructions",
          "Stock counts",
          "Location scanning",
          "Shipping labels",
          "Activity logs"
        ],
        "image": asset('warehouse-worker-app.webp'),
        "imageAlt": "Warehouse Worker App"
      },
      {
        "id": "supply-chain-manager-dashboard",
        "label": "Supply Chain Manager Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Purchase orders",
          "Inventory levels",
          "Shipment tracking",
          "Supplier performance",
          "Demand forecasts",
          "Cost analysis",
          "Performance reports"
        ],
        "image": asset('supply-chain-manager-dashboard.webp'),
        "imageAlt": "Supply Chain Manager Dashboard"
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
        "imageAlt": "Supply Chain Admin Dashboard"
      }
    ]
  },
  "features": {
    "title": "Supply Chain Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your supply chain platform.",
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
    "title": "Supply Chain Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "ERP systems",
      "WMS platforms",
      "TMS platforms",
      "Barcode and RFID systems",
      "EDI platforms",
      "Accounting software",
      "CRM systems",
      "IoT sensors",
      "Carrier APIs",
      "Analytics platforms"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Supply Chain",
    "paragraphs": [
      "AI and analytics can help supply chain teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Demand forecasting",
      "Inventory optimization",
      "Supplier risk analysis",
      "Route optimization",
      "Lead time prediction",
      "Quality anomaly detection",
      "Cost analysis",
      "Supply chain performance insights"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Supply Chain platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your supply chain software developer"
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
    "title": "Our Supply Chain Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your suppliers, inventory, warehouses, transportation, and demand planning, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test purchase order workflows, inventory calculations, shipment tracking, warehouse operations, and supplier management, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Supply Chain Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Manufacturers",
      "Distributors",
      "Retailers",
      "Logistics Providers",
      "Wholesale Businesses",
      "Pharmaceutical Companies",
      "Food and Beverage Companies",
      "Consumer Goods Companies"
    ],
    "closing": "The final platform is tailored to your suppliers, inventory, warehouses, transportation, and demand planning, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Supply Chain Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your suppliers, inventory, warehouses, transportation, and demand planning, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful supply chain platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Supply Chain Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new supply chain product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Supply Chain Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-supply-chain-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Supply Chain Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does supply chain development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your suppliers, inventory, warehouses, transportation, and demand planning before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a supply chain platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your suppliers, inventory, warehouses, transportation, and demand planning. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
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

