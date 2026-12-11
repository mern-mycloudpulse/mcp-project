import { IndustryPortfolioSection } from '@/components/industries/shared/IndustryPortfolioSection';

export function EducationPortfolioSection({
  title = 'Our Education App Portfolio',
  description = 'Explore EduVanta, our education platform project connecting online teaching, learning, and digital assessment.',
}: { title?: string; description?: string }) {
  return (
    <IndustryPortfolioSection
      id="education-work"
      theme="dating"
      title={title}
      description={description}
      projects={[
        {
          name: 'EduVanta',
          href: '/edu-vanta',
          image: '/images/industries/education/eduvanta.webp',
          imageAlt: 'EduVanta education platform showcase',
          content: [
            { title: 'Challenge', description: 'Bring online classes, learning materials, tests, and student assessment into one connected environment for learners and educators.' },
            { title: 'Solution', description: 'EduVanta connects teaching, course content, digital testing, and learning progress within a centralized education platform.' },
          ],
        },
      ]}
    />
  );
}
