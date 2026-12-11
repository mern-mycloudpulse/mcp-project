import { IndustryImage } from './IndustryImage';
import { IndustryContactCta } from './IndustryContactCta';
import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import styles from './IndustryExperiencePage.module.scss';

type Props = {
  id: string;
  content: IndustryPageData['security'];
};

export function IndustryHireDevelopersSection({ id, content }: Props) {
  return (
    <section className={`${styles.security} ${styles.securityCompact}`} aria-labelledby={`${id}-security-title`}>
      <div className={`wrap ${styles.securityGrid}`}>
        <div className={styles.securityCopy}>
          <h2 id={`${id}-security-title`}>{content.title}</h2>
          {content.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}
          {content.cta ? (
            <IndustryContactCta buttonLabel={content.cta} alignLeft fitWidth compactBottom className={styles.securityCta} />
          ) : null}
        </div>
        <div className={`${styles.securityMedia} ${styles.securityMediaDesktop}`}>
          <IndustryImage
            src={content.image}
            alt={content.imageAlt}
            fill
            sizes="(max-width: 860px) calc(100vw - clamp(28px, 5vw, 48px)), (max-width: 1288px) calc(42.5vw - 37.4px), 510px"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
