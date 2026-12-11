/** Content for /our-core-team. */

const PHOTO = '/images/about/team';

export type CoreTeamMember = {
  name: string;
  role: string;
  bio: string;
  image?: string;
};

export type CoreFounder = CoreTeamMember & {
  given: string;
  surname: string;
};

export const coreTeamPage = {
  seoTitle: 'Our Core Team',
  seoDescription:
    'Meet the MyCloudPulse core team, including founder Kamal Kishore Aludiya, across engineering, product, quality, and people.',
  navLabel: 'Our Core Team',
  slug: 'our-core-team',

  hero: {
    eyebrow: 'Our Core Team',
    title: 'The people who run the work',
    lead: 'Engineering, product, quality, and people. This is the core team behind MyCloudPulse, and the one you will work with.',
    cta: { label: 'Meet the team', href: '#team' },
    image: '/images/about/hero-team.webp',
  },

  founder: {
    name: 'Kamal Kishore Aludiya',
    given: 'Kamal Kishore',
    surname: 'Aludiya',
    role: 'CEO & Founder',
    image: `${PHOTO}/kamal-aludiya.webp`,
    bio: 'Kamal brings business judgment and a feel for the product. He keeps MyCloudPulse pointed at work that is useful, and that people want to stay with.',
  } satisfies CoreFounder,

  intro: {
    title: 'Core Team',
    lead: 'The people who take a product from the first conversation through to release.',
  },

  members: [
    {
      name: 'Kuldeep Jain',
      role: 'CTO',
      image: `${PHOTO}/kuldeep-jain.webp`,
      bio: 'Kuldeep sets the technical direction. He keeps the architecture sound as products take on more media, data, and traffic.',
    },
    {
      name: 'Hemant Singh Rautela',
      role: 'AI Engineer',
      image: `${PHOTO}/hemant-singh-rautela.webp`,
      bio: 'Hemant has spent more than 15 years on artificial intelligence and data-driven systems. He builds the intelligent layer inside the products.',
    },
    {
      name: 'Deepak Vaishnav',
      role: 'Mobile App Lead',
      image: `${PHOTO}/deepak-vaishnav.webp`,
      bio: 'Deepak leads the mobile apps. He cares about clarity, speed, and how the product feels in the hand.',
    },
    {
      name: 'Disha Saraswat',
      role: 'MERN Stack Developer',
      image: `${PHOTO}/disha-saraswat.webp`,
      bio: 'Disha builds web products across the interface and the services behind it.',
    },
    {
      name: 'Prachi Baitule',
      role: 'QA',
      image: `${PHOTO}/prachi-baitule-2.webp`,
      bio: 'Prachi checks the product before it reaches users, and catches the breaks that would get in someone’s way.',
    },
    {
      name: 'Ranjana Bankey',
      role: 'Business Analyst',
      image: `${PHOTO}/ranjana-bankey.webp`,
      bio: 'Ranjana turns a client brief into a clear set of requirements, so what gets built matches what the business needs.',
    },
    {
      name: 'Nibha Sharma',
      role: 'HR Manager',
      image: `${PHOTO}/nibha-sharma.webp`,
      bio: 'Nibha looks after the people on the team, from hiring through the day-to-day support that keeps the work moving.',
    },
    {
      name: 'Kush Ranjan',
      role: 'Social Media & Community Manager',
      image: `${PHOTO}/kush-ranjan.webp`,
      bio: 'Kush looks after the community. He makes sure people are heard, and that they can find their way back into the conversation.',
    },
  ] satisfies CoreTeamMember[],

  cta: {
    eyebrow: 'Work with this team',
    title: 'Bring your product to the people on this page',
    text: 'Tell us what you are building. The core team takes it from the first conversation through to release.',
    button: 'Start a conversation',
    href: '#contact',
  },
};
