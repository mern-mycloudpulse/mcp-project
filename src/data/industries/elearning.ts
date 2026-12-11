import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import type { CaseStudyGalleryProps } from '@/components/portfolio/CaseStudyGallery';

const imagePath = '/images/portfolio/elearning-solutions';

export const elearningGallery = {
  title: 'E-Learning Platform Gallery',
  description: 'Explore the mobile learner experience and the web dashboards for learners and course administrators.',
  items: [
    {
      image: `${imagePath}/web-learner-dashboard.webp`,
      imageAlt: 'Web learner dashboard for viewing courses and learning progress',
      kind: 'web',
    },
    {
      image: `${imagePath}/web-course-admin.webp`,
      imageAlt: 'Web course administration dashboard',
      kind: 'web',
    },
    {
      image: `${imagePath}/mobile-course-discovery.webp`,
      imageAlt: 'Mobile course discovery screen',
      kind: 'mobile',
    },
    {
      image: `${imagePath}/mobile-lesson-player.webp`,
      imageAlt: 'Mobile lesson player',
      kind: 'mobile',
    },
    {
      image: `${imagePath}/mobile-quiz-assessment.webp`,
      imageAlt: 'Mobile quiz and assessment screen',
      kind: 'mobile',
    },
    {
      image: `${imagePath}/mobile-learning-progress.webp`,
      imageAlt: 'Mobile learning progress screen',
      kind: 'mobile',
    },
  ],
} satisfies Pick<CaseStudyGalleryProps, 'title' | 'description' | 'items'>;

export const elearningPage = {
  slug: 'elearning-solutions',
  route: '/elearning-solutions',
  name: 'E-Learning Solutions',
  label: 'EdTech · Platform Concept',
  headline: 'One place to learn, teach, and track progress',
  description: 'A cloud learning platform concept that brings self-paced courses, live classes, assessments, and progress tracking into one experience.',
  contribution: 'MyCloudPulse explored how learners, instructors, and administrators could work from a shared learning platform.',
  heroCta: 'Explore the Concept',
  theme: 'education',
  image: `${imagePath}/hero-section.webp`,
  imageAlt: 'E-learning platform concept on web and mobile',
  overview: {
    title: 'A shared workspace for online learning',
    paragraphs: [
      'The concept connects the course catalog, virtual classroom, and assessment tools so learners can see what to study next and where they left off.',
      'Instructors can organize content and review progress, while administrators can manage access and track activity across programs.',
    ],
    facts: [
      { label: 'Industry', value: 'Education & Learning' },
      { label: 'Project type', value: 'Platform concept' },
      { label: 'Audience', value: 'Learners, instructors, and administrators' },
    ],
  },
  challenge: {
    title: 'Learning activity gets scattered across tools',
    paragraphs: [
      'When course materials, class links, and results live in different places, learners spend time figuring out where to go next. Instructors also have to piece together participation and assessment data.',
    ],
    bullets: ['Give learners a clear next step', 'Keep lessons, classes, and assessments together', 'Give instructors a consistent view of progress'],
  },
  solution: {
    title: 'Connect course delivery with learning progress',
    paragraphs: [
      'The concept organizes recorded lessons, live sessions, and assessments around the same course. A learner dashboard shows progress and upcoming activities, while instructors can review participation and results.',
    ],
    bullets: ['Self-paced courses with progress tracking', 'Live classes linked from the course', 'Role-based access for learners, instructors, and administrators'],
  },
  features: [
    { icon: 'library', title: 'Course library', description: 'Organize videos and learning resources into modules with a clear sequence.' },
    { icon: 'play', title: 'Virtual classrooms', description: 'Make scheduled classes and webinars accessible from the relevant course.' },
    { icon: 'records', title: 'Assessments', description: 'Use quizzes, exams, and simulations to review what learners understood.' },
    { icon: 'performance', title: 'Progress analytics', description: 'Show participation, completion, and assessment results in one view.' },
    { icon: 'engagement', title: 'Learning milestones', description: 'Recognize progress with points, badges, and optional leaderboards.' },
    { icon: 'security', title: 'Learner privacy', description: 'Define access by role and protect learner records with encryption.' },
  ],
  experience: {
    title: 'From the first lesson to the next milestone',
    subtitle: 'The learner journey',
    paragraphs: ['Learners can resume a course on another device, join a scheduled class, and review their progress from the same dashboard.'],
  },
  journey: [
    { title: 'Choose a course', description: 'Review the modules and upcoming sessions before starting.' },
    { title: 'Study and participate', description: 'Watch lessons, attend live classes, and complete assessments.' },
    { title: 'Review progress', description: 'See completed work, assessment results, and the next activity.' },
  ],
  technology: {
    intro: 'The concept groups the platform around course delivery, live learning, and access to learner data.',
    groups: [
      { title: 'Course delivery', icon: 'platform', items: ['Cloud LMS', 'Responsive web', 'Video lessons'] },
      { title: 'Learning tools', icon: 'integration', items: ['Web conferencing', 'Assessment engine', 'Progress analytics'] },
      { title: 'Data protection', icon: 'shield', items: ['Role-based access', 'Encryption'] },
    ],
    closing: 'Each module supports the same course and learner record.',
  },
  process: [
    { title: 'Map the roles', description: 'Identify what learners, instructors, and administrators need at each step.' },
    { title: 'Define course workflows', description: 'Connect enrollment, lessons, live sessions, and assessments.' },
    { title: 'Plan progress reporting', description: 'Give each role the activity and results it needs to see.' },
  ],
  results: {
    title: 'What the concept is designed to improve',
    paragraphs: ['The design gives each role a consistent place to find course activity and act on it.'],
    bullets: ['Learners can find the next activity from their course dashboard.', 'Instructors can review participation and assessments in context.', 'Administrators can manage access and review activity across programs.'],
  },
  highlights: [{ label: 'Core scope', value: 'Courses, live classes, assessments, and progress reporting' }],
  faqs: [
    { q: 'Who is the platform concept designed for?', a: 'The workflows are designed for education providers and training teams that manage courses, instructors, and learner progress.' },
    { q: 'How do live and self-paced learning fit together?', a: 'Recorded lessons, scheduled classes, and assessments are grouped within the same course.' },
  ],
  finalCta: {
    title: 'Design an e-learning platform around your program',
    description: 'Tell us how you deliver courses, assess learners, and track progress.',
    button: 'Discuss Your Project',
  },
  seo: {
    title: 'E-Learning Platform Concept | MyCloudPulse Portfolio',
    description: 'Explore MyCloudPulse’s e-learning platform concept for self-paced courses, live classrooms, assessments, and progress tracking.',
  },
} satisfies ProjectCaseStudy;
