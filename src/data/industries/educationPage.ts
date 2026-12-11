import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/education/${name}`;

export const educationPage: IndustryPageData = {
  "slug": "education-app-development",
  "menuLabel": "Education",
  "seoTitle": "Education App Development Company",
  "seoDescription": "Build education platforms that connect learners, educators, institutions, and administrators through intuitive digital experiences. Our applications bring courses, assessments, communication, and academic management together for schools, universities, and edtech businesses.",
  "hero": {
    "title": "Education App Development Company",
    "description": "Build education platforms that connect learners, educators, institutions, and administrators through intuitive digital experiences. Our applications bring courses, assessments, communication, and academic management together for schools, universities, and edtech businesses.",
    "cta": "Discuss Your Education Project",
    "image": asset('education-app-development-solutions-built-around-your-learners.webp'),
    "imageAlt": "Education app development solutions built around learners, educators, and institutions"
  },
  "intro": {
    "title": "Education App Development Solutions Built Around Your Learners",
    "description": "MyCloudPulse develops education applications for schools, universities, coaching centers, corporate training providers, and edtech startups. We connect eLearning content, virtual classrooms, LMS features, assessments, student management, and analytics into platforms designed around your learning model and user groups.\n\nFrom course discovery and enrollment to live classes, assignments, and certificates, we design connected journeys for learners, educators, and administrators. The first release focuses on the learning activities and integrations your team needs most, with room for additional courses and user groups.",
    "image": asset('education-app-development-solutions-built-around-your-learners.webp'),
    "imageAlt": "Education App Development Solutions Built Around Your Learners"
  },
  "services": {
    "title": "Our Education App Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your learners, educators, courses, assessments, and institutional operations.",
    "items": [
      {
        "title": "eLearning App Development",
        "description": "Build applications for courses, lessons, educational videos, assessments, learning resources, self-paced learning, and personalized learning journeys.",
        "image": asset('elearning-app-development.webp'),
        "imageAlt": "eLearning App Development"
      },
      {
        "title": "Learning Management System Development",
        "description": "Develop LMS platforms for course management, student tracking, assessments, attendance, certifications, and academic performance.",
        "image": asset('learning-management-system-development.webp'),
        "imageAlt": "Learning Management System Development"
      },
      {
        "title": "Virtual Classroom Development",
        "description": "Create platforms for live digital learning with video sessions, screen sharing, presentations, discussions, attendance, and session recordings.",
        "image": asset('virtual-classroom-development.webp'),
        "imageAlt": "Virtual Classroom Development"
      },
      {
        "title": "Tuition and Online Coaching Apps",
        "description": "Build applications for live classes, recorded courses, assignments, mock tests, doubt solving, student communication, and performance tracking.",
        "image": asset('tuition-and-online-coaching-apps.webp'),
        "imageAlt": "Tuition and Online Coaching Apps"
      },
      {
        "title": "Corporate Training Platforms",
        "description": "Develop workforce learning platforms for employee onboarding, compliance training, professional development, skill assessments, and certifications.",
        "image": asset('corporate-training-platforms.webp'),
        "imageAlt": "Corporate Training Platforms"
      },
      {
        "title": "Education-to-Career Platforms",
        "description": "Connect learning with career development through skill-building programs, certification management, career resources, and portfolio creation.",
        "image": asset('education-to-career-platforms.webp'),
        "imageAlt": "Education-to-Career Platforms"
      }
    ]
  },
  "solutions": {
    "title": "Education Solutions We Build",
    "description": "We develop solutions for different education business models and operational needs, including:",
    "items": [
      {
        "title": "Online Learning Platforms",
        "description": "Create centralized learning environments for course discovery, content consumption, assessments, progress monitoring, and instructor communication.",
      },
      {
        "title": "Student Management Platforms",
        "description": "Digitize student registration, attendance, academic records, assignments, communication, and performance tracking.",
      },
      {
        "title": "Education Marketplaces",
        "description": "Build platforms where educators and institutions can publish courses and learners can discover, purchase, and complete educational programs.",
      },
      {
        "title": "Assessment and Examination Platforms",
        "description": "Develop online examination systems with quizzes, question banks, timed assessments, automated evaluation, and performance reports.",
      },
      {
        "title": "Education Management Software",
        "description": "Connect academic and administrative operations for institutions, training organizations, coaching centers, and education businesses.",
      }
    ]
  },
  "customer": {
    "title": "AI Features for Your Education App",
    "description": "Support course discovery, learning progress, and teaching workflows with AI features selected around your content and learning model. Educators stay in control of assessment and instructional decisions.",
    "image": asset('ai-features-for-your-education-app.webp'),
    "imageAlt": "AI Features for Your Education App",
    "items": [
      {
        "title": "Personalized Learning Paths",
        "description": "Suggest suitable lessons and courses using learner goals, completed activities, and progress, with educators able to review the recommendations."
      },
      {
        "title": "Learning Content Search",
        "description": "Help learners find relevant lessons and resources through natural-language queries grounded in your approved course content."
      },
      {
        "title": "Practice and Feedback Assistance",
        "description": "Offer practice prompts and draft feedback for educator review, with final grading and assessment decisions remaining with teaching staff."
      },
      {
        "title": "Learner Engagement Insights",
        "description": "Highlight incomplete lessons, missed assignments, and changes in activity so educators can decide where support may be useful."
      },
      {
        "title": "Course Content Assistance",
        "description": "Help instructors draft summaries, organize learning materials, and prepare question suggestions for review before publication."
      }
    ],
    "cta": "Discuss AI for Your Learning Platform"
  },
  "stakeholders": {
    "title": "Must-Have Education App Features",
    "description": "Give learners, educators, and administrators dedicated tools while keeping courses, assignments, and progress connected.",
    "panels": [
      {
        "id": "learner-app",
        "label": "Learner App",
        "intro": "Capabilities can include:",
        "points": [
          "Course catalog",
          "Lessons and videos",
          "Assignments",
          "Quizzes",
          "Progress tracking",
          "Certificates",
          "Communication"
        ],
        "image": asset('learner-app.webp'),
        "imageAlt": "Education learner app"
      },
      {
        "id": "educator-panel",
        "label": "Educator Panel",
        "intro": "Capabilities can include:",
        "points": [
          "Course management",
          "Content uploads",
          "Assessments",
          "Student lists",
          "Class scheduling",
          "Performance reports",
          "Communication"
        ],
        "image": asset('educator-panel.webp'),
        "imageAlt": "Education educator panel"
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
        "imageAlt": "Education admin dashboard"
      }
    ]
  },
  "features": {
    "title": "Benefits of Education App Development",
    "description": "Build a learning platform that makes content easier to access and gives your team the tools to deliver and improve educational programs.",
    "items": [
      {
        "title": "Flexible Learning Access",
        "description": "Let learners study recorded lessons, access resources, and complete activities across supported devices and schedules."
      },
      {
        "title": "Connected Teaching Workflows",
        "description": "Bring course publishing, class scheduling, assignments, and learner communication into a consistent workspace."
      },
      {
        "title": "Clear Learning Progress",
        "description": "Help learners and educators follow completed lessons, assessment results, and upcoming activities without switching between tools."
      },
      {
        "title": "Your Own Learning Brand",
        "description": "Present your courses and programs through an experience shaped around your institution, instructors, and audience."
      },
      {
        "title": "Room to Grow Your Programs",
        "description": "Plan for additional courses, cohorts, user roles, and integrations as your learning offering expands."
      },
      {
        "title": "Useful Program Insights",
        "description": "Review enrollment, participation, and completion data to identify where learners need support and courses need improvement."
      }
    ]
  },
  "integrations": {
    "title": "Education Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "LMS and academic platforms",
      "Student Information Systems",
      "Payment gateways",
      "Video conferencing services",
      "Authentication and identity providers",
      "Communication and notification services",
      "Analytics platforms",
      "Cloud storage and content services",
      "Calendar services",
      "Accessibility tools"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Education",
    "paragraphs": [
      "AI and analytics can help education teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Personalized learning recommendations",
      "Intelligent content search",
      "Automated assessment assistance",
      "Learning path suggestions",
      "Content organization assistance",
      "Student engagement analysis",
      "Academic performance analytics",
      "Administrative task support"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Work with our developers and designers to build course catalogs, learning journeys, assessments, and dedicated learner and educator tools around your requirements. We plan access controls, content delivery, and integrations as part of the product scope.",
      "Whether you are launching an edtech product or improving an institutional platform, we can help define a practical first release and support updates as your programs grow."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your education app developer",
    "cta": "Talk to Our Experts"
  },
  "stack": {
    "title": "Tech Stack of an Education App",
    "description": "We select mobile, frontend, backend, database, and cloud technologies around your courses, user roles, integrations, and expected usage.",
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
      }
    ]
  },
  "process": {
    "title": "Our Education App Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your learners, educators, courses, assessments, and institutional operations, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test course delivery, assessment workflows, student records, video sessions, and payment processing, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Education Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Schools and K-12 Institutions",
      "Colleges and Universities",
      "EdTech Startups",
      "Coaching and Test Preparation",
      "Professional Training Providers",
      "Corporate Training Departments",
      "Online Course Creators",
      "Education Nonprofits"
    ],
    "closing": ""
  },
  "why": {
    "title": "Why Partner with MyCloudPulse for Education App Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your learners, educators, courses, assessments, and institutional operations, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful education platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Your Next Learning Platform Starts Here",
    "paragraphs": [
      "Work with our education app development team to connect courses, live classes, assessments, and learner progress in one platform."
    ],
    "primaryCta": "Discuss Your Education App",
    "secondaryCta": "Discuss Your Project",
    "image": asset('your-next-learning-platform-starts-here-cta-2.webp'),
    "imageAlt": "Your Next Learning Platform Starts Here",
    "eyebrow": "Ready for what's next?"
  },
  "faqs": [
    {
      "q": "How much does education app development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your learners, educators, courses, assessments, and institutional operations before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build an education platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can you develop a custom LMS for schools or businesses?",
      "a": "Yes. A custom LMS can include course management, learner profiles, assessments, assignments, progress tracking, certifications, reporting, communication, role-based access, and integrations based on the organization’s requirements."
    },
    {
      "q": "Can the platform integrate with existing systems?",
      "a": "Yes. We can connect compatible systems through supported APIs and integration methods. Feasibility depends on provider access, data formats, permissions, and the workflows involved. We review these dependencies before committing to the integration scope."
    },
    {
      "q": "Do you provide post-launch support?",
      "a": "Yes. Support can include maintenance, bug fixes, security updates, compatibility improvements, integration monitoring, performance optimization, and additional features. The scope is agreed around the product’s needs and the systems it depends on."
    }
  ],
  "heroHighlights": [
    "Self-Paced & Live Learning",
    "Learner, Educator & Admin Panels",
    "Courses, Assessments & Certificates",
    "Personalized Learning Support",
    "LMS & Academic System Integrations"
  ],
  "heroFormHint": "Tell us your learners, learning model, and first release.",
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Turn Your Education App Idea Into a Learning Platform",
    "description": "Connect your courses, learners, and teaching teams with an education app built around your programs and first-release priorities.",
    "buttonLabel": "Discuss Your Learning Platform",
    "image": asset('turn-your-education-app-idea-into-a-learning-platform-cta-1.webp'),
    "imageAlt": "Turn Your Education App Idea Into a Learning Platform"
  }
};
