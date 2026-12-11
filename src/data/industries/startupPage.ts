import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/startup/${name}`;

export const startupPage: IndustryPageData = {
  "slug": "startup-app-development",
  "menuLabel": "Startup",
  "seoTitle": "Startup App Development",
  "seoDescription": "Build your startup product with a development partner that understands early-stage priorities. Our services help startups move from idea to MVP to growth-stage product with practical technology decisions and focused development.",
  "hero": {
    "title": "Startup App Development",
    "description": "Build your startup product with a development partner that understands early-stage priorities. Our services help startups move from idea to MVP to growth-stage product with practical technology decisions and focused development.",
    "cta": "Discuss Your Startup Project",
    "image": asset('build-your-startup-platform-with-mycloudpulse.webp'),
    "imageAlt": "Startup app development workspace for launching and scaling digital products"
  },
  "intro": {
    "title": "Build Your Startup Platform with MyCloudPulse",
    "description": "MyCloudPulse develops applications for startups at different stages of growth. We connect product strategy, MVP development, UI/UX design, full-stack development, and post-launch optimization into an approach designed around your startup goals, timeline, and resources.",
    "image": asset('build-your-startup-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Startup Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Startup Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-startup-solution.webp'),
    "imageAlt": "Ready to Build Your Startup Solution"
  },
  "services": {
    "title": "Startup App Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your product concept, target users, MVP scope, and growth priorities.",
    "items": [
      {
        "title": "Startup Product Consulting",
        "description": "Define your product concept, target users, core features, technical approach, and MVP scope before development.",
        "image": asset('startup-product-consulting.webp'),
        "imageAlt": "Startup Product Consulting"
      },
      {
        "title": "MVP Development",
        "description": "Build a focused first version of your product with the essential features needed to validate your idea and engage early users.",
        "image": asset('mvp-development.webp'),
        "imageAlt": "MVP Development"
      },
      {
        "title": "Startup UI/UX Design",
        "description": "Design clear, engaging interfaces that communicate your product value and make early adoption easy.",
        "image": asset('startup-ui-ux-design.webp'),
        "imageAlt": "Startup UI/UX Design"
      },
      {
        "title": "Full-Stack Development",
        "description": "Build web and mobile applications with frontend, backend, APIs, databases, and integrations for your startup product.",
        "image": asset('full-stack-development.webp'),
        "imageAlt": "Full-Stack Development"
      },
      {
        "title": "Startup Backend and Infrastructure",
        "description": "Set up scalable cloud infrastructure, APIs, databases, and DevOps practices suited to startup growth patterns.",
        "image": asset('startup-backend-and-infrastructure.webp'),
        "imageAlt": "Startup Backend and Infrastructure"
      },
      {
        "title": "Product Iteration and Scaling",
        "description": "Improve your product based on user feedback, analytics, and growth requirements with ongoing development support.",
        "image": asset('product-iteration-and-scaling.webp'),
        "imageAlt": "Product Iteration and Scaling"
      }
    ]
  },
  "solutions": {
    "title": "Startup Solutions We Build",
    "description": "We develop solutions for different startup business models and operational needs, including:",
    "items": [
      {
        "title": "Consumer Applications",
        "description": "Build user-facing applications for marketplace, social, content, communication, and consumer service startups.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "SaaS Platforms",
        "description": "Develop software-as-a-service products with multi-tenant architecture, subscription billing, and self-service onboarding.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Marketplace Platforms",
        "description": "Connect buyers and sellers, service providers and customers, or other parties through discovery, transactions, and management.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "On-Demand Service Apps",
        "description": "Build platforms connecting customers with real-time services through booking, matching, tracking, and payments.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Enterprise and B2B Products",
        "description": "Develop business-focused tools, dashboards, workflow platforms, and integrations for enterprise customers.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "Startup Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('startup-platform-features.webp'),
    "imageAlt": "Startup Platform Features",
    "items": [
      {
        "title": "User Onboarding",
        "description": "Design clear registration and first-use experiences that help new users understand and engage with your product quickly."
      },
      {
        "title": "Core Product Experience",
        "description": "Build the primary features and workflows that deliver your product value proposition."
      },
      {
        "title": "User Accounts and Profiles",
        "description": "Support user registration, authentication, profile management, and preferences."
      },
      {
        "title": "Notifications and Communication",
        "description": "Keep users engaged with relevant push notifications, in-app messages, and communication features."
      },
      {
        "title": "Analytics and Insights",
        "description": "Track user behavior, feature usage, and product metrics to inform development priorities."
      }
    ]
  },
  "stakeholders": {
    "title": "Startup Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "user-app",
        "label": "User App",
        "intro": "Capabilities can include:",
        "points": [
          "Core features",
          "User profiles",
          "Notifications",
          "Settings",
          "Communication",
          "Activity history",
          "Help and support"
        ],
        "image": asset('user-app.webp'),
        "imageAlt": "Startup User App"
      },
      {
        "id": "project-management-dashboard",
        "label": "Admin Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "User management",
          "Content management",
          "Analytics",
          "Settings",
          "Notifications",
          "Revenue tracking",
          "Support management"
        ],
        "image": asset('admin-dashboard.webp'),
        "imageAlt": "Startup Admin Dashboard"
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
        "image": asset('admin-dashboard-1.webp'),
        "imageAlt": "Startup Admin Dashboard"
      }
    ]
  },
  "features": {
    "title": "Startup Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your startup platform.",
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
    "title": "Startup Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "Payment gateways",
      "Authentication services",
      "Email and SMS services",
      "Push notifications",
      "Cloud storage",
      "Analytics platforms",
      "Maps and location services",
      "Social media APIs",
      "Communication platforms",
      "Third-party APIs"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Startup",
    "paragraphs": [
      "AI and analytics can help startup teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "User behavior analysis",
      "Feature usage insights",
      "Engagement optimization",
      "Retention analysis",
      "Conversion funnel analysis",
      "Growth pattern detection",
      "Customer segmentation",
      "Product performance analytics"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Startup platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your startup software developer"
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
          }
        ]
      },
      {
        "label": "Frontend",
        "items": [
          {
            "name": "React"
          }
        ]
      },
      {
        "label": "Specialized",
        "items": [
          {
            "name": "Unity"
          },
          {
            "name": "DASH"
          }
        ]
      }
    ]
  },
  "process": {
    "title": "Our Startup Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your product concept, target users, MVP scope, and growth priorities, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test user registration, core workflows, payment processing, notification delivery, and performance under load, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Startup Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Pre-Seed and Seed Startups",
      "Series A Startups",
      "Technology Startups",
      "FinTech Startups",
      "HealthTech Startups",
      "EdTech Startups",
      "SaaS Startups",
      "Marketplace Startups"
    ],
    "closing": "The final platform is tailored to your product concept, target users, MVP scope, and growth priorities, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Startup Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your product concept, target users, MVP scope, and growth priorities, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful startup platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Startup Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new startup product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Startup Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-startup-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Startup Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does startup development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your product concept, target users, MVP scope, and growth priorities before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a startup platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can you build an MVP within a limited budget?",
      "a": "Yes. We can define a focused MVP scope around the essential features needed to test your product idea. Discovery helps identify the minimum set of workflows, screens, and integrations that demonstrate the core value before committing to a larger development scope."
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

