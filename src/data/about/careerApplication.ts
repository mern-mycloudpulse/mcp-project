export const resumeMaxBytes = 5 * 1024 * 1024;

export const careerRoles = [
  {
    title: 'UI/UX Designer',
    icon: 'grid',
    description: 'Design clear, accessible interfaces and turn user research into intuitive product experiences.',
  },
  {
    title: 'Graphic Designer',
    icon: 'wand',
    description: 'Create visual assets for brands, digital campaigns, and marketing materials.',
  },
  {
    title: 'Content Writer',
    icon: 'newspaper',
    description: 'Write clear, engaging copy for websites, campaigns, and product communications.',
  },
  {
    title: 'Full-Stack Developer',
    icon: 'code',
    description: 'Build and maintain web applications across the frontend, backend, and database.',
  },
  {
    title: 'Mobile Developer',
    icon: 'smartphone',
    description: 'Develop mobile apps and improve their performance, usability, and reliability.',
  },
  {
    title: 'Business Analyst',
    icon: 'chart',
    description: 'Translate business needs into clear requirements, workflows, and acceptance criteria.',
  },
  {
    title: 'Business Development Manager',
    icon: 'briefcase',
    description: 'Find new business opportunities, build client relationships, and shape proposals.',
  },
  {
    title: 'Project Manager',
    icon: 'clipboard',
    description: 'Coordinate teams, timelines, and priorities to keep projects on track.',
  },
  {
    title: '.NET Developer',
    icon: 'terminal',
    description: 'Build and maintain applications and APIs with C# and .NET.',
  },
  {
    title: 'Human Resources',
    icon: 'users',
    description: 'Support recruiting, onboarding, and day-to-day employee needs.',
  },
  {
    title: 'Digital Marketing',
    icon: 'radio',
    description: 'Plan digital campaigns, improve search visibility, and measure results.',
  },
  {
    title: 'QA',
    icon: 'shieldCheck',
    description: 'Test applications, document defects, and verify fixes before release.',
  },
] as const;

export const careerPositions = careerRoles.map(({ title }) => title);
