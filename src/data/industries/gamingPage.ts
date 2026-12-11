import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/gaming/${name}`;

export const gamingPage: IndustryPageData = {
  "slug": "mobile-game-app-development-services",
  "menuLabel": "Gaming",
  "seoTitle": "Mobile Game App Development",
  "seoDescription": "Build mobile games that engage players through compelling gameplay, social features, and monetization mechanics. Our game development services connect design, development, testing, and live operations for mobile gaming businesses.",
  "hero": {
    "title": "Mobile Game App Development",
    "description": "Build mobile games that engage players through compelling gameplay, social features, and monetization mechanics. Our game development services connect design, development, testing, and live operations for mobile gaming businesses.",
    "cta": "Discuss Your Gaming Project",
    "image": asset('build-your-gaming-platform-with-mycloudpulse.webp'),
    "imageAlt": "Mobile game development and interactive gaming experience"
  },
  "intro": {
    "title": "Build Your Gaming Platform with MyCloudPulse",
    "description": "MyCloudPulse develops mobile games for gaming studios, entertainment companies, and startups. We connect game design, development, backend services, multiplayer features, monetization, and analytics into complete game experiences designed around your target audience and platform.",
    "image": asset('build-your-gaming-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Gaming Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Gaming Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-gaming-solution.webp'),
    "imageAlt": "Ready to Build Your Gaming Solution"
  },
  "services": {
    "title": "Mobile Game App Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your gameplay, players, monetization, and platform performance.",
    "items": [
      {
        "title": "Game Design and Consulting",
        "description": "Define your game concept, target audience, core mechanics, art direction, and monetization strategy before development.",
        "image": asset('game-design-and-consulting.webp'),
        "imageAlt": "Game Design and Consulting"
      },
      {
        "title": "Mobile Game Development",
        "description": "Build 2D and 3D games for iOS and Android with engaging gameplay, controls, animations, and visual effects.",
        "image": asset('mobile-game-development.webp'),
        "imageAlt": "Mobile Game Development"
      },
      {
        "title": "Game Backend Development",
        "description": "Develop server infrastructure for player accounts, leaderboards, matchmaking, multiplayer sessions, and game data.",
        "image": asset('game-backend-development.webp'),
        "imageAlt": "Game Backend Development"
      },
      {
        "title": "Game UI/UX Design",
        "description": "Design intuitive game interfaces, menus, HUD elements, and onboarding experiences that keep players engaged.",
        "image": asset('game-ui-ux-design.webp'),
        "imageAlt": "Game UI/UX Design"
      },
      {
        "title": "Multiplayer Game Development",
        "description": "Build real-time and turn-based multiplayer experiences with matchmaking, chat, and competitive features.",
        "image": asset('multiplayer-game-development.webp'),
        "imageAlt": "Multiplayer Game Development"
      },
      {
        "title": "Game Support and Live Operations",
        "description": "Maintain games through updates, new content, events, bug fixes, and performance optimization.",
        "image": asset('game-support-and-live-operations.webp'),
        "imageAlt": "Game Support and Live Operations"
      }
    ]
  },
  "solutions": {
    "title": "Gaming Solutions We Build",
    "description": "We develop solutions for different gaming business models and operational needs, including:",
    "items": [
      {
        "title": "Casual Mobile Games",
        "description": "Build accessible, easy-to-learn games with simple mechanics, short sessions, and broad audience appeal.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Strategy and Puzzle Games",
        "description": "Develop games with deeper mechanics, progression systems, strategic decision-making, and problem-solving gameplay.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Multiplayer Games",
        "description": "Create competitive or cooperative multiplayer experiences with matchmaking, rankings, and social features.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Simulation and Role-Playing Games",
        "description": "Build immersive worlds with character progression, storylines, resource management, and exploration.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Social and Party Games",
        "description": "Develop games designed for group play, social interaction, and shared entertainment experiences.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "Gaming Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('gaming-platform-features.webp'),
    "imageAlt": "Gaming Platform Features",
    "items": [
      {
        "title": "Core Gameplay",
        "description": "Deliver engaging game mechanics, controls, visual feedback, and progression that keep players motivated."
      },
      {
        "title": "Player Accounts and Profiles",
        "description": "Support player registration, profiles, achievements, statistics, and cross-device progress synchronization."
      },
      {
        "title": "Leaderboards and Rankings",
        "description": "Track player scores, rankings, and competitive standings with global and friend-based leaderboards."
      },
      {
        "title": "Social Features",
        "description": "Enable friend lists, chat, team formation, gifting, and social sharing within the game experience."
      },
      {
        "title": "In-App Purchases and Monetization",
        "description": "Support virtual currency, item purchases, premium content, battle passes, and ad-based monetization."
      }
    ]
  },
  "stakeholders": {
    "title": "Gaming Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "player-app",
        "label": "Player App",
        "intro": "Capabilities can include:",
        "points": [
          "Gameplay",
          "Player profiles",
          "Leaderboards",
          "Social features",
          "In-app store",
          "Notifications",
          "Achievements"
        ],
        "image": asset('player-app.webp'),
        "imageAlt": "Gaming player app"
      },
      {
        "id": "game-management-dashboard",
        "label": "Game Management Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Player analytics",
          "Content management",
          "Event scheduling",
          "Monetization settings",
          "Moderation tools",
          "Performance metrics",
          "Revenue reports"
        ],
        "image": asset('game-management-dashboard.webp'),
        "imageAlt": "Game Management Dashboard"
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
        "imageAlt": "Gaming Admin Dashboard"
      }
    ]
  },
  "features": {
    "title": "Gaming Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your gaming platform.",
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
    "title": "Gaming Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "Game engines (Unity, Unreal)",
      "Payment and IAP services",
      "Ad networks",
      "Social media platforms",
      "Push notifications",
      "Analytics platforms",
      "Cloud gaming services",
      "Authentication services",
      "Multiplayer networking",
      "Content delivery networks"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Gaming",
    "paragraphs": [
      "AI and analytics can help gaming teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Player behavior analysis",
      "Difficulty balancing",
      "Content recommendations",
      "Churn prediction",
      "Matchmaking optimization",
      "Monetization analysis",
      "Player segmentation",
      "Game performance analytics"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Gaming platforms can hold personal, commercial, and operational information. We plan protection across user accounts, applications, APIs, integrations, and the underlying infrastructure.",
      "Our approach includes secure authentication, role-based access, encrypted communication, protected storage, access logging, and security testing. Specific privacy and industry requirements are established during discovery.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your gaming software developer"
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
            "name": "Unity"
          },
          {
            "name": "Unreal Engine"
          }
        ]
      }
    ]
  },
  "process": {
    "title": "Our Gaming Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your gameplay, players, monetization, and platform performance, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test gameplay mechanics, multiplayer sessions, in-app purchases, leaderboard updates, and player account management, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Gaming Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Mobile Gaming Studios",
      "Indie Game Developers",
      "Gaming Startups",
      "Entertainment Companies",
      "Educational Game Developers",
      "Social Gaming Companies",
      "Esports Organizations",
      "Brand Gamification Teams"
    ],
    "closing": "The final platform is tailored to your gameplay, players, monetization, and platform performance, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Gaming Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your gameplay, players, monetization, and platform performance, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful gaming platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Gaming Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new gaming product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Gaming Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-gaming-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Gaming Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does gaming development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your gameplay, players, monetization, and platform performance before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a gaming platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can the solution be customized for our business?",
      "a": "Yes. We can shape the applications, user roles, workflows, and reporting around your gameplay, players, monetization, and platform performance. Discovery helps distinguish essential first-release features from capabilities that can follow as the product develops."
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

