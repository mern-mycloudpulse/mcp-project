export type EmployeeSpeak = {
  name: string;
  role: string;
  image: string;
  videoId: string;
};

export const employeesSpeak = {
  title: 'Employees Speak',
  lead: 'Hear What Our Satisfied Employees Have To Say',
  ctaLabel: 'Explore Careers',
  ctaHref: '/career',
  items: [
    {
      name: 'Prachi Baitule',
      role: 'Quality Analyst',
      image: '/images/team-images/prachi-baitule.webp',
      videoId: 'UHYyAJLLWLk',
    },
    {
      name: 'Ravi Bhatore',
      role: 'Software Developer',
      image: '/images/team-images/ravi-bhatore.webp',
      videoId: 'IfnOeOkhHB0',
    },
    {
      name: 'Nibha Sharma',
      role: 'Assistant Manager - HR',
      image: '/images/team-images/nibha-sharma.webp',
      videoId: 'fQnXZ2KfJjg',
    },
    {
      name: 'Shubham Verma',
      role: 'Software Developer',
      image: '/images/team-images/shubham-verma.webp',
      videoId: 'r64csMIvqL8',
    },
    {
      name: 'Geetanjali Sikarwar',
      role: 'Software Developer',
      image: '/images/team-images/geetanjali-sikarwar.webp',
      videoId: 'PV96U4fzXdQ',
    },
    {
      name: 'Bhavika Gupta',
      role: 'Pre-Sales',
      image: '/images/team-images/khavika-gupta.webp',
      videoId: 'dkY-i0OSDEY',
    },
    {
      name: 'Kusum Kanwar',
      role: 'Graphics Designer',
      image: '/images/team-images/kusum-kanwar.webp',
      videoId: 'h0UyTmoF8Lg',
    },
  ] satisfies EmployeeSpeak[],
} as const;
