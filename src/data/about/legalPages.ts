export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type LegalPageData = {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  title: string;
  intro: string;
  updatedAt?: string;
  kind: 'faq' | 'policy';
  faqs?: FaqItem[];
  sections?: LegalSection[];
};

export const faqPage: LegalPageData = {
  slug: 'faq',
  seoTitle: 'Frequently Asked Questions | MyCloudPulse',
  seoDescription:
    'Answers to common questions about MyCloudPulse services, staff augmentation, industries, quality standards, custom software, data security, and consultations.',
  title: 'Frequently Asked Questions',
  intro:
    'Here’s the response to the most common questions asked by our clients, before we take forward the deal. We make sure to maintain transparency and clear communication to avoid any conflicts.',
  updatedAt: 'August 2024',
  kind: 'faq',
  faqs: [
    {
      id: 'question1',
      question: 'What services does MyCloudPulse offer?',
      answer:
        'IT solutions including staff augmentation, managed IT services, dedicated development teams. We serve healthcare, finance, e-commerce and more.',
    },
    {
      id: 'question2',
      question: 'How does your staff augmentation service work?',
      answer:
        'We match businesses with tech talent who can join your team for a short or long term and bring the skills you need to complete your project.',
    },
    {
      id: 'question3',
      question: 'What industries do you specialize in?',
      answer:
        'Healthcare, finance, e-commerce and more. We have experience delivering IT solutions for various industries.',
    },
    {
      id: 'question4',
      question: 'How do you ensure the quality of your IT professionals?',
      answer:
        'We have a thorough selection process that includes technical tests, interviews and background checks to deliver the best talent.',
    },
    {
      id: 'question5',
      question: 'Can I get a custom software solution for my business?',
      answer:
        'Yes, we offer custom software development services to fit your business needs. We will work with you from planning to deployment.',
    },
    {
      id: 'question6',
      question: 'What is your approach to data security?',
      answer:
        'We secure data by implementing advanced security measures and following best practices to prevent unauthorized access. Our organization adheres to the standard data prevention regulations and compliances for safe solutions.',
    },
    {
      id: 'question7',
      question: 'How can I request a consultation?',
      answer:
        'You can request a consultation by contacting us through our website or emailing us at info@mycloudpulse.com. We’ll get back to you promptly to discuss your needs.',
    },
  ],
};

export const refundPolicyPage: LegalPageData = {
  slug: 'refund-policy',
  seoTitle: 'Refund Policy | MyCloudPulse',
  seoDescription:
    'Read the MyCloudPulse refund policy covering eligibility, non-refundable services, request process, approval timelines, and partial refunds.',
  title: 'Refund Policy',
  intro:
    "This policy explains how to request a refund for IT and consulting services purchased from MyCloudPulse Technology Pvt. Ltd. Your signed service agreement sets out the scope, milestones, fees, and cancellation terms for your project. Mandatory consumer rights apply regardless of what the agreement or this policy says.",
  kind: "policy",
  sections: [
    {
      id: "eligibility",
      title: "Eligibility for Refunds",
      paragraphs: [
        "You may request a refund if a paid service was not delivered, materially differs from the agreed scope or acceptance criteria, or was billed incorrectly. Please contact us within 30 days of delivery or of identifying a billing error so that we can investigate promptly. This request window does not shorten any longer period available under your agreement or applicable law.",
        "We review the affected deliverables, payments, and documented acceptance criteria. Depending on the circumstances, the appropriate remedy may be correction, re-performance, a partial refund, or a full refund. Where the law gives you a choice of remedy, we will respect that choice.",
      ],
    },
    {
      id: "non-refundable",
      title: "Project Cancellations and Committed Costs",
      paragraphs: [
        "If you cancel an engagement, the signed agreement governs charges for approved work already performed, deposits, and third-party costs we committed with your approval. We will explain any amount we retain and the work or cost it covers.",
        "Custom development and consulting fees are not automatically excluded from refunds. Contractual limits do not apply where they would prevent a remedy required by law, including a remedy for deficient or undelivered services.",
      ],
    },
    {
      id: "process",
      title: "How to Request a Refund",
      paragraphs: [
        "Email info@mycloudpulse.com with the subject Refund Request. Include your name, invoice or project reference, the payment date, the affected service, and a brief explanation. Do not send full card details, banking passwords, or one-time codes.",
        "We aim to respond within seven business days and will tell you if we need further information. Where a shorter acknowledgement or resolution deadline applies, we will follow that deadline.",
      ],
    },
    {
      id: "approval",
      title: "Decision and Payment",
      paragraphs: [
        "We will communicate the outcome and, when we approve a refund, its amount and payment method. We normally issue an approved refund to the original payment method within 14 business days of approval, or sooner if required by law. Your provider may take additional time to post the credit.",
        "If the original method is unavailable, we will agree on another secure method. We will never ask for your card PIN or one-time code to issue a refund.",
      ],
    },
    {
      id: "partial",
      title: "Partial Refunds",
      paragraphs: [
        "If only part of a service is affected, we may calculate the refund using the invoice, agreed milestone fees, and the portion of the work that was undelivered or materially deficient. We will explain the basis for that calculation.",
      ],
    },
    {
      id: "contact",
      title: "Questions and Escalation",
      paragraphs: [
        "If you disagree with the decision, reply to our email with your reference and the details you would like us to reconsider. You may also exercise any rights available to you through your payment provider, the relevant consumer authority, or another competent forum.",
      ],
    },
  ],
};

