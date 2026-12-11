import { ContactPopupButton } from '@/components/ContactPopupButton';
import { IndustryImage } from './IndustryImage';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import styles from './IndustryExperiencePage.module.scss';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

type IndustryIntroSectionProps = {
  id: string;
  content: IndustryPageData;
  eyebrow: string;
};

export function IndustryIntroSection({ id, content, eyebrow }: IndustryIntroSectionProps) {
  const food = content.slug === 'food-delivery-app-development';

  return (
    <section className={`${styles.intro} ${styles.introDating}${food ? ` ${styles.introFood}` : ''}`} aria-labelledby={`${id}-intro-title`}>
      <div className={`wrap ${styles.introGrid}`}>
        <div className={styles.introCopy}>
          <div className={styles.introLead}>
            <span className={styles.introEyebrow}>{eyebrow}</span>
            <h2 id={`${id}-intro-title`}>{content.intro.title}</h2>
          </div>
          <div className={styles.introFollow}>
            <div className={styles.introBody}>
              {content.intro.description.split('\n\n').map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
            <ContactPopupButton className={`btn ${styles.introCta}`}>
              Get a Free Consultation <CtaArrowIcon />
            </ContactPopupButton>
          </div>
        </div>
        <div className={styles.introMedia}>
          <div className={styles.introMediaFrame}>
            <IndustryImage
              src={content.intro.image}
              alt={content.intro.imageAlt ?? content.hero.imageAlt}
              fill
              sizes="(max-width: 860px) calc(100vw - clamp(28px, 5vw, 48px)), (max-width: 1288px) 46vw, 550px"
              loading="lazy"
            />
          </div>
          <div className={styles.introMediaGlow} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
