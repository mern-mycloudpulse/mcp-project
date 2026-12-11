'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import Image from 'next/image';
import { useContactModal } from '@/components/ContactModalProvider';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import datingStyles from '@/components/industries/dating/DatingServicesCta.module.scss';
import compact from '@/components/industries/shared/IndustryBackgroundCta.module.scss';
import styles from './CaseStudyIndustryCta.module.scss';

export type CaseStudyIndustryCtaProps = {
  id?: string;
  titleId?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  image?: string;
  imageAlt?: string;
  className?: string;
  onButtonClick?: () => void;
  openContactPopup?: boolean;
};

export function CaseStudyIndustryCta({
  id = 'case-study-cta',
  titleId = 'case-study-cta-title',
  eyebrow = 'Ready to build',
  title = 'Turn Your Streaming Idea Into a Working Entertainment Platform',
  description = 'Build a multi-device entertainment platform with discovery, playback, profiles, and subscriptions that audiences can start using from day one.',
  buttonLabel = 'Start Your Journey Today',
  image = '/images/portfolio/boomflix/cta.webp',
  imageAlt = 'Streamly - The Last Horizon Mockup',
  className = '',
  onButtonClick,
  openContactPopup = false,
}: CaseStudyIndustryCtaProps) {
  const { openModal, openPopupModal } = useContactModal();
  const handleClick = onButtonClick ?? (openContactPopup ? openPopupModal : openModal);

  return (
    <section className={`${styles.section} ${className}`} id={id} aria-labelledby={titleId}>
      <div className={styles.container}>
        <PortfolioReveal>
          <aside className={[datingStyles.panel, compact.panel, compact.artwork, styles.panel].join(' ')} aria-labelledby={titleId}>
            <div className={compact.bgDecor} aria-hidden="true">
              <div className={compact.circleTopLeft} />
              <div className={compact.circleBottomRight} />
              <div className={compact.bubbleOne} />
              <div className={compact.bubbleTwo} />
              <div className={compact.bubbleThree} />
            </div>
            <div className={[datingStyles.copy, compact.copy].join(' ')}>
              {eyebrow && <span className={datingStyles.eyebrow}>{eyebrow}</span>}
              <h2 id={titleId}>{title}</h2>
              {description && <p>{description}</p>}
              <button
                type="button"
                className={['btn', datingStyles.action, styles.action].join(' ')}
                onClick={handleClick}
              >
                {buttonLabel} <CtaArrowIcon />
              </button>
            </div>
            <div className={[datingStyles.media, compact.media].join(' ')}>
              <div className={compact.frame}>
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 600px) 92vw, (max-width: 1200px) 40vw, 480px"
                  unoptimized
                  loading="lazy"
                  className={compact.image}
                />
                <div className={compact.bottomGradient} aria-hidden="true" />
              </div>
            </div>
          </aside>
        </PortfolioReveal>
      </div>
    </section>
  );
}