export const privacyPolicyPage: LegalPageData = {
  slug: 'privacy-policy',
  seoTitle: 'Privacy Policy | MyCloudPulse',
  seoDescription:
    'Learn how MyCloudPulse collects, uses, stores, and protects personal data, including cookies, third-party services, and your privacy rights.',
  title: 'Privacy Policy',
  intro:
    "MyCloudPulse Technology Pvt. Ltd. (MyCloudPulse) operates mycloudpulse.com. This notice explains how we handle personal information when you browse the site, contact us, or submit a career application, and how to make a privacy request.",
  kind: "policy",
  sections: [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "Our inquiry forms collect the contact details and project information you provide, including optional attachments. For contracted services, we may receive business contact, billing, and transaction records as needed to administer the relationship.",
        "When you access the site, its infrastructure may process your IP address, requested pages, timestamps, and device or browser details. Some forms use approximate location to suggest a phone country code. We treat information that identifies you, alone or together with other data, as personal information.",
      ],
    },
    {
      id: "how-we-use",
      title: "Why We Use Information",
      paragraphs: [
        "We use your information to respond to inquiries, assess project requirements, fulfil agreements, administer billing, prevent abuse, and maintain site security. When you opt in to analytics, we use usage information to understand and improve site performance.",
        "We process information with your consent where required, or where applicable law permits processing for purposes such as responding to a request, performing a contract, meeting a legal obligation, or protecting our systems and rights.",
      ],
    },
    {
      id: "recruitment",
      title: "Recruitment Privacy Notice",
      paragraphs: [
        "When you register your interest on the Careers page, we collect your name, email, phone number, selected position or area, experience, expected compensation in INR, and resume. You may also provide your current compensation in INR. This field is optional.",
        "We use this information to evaluate your application, contact you about relevant recruitment steps, and maintain recruitment records as needed. The form sends applications to our designated recruitment mailbox through our email provider. Please exclude government identifiers, banking details, medical records, and other sensitive information that is not needed for the initial review.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies and Analytics",
      paragraphs: [
        "The site uses browser storage to remember your analytics choice and certain interface preferences. Google Analytics loads only if you select Accept. You can select Reject and continue browsing. To change your choice, clear cookies and site data for mycloudpulse.com in your browser, then revisit the site to choose again.",
        "If you open live chat, the site loads Zendesk to provide that conversation. If you choose WhatsApp or another external link, the external provider handles information under its own terms and privacy notice.",
      ],
    },
    {
      id: "third-party",
      title: "Service Providers and International Processing",
      paragraphs: [
        "We use providers for hosting, email, security, analytics when enabled, and support tools you choose to use. They may process information to provide those services. We may also disclose information when a valid legal requirement applies or when reasonably necessary to protect rights, investigate abuse, or address a security incident.",
        "Providers may process data in countries other than the country where you live. Where applicable, we use contractual and other safeguards required for those transfers. When we process personal information on behalf of a client, that client may be the appropriate first contact for privacy requests about its data.",
      ],
    },
    {
      id: "data-security",
      title: "Security and Retention",
      paragraphs: [
        "We use safeguards appropriate to the nature of the information and restrict access according to business need. No internet transmission or storage method can eliminate all security risks.",
        "We retain information for as long as reasonably needed to handle the inquiry, application, or agreement, and where required to meet legal, accounting, or dispute-resolution obligations. This includes copies held in email systems and backups. Once those purposes and obligations end, we delete or de-identify the information in line with applicable requirements.",
      ],
    },
    {
      id: "your-rights",
      title: "Your Choices and Privacy Rights",
      paragraphs: [
        "Depending on the law that applies, you may have rights to access, correct, or erase your information, withdraw consent, and lodge a privacy complaint. You can request help by emailing us. We may ask for enough information to verify your identity and locate your records.",
        "Withdrawing consent applies to future processing that relies on consent. We may retain information when applicable law permits or requires it. If we cannot fulfil a request, we will explain the reason where permitted and provide information about available escalation options.",
      ],
    },
    {
      id: "changes",
      title: "Changes to This Notice",
      paragraphs: [
        "We may revise this notice when our practices or legal obligations change. We will publish the revised version here and provide additional notice or seek consent when required.",
      ],
    },
    {
      id: "contact",
      title: "Privacy Requests and Complaints",
      paragraphs: [
        "For a privacy request or complaint, email info@mycloudpulse.com with the subject Privacy Request. Tell us how to reach you and what you would like us to address. You may also contact a data protection or privacy authority with jurisdiction where applicable.",
      ],
    },
  ],
};

