import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/manufacturing/${name}`;

export const manufacturingPage: IndustryPageData = {
  "slug": "manufacturing-it-services",
  "menuLabel": "Manufacturing",
  "seoTitle": "Manufacturing IT Services",
  "seoDescription": "Build manufacturing software that connects production, inventory, quality control, workforce, and supply chain operations. Our solutions help manufacturers gain visibility across their operations and improve coordination between teams.",
  "hero": {
    "title": "Manufacturing IT Services",
    "description": "Build manufacturing software that connects production, inventory, quality control, workforce, and supply chain operations. Our solutions help manufacturers gain visibility across their operations and improve coordination between teams.",
    "cta": "Discuss Your Manufacturing Project",
    "image": asset('build-your-manufacturing-platform-with-mycloudpulse.webp'),
    "imageAlt": "Manufacturing IT platform for production, inventory, quality, and supply chain operations"
  },
  "intro": {
    "title": "Build Your Manufacturing Platform with MyCloudPulse",
    "description": "MyCloudPulse develops manufacturing software for production facilities, industrial businesses, and manufacturing companies. We connect production planning, inventory management, quality control, workforce scheduling, equipment monitoring, and supply chain operations into platforms tailored to your manufacturing processes.",
    "image": asset('build-your-manufacturing-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Manufacturing Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Manufacturing Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('industrial-worker-and-robotics-cutout.webp'),
    "imageAlt": "Ready to Build Your Manufacturing Solution"
  },
  "services": {
    "title": "Manufacturing IT Services Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your production, inventory, quality, equipment, and supply chain operations.",
    "items": [
      {
        "title": "Manufacturing ERP Development",
        "description": "Build enterprise resource planning systems that connect production, inventory, procurement, quality, and financial operations.",
        "image": asset('manufacturing-erp-development.webp'),
        "imageAlt": "Manufacturing ERP Development"
      },
      {
        "title": "Production Planning Software",
        "description": "Develop systems for production scheduling, capacity planning, work order management, and manufacturing resource planning.",
        "image": asset('production-planning-software.webp'),
        "imageAlt": "Production Planning Software"
      },
      {
        "title": "Quality Management Systems",
        "description": "Build quality control, inspection, testing, compliance tracking, and non-conformance management platforms.",
        "image": asset('quality-management-systems.webp'),
        "imageAlt": "Quality Management Systems"
      },
      {
        "title": "Inventory and Warehouse Management",
        "description": "Develop inventory tracking, warehouse operations, material requirements planning, and stock management systems.",
        "image": asset('inventory-and-warehouse-management.webp'),
        "imageAlt": "Inventory and Warehouse Management"
      },
      {
        "title": "IoT and Equipment Monitoring",
        "description": "Connect manufacturing equipment, sensors, and production lines for real-time monitoring, alerts, and performance tracking.",
        "image": asset('iot-and-equipment-monitoring.webp'),
        "imageAlt": "IoT and Equipment Monitoring"
      },
      {
        "title": "Manufacturing Analytics Platforms",
        "description": "Consolidate production, quality, inventory, and operational data into dashboards and reports for manufacturing decision-makers.",
        "image": asset('manufacturing-analytics-platforms.webp'),
        "imageAlt": "Manufacturing Analytics Platforms"
      }
    ]
  },
  "solutions": {
    "title": "Manufacturing Solutions We Build",
    "description": "We develop solutions for different manufacturing business models and operational needs, including:",
    "items": [
      {
        "title": "Manufacturing ERP Systems",
        "description": "Integrate production, inventory, procurement, quality, sales, and financial modules into a unified enterprise platform.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Production Management Platforms",
        "description": "Plan and track production schedules, work orders, material requirements, and manufacturing output.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Quality Management Systems",
        "description": "Manage inspections, testing protocols, compliance documentation, non-conformance reports, and corrective actions.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Supply Chain Management",
        "description": "Connect procurement, supplier management, logistics, and inventory across the manufacturing supply chain.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Industrial IoT Platforms",
        "description": "Collect and analyze data from manufacturing equipment, sensors, and production lines for monitoring and optimization.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "Manufacturing Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('manufacturing-platform-features.webp'),
    "imageAlt": "Manufacturing platform features",
    "items": [
      {
        "title": "Production Scheduling",
        "description": "Plan and manage production runs, capacity allocation, work orders, and manufacturing timelines."
      },
      {
        "title": "Inventory Tracking",
        "description": "Monitor raw materials, work-in-progress, finished goods, and components with stock levels and movement history."
      },
      {
        "title": "Quality Control",
        "description": "Record inspections, test results, quality metrics, and compliance documentation with traceability."
      },
      {
        "title": "Equipment Monitoring",
        "description": "Track equipment status, utilization, maintenance schedules, and performance indicators."
      },
      {
        "title": "Workforce Management",
        "description": "Manage shifts, assignments, skills, certifications, and labor tracking across production operations."
      }
    ]
  },
  "stakeholders": {
    "title": "Manufacturing Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "production-floor-app",
        "label": "Production Floor App",
        "intro": "Capabilities can include:",
        "points": [
          "Work orders",
          "Machine status",
          "Quality checks",
          "Inventory requests",
          "Shift schedules",
          "Safety checklists",
          "Production reports"
        ],
        "image": asset('production-floor-app.webp'),
        "imageAlt": "Manufacturing production floor app"
      },
      {
        "id": "plant-manager-dashboard",
        "label": "Plant Manager Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Production schedules",
          "Inventory levels",
          "Quality metrics",
          "Equipment status",
          "Workforce allocation",
          "Cost tracking",
          "Performance reports"
        ],
        "image": asset('plant-manager-dashboard.webp'),
        "imageAlt": "Manufacturing plant manager dashboard"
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
        "imageAlt": "Manufacturing admin dashboard"
      }
    ]
  },
  "features": {
    "title": "Manufacturing Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your manufacturing platform.",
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
    "title": "Manufacturing Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "ERP systems",
      "MES platforms",
      "SCADA systems",
      "IoT devices and sensors",
      "Accounting software",
      "CRM systems",
      "Supply chain platforms",
      "Quality management tools",
      "Equipment APIs",
      "Analytics platforms"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Manufacturing",
    "paragraphs": [
      "AI and analytics can help manufacturing teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Predictive maintenance",
      "Production optimization",
      "Quality defect detection",
      "Demand forecasting",
      "Inventory optimization",
      "Equipment performance analysis",
      "Supply chain analytics",
      "Energy consumption insights"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Manufacturing platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your manufacturing software developer"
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
    "title": "Our Manufacturing Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your production, inventory, quality, equipment, and supply chain operations, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test production workflows, inventory calculations, quality inspection records, equipment data, and work order management, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Manufacturing Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Manufacturing Companies",
      "Industrial Producers",
      "Factory Operators",
      "Production Facilities",
      "Contract Manufacturers",
      "Equipment Manufacturers",
      "Consumer Goods Manufacturers",
      "Automotive Parts Manufacturers"
    ],
    "closing": "The final platform is tailored to your production, inventory, quality, equipment, and supply chain operations, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Manufacturing Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your production, inventory, quality, equipment, and supply chain operations, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful manufacturing platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Manufacturing Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new manufacturing product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Manufacturing Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('industrial-worker-and-robotics-cutout.webp'),
    "imageAlt": "Build Your Manufacturing Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does manufacturing development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your production, inventory, quality, equipment, and supply chain operations before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a manufacturing platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your production, inventory, quality, equipment, and supply chain operations. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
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

