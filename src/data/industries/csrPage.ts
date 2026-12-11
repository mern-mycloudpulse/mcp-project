import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/csr/${name}`;

export const csrPage: IndustryPageData = {
  "slug": "csr-technology-services",
  "menuLabel": "CSR",
  "seoTitle": "CSR Technology Services",
  "seoDescription": "Build CSR platforms that help organizations manage social impact programs, volunteering, donations, sustainability reporting, and community engagement. Our solutions connect corporate social responsibility activities with measurable outcomes.",
  "hero": {
    "title": "CSR Technology Services",
    "description": "Build CSR platforms that help organizations manage social impact programs, volunteering, donations, sustainability reporting, and community engagement. Our solutions connect corporate social responsibility activities with measurable outcomes.",
    "cta": "Discuss Your CSR Project",
    "image": asset('build-your-csr-platform-with-mycloudpulse.webp'),
    "imageAlt": "CSR technology platform for measurable community and sustainability programs"
  },
  "intro": {
    "title": "Build Your CSR Platform with MyCloudPulse",
    "description": "MyCloudPulse develops CSR technology solutions for corporations, nonprofits, foundations, and social enterprises. We connect program management, volunteer coordination, donation tracking, impact measurement, and reporting into platforms designed around your social responsibility goals and stakeholder communication.",
    "image": asset('build-your-csr-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your CSR Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your CSR Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-csr-solution.webp'),
    "imageAlt": "Ready to Build Your CSR Solution"
  },
  "services": {
    "title": "CSR Technology Services Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your programs, volunteers, donations, impact, and stakeholder reporting.",
    "items": [
      {
        "title": "CSR Platform Consulting",
        "description": "Define your CSR objectives, program structure, stakeholder requirements, and technology priorities before choosing the platform scope.",
        "image": asset('csr-platform-consulting.webp'),
        "imageAlt": "CSR Platform Consulting"
      },
      {
        "title": "CSR Program Management Software",
        "description": "Build platforms for managing CSR initiatives, projects, budgets, partners, and impact tracking.",
        "image": asset('csr-program-management-software.webp'),
        "imageAlt": "CSR Program Management Software"
      },
      {
        "title": "Volunteer Management Platforms",
        "description": "Develop systems for volunteer registration, assignment, scheduling, communication, and activity tracking.",
        "image": asset('volunteer-management-platforms.webp'),
        "imageAlt": "Volunteer Management Platforms"
      },
      {
        "title": "Donation and Fundraising Platforms",
        "description": "Build donation processing, campaign management, donor communication, and financial reporting platforms.",
        "image": asset('donation-and-fundraising-platforms.webp'),
        "imageAlt": "Donation and Fundraising Platforms"
      },
      {
        "title": "CSR Reporting and Analytics",
        "description": "Develop dashboards and reports for CSR activities, social impact, sustainability metrics, and stakeholder communication.",
        "image": asset('csr-reporting-and-analytics.webp'),
        "imageAlt": "CSR Reporting and Analytics"
      },
      {
        "title": "CSR Platform Modernization",
        "description": "Improve existing CSR platforms with updated interfaces, better reporting, and enhanced program management features.",
        "image": asset('csr-platform-modernisation.webp'),
        "imageAlt": "CSR Platform Modernization"
      }
    ]
  },
  "solutions": {
    "title": "CSR Solutions We Build",
    "description": "We develop solutions for different csr business models and operational needs, including:",
    "items": [
      {
        "title": "CSR Management Platforms",
        "description": "Bring together program planning, budgeting, partner management, activity tracking, and impact reporting.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Volunteer Engagement Platforms",
        "description": "Connect organizations with volunteers through registration, opportunity matching, scheduling, and recognition.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Donation and Giving Platforms",
        "description": "Process donations, manage campaigns, track funds, and provide donor communication and reporting.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Impact Measurement Systems",
        "description": "Track social, environmental, and community impact metrics against organizational goals and reporting frameworks.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Sustainability Reporting Platforms",
        "description": "Compile sustainability data, ESG metrics, and compliance information for stakeholder reporting.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "CSR Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('csr-platform-features.webp'),
    "imageAlt": "CSR Platform Features",
    "items": [
      {
        "title": "Program Management",
        "description": "Plan, track, and manage CSR programs, projects, budgets, timelines, and partner activities."
      },
      {
        "title": "Volunteer Coordination",
        "description": "Manage volunteer registration, profiles, assignments, schedules, hours, and activity records."
      },
      {
        "title": "Donation Processing",
        "description": "Accept and track donations, pledges, recurring gifts, and campaign contributions."
      },
      {
        "title": "Impact Tracking",
        "description": "Record and measure social impact, beneficiary outcomes, and program effectiveness."
      },
      {
        "title": "Reporting and Communication",
        "description": "Generate reports for stakeholders, regulators, and public communication on CSR activities and outcomes."
      }
    ]
  },
  "stakeholders": {
    "title": "CSR Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "volunteer-app",
        "label": "Volunteer App",
        "intro": "Capabilities can include:",
        "points": [
          "Available opportunities",
          "Registrations",
          "Schedules",
          "Activity logging",
          "Team communication",
          "Impact updates",
          "Certificates"
        ],
        "image": asset('volunteer-app.webp'),
        "imageAlt": "CSR Volunteer App"
      },
      {
        "id": "csr-manager-dashboard",
        "label": "CSR Manager Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Programs",
          "Budgets",
          "Volunteer management",
          "Donation tracking",
          "Partner coordination",
          "Impact metrics",
          "Stakeholder reports"
        ],
        "image": asset('csr-manager-dashboard.webp'),
        "imageAlt": "CSR Manager Dashboard"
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
        "imageAlt": "CSR Admin Dashboard"
      }
    ]
  },
  "features": {
    "title": "CSR Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your csr platform.",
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
    "title": "CSR Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "Payment gateways",
      "Email and SMS services",
      "CRM systems",
      "HR systems",
      "Accounting software",
      "Calendar services",
      "Maps and location services",
      "Analytics platforms",
      "Social media platforms",
      "Reporting tools"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for CSR",
    "paragraphs": [
      "AI and analytics can help csr teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Impact prediction",
      "Volunteer matching",
      "Program effectiveness analysis",
      "Donor engagement insights",
      "Sustainability trend analysis",
      "Budget optimization",
      "Community needs analysis",
      "Reporting assistance"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "CSR platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your CSR software developer"
  },
  "stack": {
    "title": "Technology Stack",
    "description": "We select the stack according to platform needs, existing systems, integration constraints, performance requirements, and maintainability.",
    "groups": [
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
    "title": "Our CSR Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your programs, volunteers, donations, impact, and stakeholder reporting, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test program tracking, volunteer assignments, donation processing, impact measurement, and report generation, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our CSR Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Corporations",
      "Nonprofits",
      "Foundations",
      "Social Enterprises",
      "Government Agencies",
      "Educational Institutions",
      "Community Organizations",
      "International Development Organizations"
    ],
    "closing": "The final platform is tailored to your programs, volunteers, donations, impact, and stakeholder reporting, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for CSR Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your programs, volunteers, donations, impact, and stakeholder reporting, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful csr platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your CSR Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new csr product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our CSR Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-csr-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your CSR Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does csr development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your programs, volunteers, donations, impact, and stakeholder reporting before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a csr platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your programs, volunteers, donations, impact, and stakeholder reporting. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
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

