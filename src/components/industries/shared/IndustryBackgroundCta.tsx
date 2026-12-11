import { ContactPopupButton } from '@/components/ContactPopupButton';
import { IndustryImage } from './IndustryImage';
import styles from '@/components/industries/dating/DatingServicesCta.module.scss';
import compact from './IndustryBackgroundCta.module.scss';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

type IndustryBackgroundCtaProps = {
  titleId: string;
  eyebrow: string;
  title: string;
  description: string;
  buttonLabel: string;
  image?: string;
  imageAlt?: string;
};

export function IndustryBackgroundCta({ titleId, eyebrow, title, description, buttonLabel, image, imageAlt }: IndustryBackgroundCtaProps) {
  return (
    <aside className={[styles.panel, compact.panel, compact.artwork].join(' ')} aria-labelledby={titleId}>
      <div className={compact.bgDecor} aria-hidden="true">
        <div className={compact.circleTopLeft} />
        <div className={compact.circleBottomRight} />
        <div className={compact.bubbleOne} />
        <div className={compact.bubbleTwo} />
        <div className={compact.bubbleThree} />
      </div>
      <div className={[styles.copy, compact.copy].join(' ')}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 id={titleId}>{title}</h2>
        <p>{description}</p>
        <ContactPopupButton className={['btn', styles.action].join(' ')}>
          {buttonLabel} <CtaArrowIcon />
        </ContactPopupButton>
      </div>
      <div className={[styles.media, compact.media].join(' ')}>
        <div className={compact.frame}>
          <IndustryImage
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 600px) 92vw, (max-width: 1200px) 40vw, 480px"
            loading="lazy"
            className={compact.image}
          />
          <div className={compact.bottomGradient} aria-hidden="true" />
        </div>
      </div>
    </aside>
  );
}
