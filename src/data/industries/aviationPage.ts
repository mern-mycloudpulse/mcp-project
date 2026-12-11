import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/aviation/${name}`;

export const aviationPage: IndustryPageData = {
  "slug": "aviation-software-development-services",
  "menuLabel": "Aviation",
  "seoTitle": "Aviation Software Development",
  "seoDescription": "Build aviation software that connects flight operations, crew management, passenger experiences, maintenance records, and ground services. Our solutions help airlines, airports, MROs, and aviation businesses manage their operations through connected digital platforms.",
  "hero": {
    "title": "Aviation Software Development",
    "description": "Build aviation software that connects flight operations, crew management, passenger experiences, maintenance records, and ground services. Our solutions help airlines, airports, MROs, and aviation businesses manage their operations through connected digital platforms.",
    "cta": "Discuss Your Aviation Project",
    "image": asset('build-your-aviation-platform-with-mycloudpulse.webp'),
    "imageAlt": "Aviation software platform for connected airline and airport operations"
  },
  "intro": {
    "title": "Build Your Aviation Platform with MyCloudPulse",
    "description": "MyCloudPulse develops aviation software for airlines, airports, ground handlers, maintenance organizations, charter operators, and aviation service providers. We connect booking, operations, crew scheduling, maintenance tracking, passenger services, and compliance into platforms designed around your operational requirements.",
    "image": asset('build-your-aviation-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Aviation Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Aviation Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-aviation-solution.webp'),
    "imageAlt": "Ready to Build Your Aviation Solution"
  },
  "services": {
    "title": "Aviation Software Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your flights, passengers, crew, aircraft, and regulatory requirements.",
    "items": [
      {
        "title": "Airline Operations Software",
        "description": "Develop systems for flight scheduling, route planning, crew assignments, aircraft utilization, and operational performance monitoring.",
        "image": asset('airline-operations-software.webp'),
        "imageAlt": "Airline Operations Software"
      },
      {
        "title": "Passenger Experience Applications",
        "description": "Build booking, check-in, boarding, flight tracking, loyalty, and communication applications for airline and airport passengers.",
        "image": asset('passenger-experience-applications.webp'),
        "imageAlt": "Passenger Experience Applications"
      },
      {
        "title": "MRO and Maintenance Software",
        "description": "Track aircraft maintenance, inspections, parts inventory, work orders, compliance records, and maintenance schedules.",
        "image": asset('mro-and-maintenance-software.webp'),
        "imageAlt": "MRO and Maintenance Software"
      },
      {
        "title": "Airport Management Systems",
        "description": "Connect terminal operations, gate assignments, ground handling, baggage systems, and passenger flow management.",
        "image": asset('airport-management-systems.webp'),
        "imageAlt": "Airport Management Systems"
      },
      {
        "title": "Crew Management Software",
        "description": "Manage crew scheduling, qualifications, duty hours, training records, and availability across flight operations.",
        "image": asset('crew-management-software.webp'),
        "imageAlt": "Crew Management Software"
      },
      {
        "title": "Aviation Analytics Platforms",
        "description": "Consolidate operational, financial, passenger, and performance data into dashboards and reports for aviation decision-makers.",
        "image": asset('aviation-analytics-platforms.webp'),
        "imageAlt": "Aviation Analytics Platforms"
      }
    ]
  },
  "solutions": {
    "title": "Aviation Solutions We Build",
    "description": "We develop solutions for different aviation business models and operational needs, including:",
    "items": [
      {
        "title": "Airline Management Platforms",
        "description": "Bring together scheduling, booking, crew management, fleet operations, revenue tracking, and customer services.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Airport Operations Systems",
        "description": "Coordinate gate management, ground services, passenger flow, security checkpoints, and terminal operations.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "MRO Management Platforms",
        "description": "Track maintenance activities, inspections, parts inventory, regulatory compliance, and work order management.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Charter and Private Aviation Apps",
        "description": "Manage booking, fleet scheduling, customer communication, trip planning, and operational coordination.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Aviation Training Platforms",
        "description": "Support pilot training, crew certification, compliance tracking, assessment management, and training records.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "Aviation Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('aviation-platform-features.webp'),
    "imageAlt": "Aviation Platform Features",
    "items": [
      {
        "title": "Flight Information Access",
        "description": "Present flight schedules, status updates, gate information, delays, and operational details to authorized users."
      },
      {
        "title": "Booking and Reservations",
        "description": "Support flight search, seat selection, fare information, booking confirmation, and itinerary management."
      },
      {
        "title": "Crew Scheduling and Compliance",
        "description": "Organize crew assignments, duty limits, qualification tracking, and availability across operations."
      },
      {
        "title": "Maintenance Tracking",
        "description": "Record aircraft inspections, service history, parts replacement, and compliance documentation."
      },
      {
        "title": "Passenger Communication",
        "description": "Deliver flight updates, boarding notifications, delay information, and service communications through supported channels."
      }
    ]
  },
  "stakeholders": {
    "title": "Aviation Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "passenger-app",
        "label": "Passenger App",
        "intro": "Capabilities can include:",
        "points": [
          "Flight booking",
          "Check-in",
          "Boarding passes",
          "Flight tracking",
          "Loyalty programs",
          "Travel documents",
          "Support requests"
        ],
        "image": asset('passenger-app.webp'),
        "imageAlt": "Aviation Passenger App"
      },
      {
        "id": "operations-dashboard",
        "label": "Operations Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Flight schedules",
          "Crew assignments",
          "Aircraft status",
          "Gate management",
          "Delay management",
          "Passenger manifests",
          "Performance reports"
        ],
        "image": asset('operations-dashboard.webp'),
        "imageAlt": "Aviation Operations Dashboard"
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
        "imageAlt": "Aviation Admin Dashboard"
      }
    ]
  },
  "features": {
    "title": "Aviation Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your aviation platform.",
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
    "title": "Aviation Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "Global Distribution Systems",
      "Airline reservation systems",
      "Airport information systems",
      "Payment gateways",
      "Identity verification services",
      "Weather data services",
      "Maps and navigation",
      "Communication platforms",
      "Regulatory databases",
      "Analytics platforms"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Aviation",
    "paragraphs": [
      "AI and analytics can help aviation teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Flight delay prediction",
      "Crew scheduling optimization",
      "Demand forecasting",
      "Maintenance prediction assistance",
      "Passenger service analysis",
      "Route performance analysis",
      "Operational efficiency insights",
      "Revenue management assistance"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Aviation platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your aviation software developer"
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
          },
          {
            "name": "Angular"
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
    "title": "Our Aviation Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your flights, passengers, crew, aircraft, and regulatory requirements, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test booking flows, crew assignments, maintenance records, flight scheduling, and passenger notifications, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Aviation Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Airlines",
      "Airports",
      "MRO Organizations",
      "Ground Handling Companies",
      "Charter Operators",
      "Aviation Service Providers",
      "Flight Training Organizations",
      "Aviation Technology Companies"
    ],
    "closing": "The final platform is tailored to your flights, passengers, crew, aircraft, and regulatory requirements, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Aviation Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your flights, passengers, crew, aircraft, and regulatory requirements, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful aviation platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Aviation Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new aviation product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Aviation Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-aviation-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Aviation Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does aviation development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your flights, passengers, crew, aircraft, and regulatory requirements before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a aviation platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your flights, passengers, crew, aircraft, and regulatory requirements. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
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

