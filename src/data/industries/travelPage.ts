import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/travel/${name}`;

export const travelPage: IndustryPageData = {
  "slug": "travel-app-development",
  "menuLabel": "Travel",
  "seoTitle": "Travel App Development",
  "seoDescription": "Build travel applications that connect travelers with bookings, itineraries, accommodations, and experiences. Our solutions help travel businesses deliver connected digital experiences for planning, booking, and managing trips.",
  "hero": {
    "title": "Travel App Development",
    "description": "Build travel applications that connect travelers with bookings, itineraries, accommodations, and experiences. Our solutions help travel businesses deliver connected digital experiences for planning, booking, and managing trips.",
    "cta": "Discuss Your Travel Project",
    "image": asset('build-your-travel-platform-with-mycloudpulse.webp'),
    "imageAlt": "Travel booking, destination discovery, itinerary, and trip planning platform"
  },
  "intro": {
    "title": "Build Your Travel Platform with MyCloudPulse",
    "description": "MyCloudPulse develops travel applications for travel agencies, tour operators, hospitality businesses, OTAs, and travel startups. We connect booking, itinerary management, accommodation, transportation, local experiences, and traveler communication into platforms designed around your travel business model.",
    "image": asset('build-your-travel-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Travel Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Travel Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-travel-solution.webp'),
    "imageAlt": "Ready to Build Your Travel Solution"
  },
  "services": {
    "title": "Travel App Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your travelers, bookings, itineraries, and travel service providers.",
    "items": [
      {
        "title": "Travel App Consulting",
        "description": "Define your travel service model, target travelers, booking workflows, and first-release priorities before choosing the platform and architecture.",
        "image": asset('travel-app-consulting.webp'),
        "imageAlt": "Travel App Consulting"
      },
      {
        "title": "Travel Booking Platform Development",
        "description": "Build search, comparison, booking, and payment experiences for flights, hotels, activities, and travel packages.",
        "image": asset('travel-booking-platform-development.webp'),
        "imageAlt": "Travel Booking Platform Development"
      },
      {
        "title": "Travel App UI/UX Design",
        "description": "Design travel discovery, booking, and itinerary interfaces that make trip planning intuitive and enjoyable.",
        "image": asset('travel-app-ui-ux-design.webp'),
        "imageAlt": "Travel App UI/UX Design"
      },
      {
        "title": "Travel Platform Development",
        "description": "Develop web and mobile applications for travel listing, booking management, traveler accounts, and partner coordination.",
        "image": asset('travel-platform-development.webp'),
        "imageAlt": "Travel Platform Development"
      },
      {
        "title": "Travel Backend Development",
        "description": "Build booking engines, reservation management, pricing, availability, and payment processing infrastructure.",
        "image": asset('travel-backend-development.webp'),
        "imageAlt": "Travel Backend Development"
      },
      {
        "title": "Travel App Modernization",
        "description": "Improve existing travel applications with updated interfaces, better performance, and new booking features.",
        "image": asset('travel-app-modernisation.webp'),
        "imageAlt": "Travel App Modernization"
      }
    ]
  },
  "solutions": {
    "title": "Travel Solutions We Build",
    "description": "We develop solutions for different travel business models and operational needs, including:",
    "items": [
      {
        "title": "Online Travel Agency Platforms",
        "description": "Build comprehensive booking platforms for flights, hotels, car rentals, and travel packages with comparison and payment.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Tour and Activity Platforms",
        "description": "Connect travelers with local tours, activities, experiences, and adventure bookings.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Hotel and Accommodation Platforms",
        "description": "Manage property listings, room availability, pricing, reservations, and guest communication.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Travel Itinerary Management",
        "description": "Help travelers organize trips with flights, accommodations, activities, documents, and real-time updates.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Corporate Travel Platforms",
        "description": "Support business travel booking, approvals, expense management, policy compliance, and reporting.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "Travel Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('travel-platform-features.webp'),
    "imageAlt": "Travel Platform Features",
    "items": [
      {
        "title": "Travel Search and Discovery",
        "description": "Help travelers find flights, hotels, activities, and packages through search, filters, and recommendations."
      },
      {
        "title": "Booking and Reservations",
        "description": "Support search, selection, pricing, booking confirmation, and itinerary generation."
      },
      {
        "title": "Itinerary Management",
        "description": "Organize travel plans with flights, accommodations, activities, transfers, and important details."
      },
      {
        "title": "Traveler Profiles",
        "description": "Manage traveler preferences, booking history, loyalty points, documents, and payment methods."
      },
      {
        "title": "Reviews and Ratings",
        "description": "Enable traveler feedback on accommodations, activities, and services to support future booking decisions."
      }
    ]
  },
  "stakeholders": {
    "title": "Travel Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "traveler-app",
        "label": "Traveler App",
        "intro": "Capabilities can include:",
        "points": [
          "Search and booking",
          "Itineraries",
          "Reservations",
          "Travel documents",
          "Reviews",
          "Loyalty programs",
          "Notifications"
        ],
        "image": asset('traveler-app.webp'),
        "imageAlt": "Travel traveler app"
      },
      {
        "id": "partner-and-admin-dashboard",
        "label": "Partner and Admin Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Listings management",
          "Availability",
          "Pricing",
          "Booking management",
          "Customer records",
          "Revenue analytics",
          "Performance reports"
        ],
        "image": asset('partner-and-admin-dashboard.webp'),
        "imageAlt": "Travel partner and admin dashboard"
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
        "imageAlt": "Travel admin dashboard"
      }
    ]
  },
  "features": {
    "title": "Travel Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your travel platform.",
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
    "title": "Travel Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "Global Distribution Systems",
      "Airline and hotel APIs",
      "Payment gateways",
      "Maps and navigation services",
      "Weather services",
      "Currency exchange services",
      "Travel insurance providers",
      "Communication platforms",
      "Analytics platforms",
      "Identity verification services"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Travel",
    "paragraphs": [
      "AI and analytics can help travel teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Personalized travel recommendations",
      "Dynamic pricing assistance",
      "Demand forecasting",
      "Customer preference analysis",
      "Route optimization",
      "Review sentiment analysis",
      "Revenue management insights",
      "Traveler behavior analytics"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your travel software developer",
    "paragraphs": [
      "Travel platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ]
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
    "title": "Our Travel Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your travelers, bookings, itineraries, and travel service providers, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test search functionality, booking workflows, payment processing, itinerary management, and availability updates, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Travel Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Travel Agencies",
      "Tour Operators",
      "Hotel Chains",
      "Online Travel Agencies",
      "Travel Startups",
      "Corporate Travel Companies",
      "Adventure Travel Businesses",
      "Hospitality Groups"
    ],
    "closing": "The final platform is tailored to your travelers, bookings, itineraries, and travel service providers, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Travel Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your travelers, bookings, itineraries, and travel service providers, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful travel platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Travel Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new travel product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Travel Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-travel-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Travel Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does travel development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your travelers, bookings, itineraries, and travel service providers before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a travel platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your travelers, bookings, itineraries, and travel service providers. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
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