export const termsPage: LegalPageData = {
  slug: 'terms-and-conditions',
  seoTitle: 'Terms and Conditions | MyCloudPulse',
  seoDescription:
    'Read the MyCloudPulse terms and conditions covering website use, services, user responsibilities, intellectual property, liability, and governing law.',
  title: 'Terms and Conditions',
  intro:
    "These terms govern use of mycloudpulse.com, operated by MyCloudPulse Technology Pvt. Ltd. A separate signed agreement governs any IT, consulting, development, or staffing engagement you purchase from us.",
  kind: "policy",
  sections: [
    {
      id: "agreement",
      title: "Scope of These Terms",
      paragraphs: [
        "You may browse the site, send enquiries, and review our service information for lawful purposes. Sending an enquiry, submitting an application, or receiving an estimate does not by itself create a service contract or employment agreement.",
        "If a signed service agreement differs from these website terms, the signed agreement controls the engagement, subject to mandatory law.",
      ],
    },
    {
      id: "services",
      title: "Service Agreements, Fees, and Changes",
      paragraphs: [
        "Your proposal, statement of work, or service agreement identifies the deliverables, fees, applicable taxes, payment schedule, acceptance criteria, dependencies, and responsibilities. Confirm any change to pricing, scope, or schedule in writing before the changed work begins.",
        "The applicable agreement sets out cancellation and termination terms. See our Refund Policy for the request process. Mandatory rights and remedies remain available.",
      ],
    },
    {
      id: "user-responsibilities",
      title: "Acceptable Use",
      paragraphs: [
        "Provide accurate information and share materials only when you have permission to do so. Do not transmit unlawful content or malware, impersonate others, attempt unauthorized access, or interfere with the operation of the site.",
        "Avoid sending confidential client material or credentials through public website forms. If a project requires us to review confidential information, contact us about an appropriate secure channel and confidentiality terms.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Website Content and Project Ownership",
      paragraphs: [
        "Website copy, designs, branding, and software belong to MyCloudPulse or the applicable rights holders. You may view the site for its intended purposes. Reproduction, redistribution, or commercial reuse requires permission unless the law or an applicable licence permits it.",
        "Ownership, assignments, and licences for commissioned work, pre-existing technology, and third-party components are governed by the signed project agreement and applicable licences.",
      ],
    },
    {
      id: "limitation-of-liability",
      title: "Availability and Liability",
      paragraphs: [
        "We may update or temporarily suspend parts of the website for maintenance or security. Website information is general and service commitments are set out in the relevant agreement. External websites and services apply their own terms.",
        "Any limitation on liability applies only to the extent permitted by law. Nothing in these terms excludes liability or a remedy that the law does not allow us to exclude, including mandatory consumer protections. A signed agreement governs service-related liability, subject to applicable law.",
      ],
    },
    {
      id: "privacy",
      title: "Privacy",
      paragraphs: [
        "Our Privacy Policy describes the information we collect through the site, how we use it, and how to contact us with a privacy request.",
      ],
    },
    {
      id: "modifications",
      title: "Changes to These Terms",
      paragraphs: [
        "We may update these website terms and publish the revised version here. Revisions apply prospectively and do not amend an existing signed agreement unless the parties agree or applicable law provides otherwise.",
      ],
    },
    {
      id: "governing-law",
      title: "Governing Law and Disputes",
      paragraphs: [
        "Indian law governs these website terms, subject to mandatory protections and jurisdiction rules that apply to you. This does not limit your ability to use a competent court, regulator, or consumer forum where the law permits it. For an engagement, consult the dispute provisions in its signed agreement.",
      ],
    },
    {
      id: "contact",
      title: "Contact Information",
      paragraphs: [
        "For questions about these website terms, email MyCloudPulse Technology Pvt. Ltd. at info@mycloudpulse.com. Include your project or invoice reference if your question concerns an existing engagement.",
      ],
    },
  ],
};

export const legalPages = [faqPage, refundPolicyPage, privacyPolicyPage, termsPage] as const;
