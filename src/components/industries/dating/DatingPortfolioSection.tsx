import { IndustryPortfolioSection, type PortfolioProject } from '@/components/industries/shared/IndustryPortfolioSection';

const projects: PortfolioProject[] = [
  {
    name: 'Connectly',
    href: '/connectly',
    content: [
      { title: 'Challenge', description: 'A match should be able to become a conversation, including video, without skipping the steps in between.' },
      { title: 'Solution', description: 'People discover, match, and message first. Video calling is there when both people want a more direct conversation.' },
    ],
    cta: 'View Case Study',
    image: '/images/industries/dating/connectly-portfolio-1302x800.webp',
    imageAlt: 'Connectly dating app development portfolio with sign-in, chat, and video calling',
  },
  {
    name: 'Dating Cloud',
    href: '/datingCloud',
    content: [
      { title: 'Challenge', description: 'Some audiences want a contemporary place to meet online, not another general social feed.' },
      { title: 'Solution', description: 'Dating Cloud is a portfolio product built around discovery and meeting, so people can find each other and interact in one place.' },
    ],
    cta: 'View Case Study',
    image: '/images/industries/dating/dating-cloud-portfolio-1302x800.webp',
    imageAlt: 'Dating Cloud dating app development portfolio with welcome and profile discovery',
  },
  {
    name: 'Prem Sethu',
    href: '/premsetu-dating-app',
    content: [
      { title: 'Challenge', description: 'People need a clear way to introduce themselves and reach a conversation only when both sides agree.' },
      { title: 'Solution', description: 'Profiles and discovery come first. A match opens only after the interest is mutual, and that match is what starts the conversation.' },
    ],
    cta: 'View Case Study',
    image: '/images/industries/dating/premsetu-portfolio-1302x800.webp',
    imageAlt: 'Prem Sethu dating app development portfolio showing a mutual match',
  },
];

export function DatingPortfolioSection() {
  return (
    <IndustryPortfolioSection
      id="dating-work"
      theme="dating"
      title="Dating Platforms We Built"
      description="Explore the dating app development solutions that we have built to address different business requirements. Each platform shows our capacity to change concepts into compelling dating experiences."
      projects={projects}
    />
  );
}
