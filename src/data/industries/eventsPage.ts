import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/events/${name}`;

export const eventsPage: IndustryPageData = {
  "slug": "event-app-development",
  "menuLabel": "Events",
  "seoTitle": "Event App Development",
  "seoDescription": "Build event applications that connect organizers, attendees, sponsors, and speakers through practical digital experiences. Our solutions bring event discovery, registration, ticketing, scheduling, and engagement together for conferences, exhibitions, and live events.",
  "hero": {
    "title": "Event App Development",
    "description": "Build event applications that connect organizers, attendees, sponsors, and speakers through practical digital experiences. Our solutions bring event discovery, registration, ticketing, scheduling, and engagement together for conferences, exhibitions, and live events.",
    "cta": "Discuss Your Events Project",
    "image": asset('build-your-events-platform-with-mycloudpulse.webp'),
    "imageAlt": 'Event app platform for registration, ticketing, scheduling, and attendee engagement'
  },
  "intro": {
    "title": "Build Your Events Platform with MyCloudPulse",
    "description": "MyCloudPulse develops event applications for conference organizers, exhibition companies, corporate event teams, venues, and event technology startups. We connect registration, ticketing, scheduling, attendee networking, sponsor management, and analytics into platforms designed around your event format and audience.",
    "image": asset('build-your-events-platform-with-mycloudpulse.webp'),
    "imageAlt": 'Build Your Events Platform with MyCloudPulse'
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Events Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-events-solution-cta-1.webp'),
    "imageAlt": "Ready to Build Your Events Solution"
  },
  "services": {
    "title": "Event App Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your events, attendees, speakers, sponsors, and venue logistics.",
    "items": [
      {
        "title": "Event App Consulting",
        "description": "Define your event format, attendee experience, ticketing model, and first-release priorities before choosing the platform and architecture.",
        "image": asset('event-app-consulting.webp'),
        "imageAlt": "Event App Consulting"
      },
      {
        "title": "Event Registration and Ticketing",
        "description": "Build registration flows, ticket types, pricing, group bookings, early-bird offers, and payment processing.",
        "image": asset('event-registration-and-ticketing.webp'),
        "imageAlt": "Event Registration and Ticketing"
      },
      {
        "title": "Event App UI/UX Design",
        "description": "Design clear event schedules, venue maps, speaker profiles, and networking interfaces that help attendees navigate the event experience.",
        "image": asset('event-app-ui-ux-design.webp'),
        "imageAlt": "Event App UI/UX Design"
      },
      {
        "title": "Event Platform Development",
        "description": "Develop web and mobile applications with event listings, schedules, speaker profiles, sponsor pages, and attendee features.",
        "image": asset('event-platform-development.webp'),
        "imageAlt": "Event Platform Development"
      },
      {
        "title": "Virtual and Hybrid Event Platforms",
        "description": "Build platforms supporting live streaming, virtual booths, online networking, chat, and hybrid event coordination.",
        "image": asset('virtual-and-hybrid-event-platforms.webp'),
        "imageAlt": "Virtual and Hybrid Event Platforms"
      },
      {
        "title": "Event App Support",
        "description": "Maintain the application through updates, feature improvements, and support for recurring events.",
        "image": asset('event-app-support.webp'),
        "imageAlt": "Event App Support"
      }
    ]
  },
  "solutions": {
    "title": "Events Solutions We Build",
    "description": "We develop solutions for different events business models and operational needs, including:",
    "items": [
      {
        "title": "Conference and Summit Apps",
        "description": "Manage multi-track schedules, speaker sessions, attendee registration, networking, and sponsor visibility.",
        "image": ''
      },
      {
        "title": "Exhibition and Trade Show Platforms",
        "description": "Connect exhibitors, booth management, attendee discovery, lead scanning, and floor plans.",
        "image": ''
      },
      {
        "title": "Corporate Event Management",
        "description": "Support internal events, team activities, company gatherings, and corporate communication around events.",
        "image": ''
      },
      {
        "title": "Ticketing and Registration Platforms",
        "description": "Handle event discovery, ticket sales, seating, access control, and attendee management.",
        "image": ''
      },
      {
        "title": "Community and Networking Event Apps",
        "description": "Build platforms for meetups, industry gatherings, and professional networking events.",
        "image": ''
      }
    ]
  },
  "customer": {
    "title": "Events Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('events-platform-features.webp'),
    "imageAlt": "Events platform features",
    "items": [
      {
        "title": "Event Discovery and Registration",
        "description": "Help attendees find events, view details, register, select tickets, and receive confirmations."
      },
      {
        "title": "Schedule and Agenda Management",
        "description": "Present event schedules, session details, speaker information, and personalized agendas."
      },
      {
        "title": "Attendee Networking",
        "description": "Enable attendee profiles, messaging, meeting scheduling, and contact exchange during events."
      },
      {
        "title": "Sponsor and Exhibitor Visibility",
        "description": "Give sponsors and exhibitors dedicated pages, branding, lead capture, and engagement tracking."
      },
      {
        "title": "Live Event Features",
        "description": "Support live polling, Q&A sessions, notifications, check-in, and real-time event updates."
      }
    ]
  },
  "stakeholders": {
    "title": "Events Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "attendee-app",
        "label": "Attendee App",
        "intro": "Capabilities can include:",
        "points": [
          "Event schedules",
          "Session details",
          "Speaker profiles",
          "Networking",
          "Notifications",
          "Venue maps",
          "Personal agenda"
        ],
        "image": asset('attendee-app.webp'),
        "imageAlt": "Events attendee app"
      },
      {
        "id": "organizer-dashboard",
        "label": "Organizer Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Event setup",
          "Registration management",
          "Attendee lists",
          "Speaker coordination",
          "Sponsor management",
          "Analytics",
          "Revenue reports"
        ],
        "image": asset('organizer-dashboard.webp'),
        "imageAlt": "Events organizer dashboard"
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
        "imageAlt": "Events admin dashboard"
      }
    ]
  },
  "features": {
    "title": "Events Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your events platform.",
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
    "title": "Events Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "Payment gateways",
      "Calendar services",
      "Video conferencing platforms",
      "Email and SMS services",
      "CRM systems",
      "Social media platforms",
      "Maps and venue services",
      "Badge and check-in systems",
      "Analytics platforms",
      "Push notifications"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Events",
    "paragraphs": [
      "AI and analytics can help events teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Attendee recommendations",
      "Session scheduling assistance",
      "Engagement analysis",
      "Lead scoring for sponsors",
      "Networking suggestions",
      "Event performance insights",
      "Registration trend analysis",
      "Content recommendation"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Events platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your event app developer"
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
    "title": "Our Events Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your events, attendees, speakers, sponsors, and venue logistics, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test registration workflows, ticket purchases, schedule management, attendee networking, and check-in processes, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Events Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Conference Organizers",
      "Exhibition Companies",
      "Corporate Event Teams",
      "Event Venues",
      "Event Technology Startups",
      "Professional Associations",
      "Community Organizations",
      "Festival Organizers"
    ],
    "closing": "The final platform is tailored to your events, attendees, speakers, sponsors, and venue logistics, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Events Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your events, attendees, speakers, sponsors, and venue logistics, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful events platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Events Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new events product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Events Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-events-solution-with-mycloudpulse-cta-2.webp'),
    "imageAlt": "Build Your Events Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does events development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your events, attendees, speakers, sponsors, and venue logistics before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a events platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your events, attendees, speakers, sponsors, and venue logistics. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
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

