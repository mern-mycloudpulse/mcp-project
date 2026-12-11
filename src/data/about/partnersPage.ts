/** Content for /partners — company brief, Partners tab. */

const PARTNER = '/images/partner-img';

export const partnersPage = {
  seoTitle: 'Partners',
  seoDescription:
    'Meet the technology and business partners MyCloudPulse works with, including FastPix, Agile Labs, and SaleAssist.',
  navLabel: 'Partners',
  slug: 'partners',

  hero: {
    eyebrow: 'Partners',
    title: 'Building stronger solutions through trusted partnerships',
    lead: 'Trusting a third party to strengthen your in-house team and work on your projects requires confidence.',
    cta: { label: 'Talk to Our Experts', href: '#contact' },
    image: '/images/team-engineering.webp',
  },

  roster: {
    eyebrow: 'Our partners',
    title: 'Trusted technology and business partners',
    lead: 'Our partnerships bring together complementary capabilities, helping businesses access the expertise, technology, and support they need to move their digital initiatives forward. We work with trusted technology and business partners that complement our capabilities and help us deliver better solutions for our clients.',
    items: [
      {
        name: 'FastPix',
        field: 'Video & media',
        tone: 'dark' as const,
        image: `${PARTNER}/fastpix.svg`,
        paragraphs: [
          'FastPix is one of our technology partners, supporting digital solutions that require modern video and media capabilities.',
          'Our partnership helps extend the technology options available for projects involving video and digital media experiences.',
        ],
      },
      {
        name: 'Agile Labs',
        field: 'Software & data',
        tone: 'light' as const,
        image: `${PARTNER}/agile-labs.webp`,
        paragraphs: [
          'Agile Labs is a technology partner focused on smart software and intelligent data.',
          'The partnership complements our technology capabilities and supports projects where software, data, and intelligent digital solutions play an important role.',
        ],
      },
      {
        name: 'SaleAssist',
        field: 'Sales & engagement',
        tone: 'dark' as const,
        image: `${PARTNER}/saleassist.svg`,
        paragraphs: [
          'SaleAssist is one of our business technology partners, helping support solutions focused on sales and customer engagement.',
          'The partnership adds complementary capabilities that can support businesses looking to strengthen their digital sales and engagement processes.',
        ],
      },
    ],
  },

  why: {
    eyebrow: 'Why it matters',
    title: 'Why our partnerships matter',
    lead: 'Technology projects often require more than a single capability. By working with trusted partners, we can complement our own expertise with specialized technologies and solutions when a project requires them.',
    items: [
      {
        title: 'Complementary expertise',
        text: 'Combining different technology capabilities to address specific project requirements.',
      },
      {
        title: 'Scalable capabilities',
        text: 'Helping businesses access additional technology capabilities as their requirements grow.',
      },
      {
        title: 'Better technology options',
        text: 'Bringing relevant tools and platforms into projects when they provide value.',
      },
      {
        title: 'Collaborative delivery',
        text: 'Working together with partners and clients to support project objectives.',
      },
      {
        title: 'Long-term value',
        text: 'Building partnerships that can contribute to sustainable digital solutions and business growth.',
      },
    ],
  },

  approach: {
    eyebrow: 'How we partner',
    title: 'A partnership-driven approach',
    paragraphs: [
      'At MyCloudPulse, we believe the right partnerships can create stronger outcomes.',
      'Our partners complement our technology capabilities while allowing us to remain focused on understanding client requirements and delivering solutions around their specific business needs.',
      'We continue to build relationships with technology and business organizations that share our focus on innovation, quality, and creating meaningful digital experiences.',
    ],
  },

  cta: {
    eyebrow: "Let's build together",
    title: 'Looking for a technology partner to support your next digital initiative?',
    text: 'MyCloudPulse combines its technology expertise with a trusted partner ecosystem to help businesses turn ideas into scalable digital solutions.',
    button: 'Talk to Our Experts',
    href: '#contact',
  },
};
