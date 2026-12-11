export type ServiceFeature = {
  title: string;
  text: string;
};

export type ServiceTechnologyGroup = {
  title: string;
  items: string[];
};

export type ServiceIndustry = ServiceFeature & {
  image: string;
};

export type ServiceExperiencePageData = {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  hero: {
    title: string;
    description: string;
    cta: string;
    image: string;
    imagePosition?: string;
  };
  introduction: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
  };
  capabilities: ServiceFeature[];
  solutions: ServiceFeature[];
  industries: ServiceIndustry[];
  security: ServiceFeature[];
  reasons: ServiceFeature[];
  technologies: ServiceTechnologyGroup[];
  technologyNote?: string;
  advanced: ServiceFeature[];
  process: ServiceFeature[];
  faqs: { q: string; a: string }[];
  finalCta: {
    eyebrow: string;
    title: string;
    text: string;
    label: string;
  };
};

export const cloudServicesPage: ServiceExperiencePageData = {
  slug: 'cloud-services',
  seoTitle: 'Cloud Services and Solutions for Secure, Scalable Business Growth',
  seoDescription: 'Transform your digital infrastructure with cloud services designed to improve business agility, strengthen security, optimize technology costs, and support scalable digital operations.',
  hero: {
    title: 'Cloud Services and Solutions for Secure, Scalable Business Growth',
    description: 'Transform your digital infrastructure with cloud services designed to improve business agility, strengthen security, optimize technology costs, and support scalable digital operations.',
    cta: 'Start Your Cloud Project',
    image: '/images/services/cloud-services/cloud-services-hero.webp',
    imagePosition: 'center',
  },
  introduction: {
    eyebrow: 'Cloud services and solutions',
    title: 'Cloud Services and Solutions to Drive Business Growth',
    paragraphs: [
      'MyCloudPulse provides cloud services to help businesses modernize infrastructure, improve application flexibility, strengthen security, and support scalable digital operations.',
      'Our approach connects cloud strategy, architecture, migration, development, security, and ongoing operations around your business requirements.',
    ],
    image: '/images/services/cloud-services/cloud-services-overview.webp',
    imageAlt: 'Cloud operations dashboard displaying infrastructure health, security alerts, resource usage, and service reliability',
  },
  capabilities: [
    { title: 'Cloud Consulting Services', text: 'Develop a cloud strategy aligned with your technology investments and business objectives. Our consulting evaluates existing infrastructure, applications, databases, operational workflows, security requirements, and future technology needs before recommending suitable cloud approaches.' },
    { title: 'Cloud Transformation Strategy and Roadmap', text: 'Create a structured roadmap for cloud adoption by identifying systems suitable for migration, applications requiring modernization, technical dependencies, implementation risks, and resource requirements.' },
    { title: 'Cloud Architecture Design and Review', text: 'Design and evaluate cloud architectures across computing, networking, databases, storage, application hosting, identity management, monitoring, and integrations. Recommendations consider performance, scalability, reliability, security, operational costs, workload requirements, and long-term maintainability.' },
    { title: 'Cloud Infrastructure Development', text: 'Build the infrastructure required to host and manage digital applications, including computing environments, virtual networks, storage, managed databases, application servers, load balancing, container platforms, and monitoring systems.' },
    { title: 'Cloud-Native Application Development', text: 'Develop applications using suitable cloud technologies, including modular architectures, managed services, containers, APIs, automated deployment processes, and cloud-based operational monitoring.' },
    { title: 'Cloud Cost Optimization and FinOps', text: 'Improve visibility into cloud expenditure and identify opportunities around resource rightsizing, autoscaling, storage management, service selection, cost allocation, and usage monitoring.' },
    { title: 'Cloud Migration Services', text: 'Plan and execute structured migration of applications, databases, and infrastructure while considering compatibility, data integrity, security, operational continuity, and post-migration performance.' },
    { title: 'Managed Cloud Services', text: 'Support ongoing cloud operations through monitoring, incident management, infrastructure administration, maintenance, security operations, cost management, DevOps, and reliability practices.' },
    { title: 'Cloud Security Services', text: 'Assess and improve cloud security across identity, applications, infrastructure, data, networking, configurations, monitoring, and operational practices.' },
  ],
  solutions: [
    { title: 'Cloud Migration', text: 'Move applications, databases, and infrastructure from existing environments to suitable cloud platforms through a structured migration strategy.' },
    { title: 'Cloud Modernization', text: 'Improve application architecture and operational processes to make better use of appropriate modern cloud technologies.' },
    { title: 'Cloud-Native Development', text: 'Build applications using cloud-native architecture, managed services, containers, APIs, and automated deployment processes.' },
    { title: 'Managed Cloud Operations', text: 'Maintain cloud environments through monitoring, incident management, maintenance, security operations, and infrastructure management.' },
    { title: 'Cloud Cost Optimization', text: 'Evaluate resource utilization, infrastructure configurations, storage, capacity, and spending patterns to identify potential efficiency improvements.' },
    { title: 'Multi-Cloud Solutions', text: 'Manage environments that use services from multiple cloud providers while considering networking, identity, governance, monitoring, and cost management.' },
    { title: 'Cloud Security', text: 'Strengthen cloud environments through identity management, workload protection, security posture management, network security, data protection, and monitoring.' },
    { title: 'DevOps and SRE', text: 'Improve software delivery and service reliability through CI/CD, Infrastructure as Code, monitoring, automation, service indicators, and incident-response practices.' },
  ],
  industries: [
    { title: 'Healthcare', text: 'Cloud environments for healthcare applications, patient platforms, telemedicine systems, operational software, and authorized data workflows.', image: '/images/industries/cards/healthcare.webp' },
    { title: 'Banking and Financial Services', text: 'Cloud infrastructure for financial applications, digital banking platforms, transaction-related services, analytics, and enterprise integrations.', image: '/images/industries/cards/finance.webp' },
    { title: 'FinTech and Payments', text: 'Cloud solutions for digital wallets, payment applications, financial platforms, APIs, and cloud-native services.', image: '/images/industries/cards/finance.webp' },
    { title: 'Retail and Ecommerce', text: 'Scalable cloud infrastructure for ecommerce applications, customer accounts, product catalogs, payment integrations, and changing application demand.', image: '/images/industries/cards/ecommerce.webp' },
    { title: 'Manufacturing', text: 'Cloud environments supporting enterprise applications, production-related information, equipment monitoring, and analytical systems.', image: '/images/industries/cards/manufacturing.webp' },
    { title: 'Logistics and Transportation', text: 'Cloud solutions for shipment tracking, fleet management, warehouse systems, route planning, and distributed operational workflows.', image: '/images/industries/cards/logistics.webp' },
    { title: 'Education', text: 'Cloud infrastructure for learning-management systems, virtual classrooms, student applications, assessments, and institutional platforms.', image: '/images/industries/cards/education.webp' },
    { title: 'Real Estate', text: 'Cloud solutions for property marketplaces, CRM systems, customer portals, booking applications, and property-management platforms.', image: '/images/industries/cards/real-estate.webp' },
    { title: 'Travel and Hospitality', text: 'Cloud environments for booking platforms, reservation systems, customer applications, loyalty programs, and operational software.', image: '/images/industries/cards/travel.webp' },
    { title: 'Media and Entertainment', text: 'Cloud infrastructure for streaming applications, content-management platforms, subscriptions, media delivery, and analytics.', image: '/images/industries/cards/entertainment.webp' },
    { title: 'Automotive', text: 'Cloud solutions for connected applications, customer platforms, service-management software, enterprise systems, and analytical workloads.', image: '/images/industries/cards/automotive.webp' },
    { title: 'Enterprise Businesses', text: 'Cloud environments supporting complex application portfolios, distributed teams, databases, enterprise integrations, and modernization initiatives.', image: '/images/industries/cards/startup.webp' },
  ],
  security: [
    { title: 'Cloud Security Assessment', text: 'Review infrastructure configurations, identity permissions, application exposure, network settings, data protection, logging, and operational practices to identify potential security risks.' },
    { title: 'Identity and Access Management', text: 'Manage authentication, role-based permissions, privileged access, multi-factor authentication, service identities, and administrative responsibilities.' },
    { title: 'Data Protection', text: 'Support encryption planning, access controls, backup security, secure data transfer, information classification, and retention considerations.' },
    { title: 'Network and Infrastructure Security', text: 'Evaluate virtual networks, subnets, firewalls, security groups, private connectivity, remote access, and infrastructure exposure.' },
    { title: 'Application Security', text: 'Assess application architecture, authentication, authorization, APIs, dependencies, configurations, and appropriate security testing.' },
    { title: 'Cloud Security Posture Management', text: 'Review cloud resource configurations against defined security policies and relevant technical standards, with automated checks where appropriate.' },
    { title: 'Compliance Readiness', text: 'Evaluate technical security requirements associated with relevant security frameworks and regulatory obligations. Applicable requirements depend on industry, operating jurisdictions, data environment, business activities, and contractual responsibilities.' },
    { title: 'Performance and Quality Validation', text: 'Validate application functionality, workload performance, backup procedures, recovery processes, monitoring, integrations, access controls, and data integrity before operational transition.' },
  ],
  reasons: [
    { title: 'Business-Aligned Cloud Strategy', text: 'Cloud planning begins with your business objectives, applications, data, and operational requirements.' },
    { title: 'End-to-End Cloud Capabilities', text: 'Connect cloud consulting, architecture, application development, migration, DevOps, managed operations, security, and optimization.' },
    { title: 'Custom Cloud Architecture', text: 'Cloud infrastructure and platform recommendations are developed around your specific technology requirements.' },
    { title: 'Application and Infrastructure Integration', text: 'Connect cloud infrastructure with applications, databases, APIs, and business systems.' },
    { title: 'Security-Conscious Engineering', text: 'Consider identity management, infrastructure protection, secure communication, application security, and information-handling requirements throughout implementation.' },
    { title: 'Scalability and Cost Awareness', text: 'Evaluate cloud resources according to workload requirements, expected growth, performance, reliability, and operating costs.' },
    { title: 'Structured Collaboration', text: 'Clear requirements, documented decisions, regular communication, and defined responsibilities help maintain project alignment.' },
    { title: 'Long-Term Technology Support', text: 'Continue supporting cloud environments through monitoring, maintenance, application support, optimization, and modernization when required.' },
  ],
  technologies: [
    { title: 'Cloud Platforms', items: ['AWS', 'Microsoft Azure', 'Google Cloud'] },
    { title: 'Containers and Orchestration', items: ['Docker', 'Kubernetes'] },
    { title: 'CI/CD and DevOps', items: ['GitHub Actions', 'Jenkins'] },
    { title: 'Cloud Databases and Storage', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'AWS S3'] },
    { title: 'Delivery & APIs', items: ['CloudFront', 'REST APIs', 'HTTPS', 'JWT'] },
  ],
  technologyNote: 'The final technology stack is selected according to project requirements rather than using every available technology.',
  advanced: [
    { title: 'Cloud-Native Architecture', text: 'Use suitable managed services, containers, APIs, modular application architectures, and automated deployment processes.' },
    { title: 'Infrastructure Automation', text: 'Use Infrastructure as Code and automation to improve consistency across cloud infrastructure provisioning and management.' },
    { title: 'DevOps Automation', text: 'Integrate development, testing, infrastructure, deployment, and monitoring workflows through CI/CD and automation.' },
    { title: 'Site Reliability Engineering', text: 'Apply reliability-focused engineering practices involving service indicators, operational objectives, monitoring, automation, incident response, and capacity planning.' },
    { title: 'Cloud-Based Data and AI', text: 'Use cloud-based data processing, analytical platforms, managed machine-learning services, and relevant AI application infrastructure.' },
    { title: 'Cloud Security Automation', text: 'Use automated security checks, configuration assessment, monitoring, and alerting to help identify cloud security issues.' },
  ],
  process: [
    { title: 'Discovery & Requirements', text: 'Understand business objectives, applications, infrastructure, data, operational requirements, technical challenges, and cloud readiness.' },
    { title: 'Strategy & Planning', text: 'Define the cloud strategy, deployment model, platform selection, architecture requirements, security controls, migration priorities, and implementation stages.' },
    { title: 'Architecture & Design', text: 'Design the required cloud architecture across computing, networking, storage, databases, applications, integrations, identity, security, and monitoring.' },
    { title: 'Development / Implementation', text: 'Configure cloud resources, networking, storage, databases, access controls, infrastructure, deployment pipelines, and cloud-native components.' },
    { title: 'Testing & Quality Assurance', text: 'Validate functionality, performance, security, data integrity, integrations, backups, recovery procedures, and monitoring capabilities.' },
    { title: 'Deployment & Launch', text: 'Prepare the cloud environment for production, establish monitoring and operational procedures, and define support responsibilities.' },
    { title: 'Support & Optimization', text: 'Continue monitoring, resolving incidents, improving security, optimizing costs, planning capacity, improving performance, and adapting the architecture as business requirements change.' },
  ],
  faqs: [
    { q: 'What Are Cloud Services?', a: 'Cloud services provide access to computing, storage, databases, networking, application hosting, and other technology capabilities through cloud infrastructure. Professional cloud services can include consulting, architecture, migration, application development, infrastructure management, security, monitoring, and optimization.' },
    { q: 'What Types of Cloud Services Does MyCloudPulse Provide?', a: 'Services can include cloud consulting, infrastructure architecture, cloud-native application development, application and data migration, managed cloud operations, DevOps, security assessments, cost optimization, disaster recovery planning, and multi-cloud management.' },
    { q: 'What Is the Difference Between Cloud Migration and Cloud Modernization?', a: 'Cloud migration involves moving applications, data, or infrastructure to another environment. Cloud modernization involves improving application architecture, components, or operational processes to make better use of suitable modern technologies. A project can involve migration, modernization, or both.' },
    { q: 'Can You Migrate Existing Applications and Databases to the Cloud?', a: 'Yes. Migration can include infrastructure assessment, application compatibility review, database migration, integration planning, testing, security configuration, and production transition.' },
    { q: 'What Are Managed Cloud Services?', a: 'Managed cloud services involve ongoing technical support and operational management for agreed components of a cloud environment. Services can include monitoring, incident management, maintenance, security operations, backup management, cost optimization, and DevOps support.' },
    { q: 'How Do You Approach Cloud Security?', a: 'Cloud security can include identity and access management, secure networking, encryption, application security, workload protection, configuration assessment, logging, monitoring, and incident-response preparation.' },
    { q: 'Can Cloud Services Help Reduce Infrastructure Costs?', a: 'Cloud cost optimization can identify unnecessary resource consumption, overprovisioned infrastructure, unused services, and opportunities for more efficient configurations. However, cloud migration does not automatically reduce costs. Financial outcomes depend on architecture, usage, migration expenses, pricing, and ongoing management.' },
    { q: 'What Is the Difference Between Public, Private, Hybrid, and Multi-Cloud?', a: 'Public cloud uses services hosted by a cloud provider. Private cloud provides a dedicated cloud environment. Hybrid cloud connects cloud and on-premises or private infrastructure, while multi-cloud uses services from more than one cloud provider. The appropriate approach depends on business requirements, existing systems, security, infrastructure, and operational responsibilities.' },
  ],
  finalCta: {
    eyebrow: 'Ready for what’s next?',
    title: 'Build a Secure and Scalable Cloud Environment',
    text: 'Modernize your infrastructure with cloud solutions aligned with your technology and business requirements.',
    label: 'Talk to Our Cloud Experts',
  },
};

