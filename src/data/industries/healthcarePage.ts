import type { IndustryPageData } from './industryPageTypes';

const asset = (name: string) => `/images/industries/healthcare/${name}`;

export const healthcarePage: IndustryPageData = {
  "slug": "healthcare",
  "menuLabel": "Healthcare",
  "seoTitle": "Healthcare Software Development",
  "seoDescription": "Build healthcare software that connects patients, providers, clinics, and health records through secure digital platforms. Our solutions help healthcare organizations manage appointments, consultations, medical records, billing, and care coordination.",
  "hero": {
    "title": "Healthcare Software Development",
    "description": "Build healthcare software that connects patients, providers, clinics, and health records through secure digital platforms. Our solutions help healthcare organizations manage appointments, consultations, medical records, billing, and care coordination.",
    "cta": "Discuss Your Healthcare Project",
    "image": asset('build-your-healthcare-platform-with-mycloudpulse.webp'),
    "imageAlt": "Healthcare software platform connecting patient care, clinical workflows, and analytics"
  },
  "intro": {
    "title": "Build Your Healthcare Platform with MyCloudPulse",
    "description": "MyCloudPulse develops healthcare applications for hospitals, clinics, telehealth providers, pharmacies, diagnostics labs, and health-tech startups. We connect patient engagement, clinical workflows, electronic health records, telemedicine, billing, and compliance into platforms designed around your care model and regulatory requirements.",
    "image": asset('build-your-healthcare-platform-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Healthcare Platform with MyCloudPulse"
  },
  "servicesCta": {
    "eyebrow": "Ready to build",
    "title": "Ready to Build Your Healthcare Solution",
    "description": "Share your goals and we will map a practical scope, timeline, and estimate — so you can move from idea to a working product with confidence.",
    "buttonLabel": "Get a Free Quote!",
    "image": asset('ready-to-build-your-healthcare-solution.webp'),
    "imageAlt": "Ready to Build Your Healthcare Solution"
  },
  "services": {
    "title": "Healthcare Software Development Services",
    "description": "Our services cover product planning, UI/UX design, development, integration, testing, deployment, and ongoing support. We shape the scope around your patients, providers, clinical workflows, and regulatory requirements.",
    "items": [
      {
        "title": "Telemedicine Platform Development",
        "description": "Build secure video consultation, chat, appointment scheduling, prescription management, and patient communication platforms.",
        "image": asset('telemedicine-platform-development.webp'),
        "imageAlt": "Telemedicine Platform Development"
      },
      {
        "title": "EHR and EMR Development",
        "description": "Develop electronic health and medical record systems for patient data management, clinical documentation, and care coordination.",
        "image": asset('ehr-and-emr-development.webp'),
        "imageAlt": "EHR and EMR Development"
      },
      {
        "title": "Hospital Management Software",
        "description": "Connect patient registration, appointments, bed management, billing, pharmacy, laboratory, and administrative workflows.",
        "image": asset('hospital-management-software.webp'),
        "imageAlt": "Hospital Management Software"
      },
      {
        "title": "Patient Engagement Applications",
        "description": "Create patient portals and mobile apps for appointments, health records, prescriptions, lab results, and provider communication.",
        "image": asset('patient-engagement-applications.webp'),
        "imageAlt": "Patient Engagement Applications"
      },
      {
        "title": "Clinical Decision Support Systems",
        "description": "Build tools that present relevant patient information, clinical guidelines, and alerts to support healthcare provider decisions.",
        "image": asset('clinical-decision-support-systems.webp'),
        "imageAlt": "Clinical Decision Support Systems"
      },
      {
        "title": "Healthcare Analytics Platforms",
        "description": "Consolidate clinical, operational, and financial data into dashboards and reports for healthcare administrators and providers.",
        "image": asset('healthcare-analytics-platforms.webp'),
        "imageAlt": "Healthcare Analytics Platforms"
      }
    ]
  },
  "solutions": {
    "title": "Healthcare Solutions We Build",
    "description": "We develop solutions for different healthcare business models and operational needs, including:",
    "items": [
      {
        "title": "Telemedicine Platforms",
        "description": "Connect patients and providers through video consultations, messaging, prescription management, and follow-up workflows.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Hospital Management Systems",
        "description": "Bring together patient registration, scheduling, billing, pharmacy, laboratory, and departmental operations.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Patient Health Portals",
        "description": "Give patients access to health records, appointments, prescriptions, lab results, and provider communication.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Pharmacy Management Systems",
        "description": "Track prescriptions, inventory, dispensing, billing, and regulatory compliance for pharmacy operations.",
        "image": '',
        "imageAlt": ''
      },
      {
        "title": "Clinical Research Platforms",
        "description": "Support study management, participant tracking, data collection, consent workflows, and research analytics.",
        "image": '',
        "imageAlt": ''
      }
    ]
  },
  "customer": {
    "title": "Healthcare Platform Features",
    "description": "The core experience should help users complete important tasks with clear information, simple navigation, and access appropriate to their role.",
    "image": asset('healthcare-platform-features.webp'),
    "imageAlt": "Healthcare Platform Features",
    "items": [
      {
        "title": "Patient Registration and Profiles",
        "description": "Manage patient demographics, medical history, insurance information, and consent documentation."
      },
      {
        "title": "Appointment Scheduling",
        "description": "Support booking, rescheduling, waitlists, provider availability, and automated reminders."
      },
      {
        "title": "Medical Records Access",
        "description": "Provide authorized access to clinical notes, diagnoses, lab results, imaging, and treatment history."
      },
      {
        "title": "Prescription Management",
        "description": "Support electronic prescribing, medication history, refill requests, and pharmacy communication."
      },
      {
        "title": "Billing and Insurance",
        "description": "Process charges, insurance claims, co-payments, and financial statements for healthcare services."
      }
    ]
  },
  "stakeholders": {
    "title": "Healthcare Apps and Management Tools",
    "description": "A connected platform gives each user group the tools it needs while keeping shared information consistent across workflows.",
    "panels": [
      {
        "id": "patient-app",
        "label": "Patient App",
        "intro": "Capabilities can include:",
        "points": [
          "Appointments",
          "Health records",
          "Prescriptions",
          "Lab results",
          "Provider messaging",
          "Telemedicine sessions",
          "Health reminders"
        ],
        "image": asset('patient-app.webp'),
        "imageAlt": "Healthcare Patient App"
      },
      {
        "id": "provider-dashboard",
        "label": "Provider Dashboard",
        "intro": "Capabilities can include:",
        "points": [
          "Patient lists",
          "Clinical notes",
          "Appointments",
          "Prescriptions",
          "Lab orders",
          "Referrals",
          "Care coordination"
        ],
        "image": asset('provider-dashboard.webp'),
        "imageAlt": "Healthcare Provider Dashboard"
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
        "imageAlt": "Healthcare Admin Dashboard"
      }
    ]
  },
  "features": {
    "title": "Healthcare Features That Matter",
    "description": "We prioritize practical capabilities that improve everyday workflows, coordination, and visibility across your healthcare platform.",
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
    "title": "Healthcare Integrations",
    "paragraphs": [
      "The platform can connect with compatible business systems and third-party services through supported APIs and integration methods.",
      "Depending on the project, integration options include:"
    ],
    "items": [
      "EHR and EMR systems",
      "HL7 and FHIR interfaces",
      "Laboratory information systems",
      "Pharmacy systems",
      "Payment gateways",
      "Telemedicine platforms",
      "Insurance verification services",
      "Medical device APIs",
      "Analytics platforms",
      "Identity verification services"
    ],
    "closing": "We confirm provider access, data formats, permissions, and synchronization requirements during planning so each integration supports the intended workflow."
  },
  "ai": {
    "title": "AI and Analytics for Healthcare",
    "paragraphs": [
      "AI and analytics can help healthcare teams organize information, understand patterns, and assist selected workflows when suitable data is available.",
      "Potential capabilities, selected according to the use case, include:"
    ],
    "items": [
      "Clinical documentation assistance",
      "Diagnostic support",
      "Patient risk analysis",
      "Treatment recommendation support",
      "Appointment optimization",
      "Medical image analysis assistance",
      "Population health insights",
      "Operational performance analytics"
    ],
    "closing": "We define useful measures and review outputs against the intended task. Automated suggestions support accountable human decisions, with access to data controlled by user permissions."
  },
  "security": {
    "title": "Hire Your Developer",
    "paragraphs": [
      "Healthcare platforms handle protected health information, personal data, and clinical records. We plan security and privacy controls throughout the architecture, APIs, integrations, and development lifecycle.",
      "Controls can include secure authentication, role-based access, encryption, audit trails, session management, and data-handling policies. Applicable privacy and healthcare regulations are established during discovery for the product and jurisdiction.",
      "The architecture is planned around expected usage and growth in users, records, transactions, and connected systems. Performance requirements and recovery needs guide infrastructure and deployment decisions."
    ],
    "image": asset('hire-your-developer.webp'),
    "imageAlt": "Hire your healthcare software developer"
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
          },
          {
            "name": "HL7"
          },
          {
            "name": "FHIR"
          }
        ]
      }
    ]
  },
  "process": {
    "title": "Our Healthcare Development Process",
    "items": [
      {
        "title": "Strategy and Requirement Analysis",
        "description": "We review your patients, providers, clinical workflows, and regulatory requirements, existing systems, target users, and success measures, then define priorities and a practical delivery roadmap."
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
        "description": "We test patient records, appointment workflows, prescription handling, billing calculations, and telemedicine sessions, alongside usability, access permissions, performance, and integration behavior before release."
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
    "title": "Who Can Use Our Healthcare Solutions?",
    "description": "Our solutions can be adapted for organizations such as:",
    "items": [
      "Hospitals",
      "Clinics and Medical Practices",
      "Telehealth Providers",
      "Pharmacies",
      "Diagnostic Laboratories",
      "Health-Tech Startups",
      "Insurance Companies",
      "Home Healthcare Providers"
    ],
    "closing": "The final platform is tailored to your patients, providers, clinical workflows, and regulatory requirements, with features and integrations prioritized for the first release and future growth."
  },
  "why": {
    "title": "Why Choose MyCloudPulse for Healthcare Development?",
    "items": [
      {
        "title": "Business-Focused Development",
        "description": "We build around your patients, providers, clinical workflows, and regulatory requirements, connecting product decisions to the work your users need to complete."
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
        "description": "We consider the existing systems, data dependencies, and operational constraints that shape a useful healthcare platform."
      },
      {
        "title": "Custom User Experiences",
        "description": "We tailor interfaces and workflows to your user groups, giving each role clear information and practical tools for everyday tasks."
      }
    ]
  },
  "close": {
    "title": "Build Your Healthcare Solution with MyCloudPulse",
    "paragraphs": [
      "Whether you are launching a new healthcare product or modernizing an existing platform, MyCloudPulse can help connect your users, workflows, and systems. Share your requirements to shape a practical development scope and a foundation for future improvements."
    ],
    "primaryCta": "Talk to Our Healthcare Development Team",
    "secondaryCta": "Discuss Your Project",
    "image": asset('build-your-healthcare-solution-with-mycloudpulse.webp'),
    "imageAlt": "Build Your Healthcare Solution with MyCloudPulse"
  },
  "faqs": [
    {
      "q": "How much does healthcare development cost?",
      "a": "The cost depends on the product scope, platforms, user roles, integrations, data requirements, and testing needs. We assess your patients, providers, clinical workflows, and regulatory requirements before preparing an estimate, so the proposed investment reflects the actual work involved."
    },
    {
      "q": "How long does it take to build a healthcare platform?",
      "a": "The timeline depends on the number of workflows, integration complexity, migration needs, and release priorities. A focused first release has a different scope from a complete platform. Planning establishes the delivery stages and dependencies before implementation."
    },
    {
      "q": "Can you build compliant healthcare applications?",
      "a": "Compliance requirements depend on the jurisdiction, data types, and intended use. We assess applicable privacy and healthcare regulations during discovery and design the architecture, access controls, and data handling around those requirements."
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

