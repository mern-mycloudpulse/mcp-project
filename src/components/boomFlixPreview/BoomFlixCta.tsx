import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import { boomFlixPreview } from '@/data/boomFlixPreview';
import { BoomFlixCtaButton } from './BoomFlixCtaButton';
import styles from './BoomFlixPreview.module.scss';

export function BoomFlixCta() {
  const { cta } = boomFlixPreview;

  return (
    <section className={styles.cta} id={cta.id}>
      <div className={`${styles.container} ${styles.ctaInner}`}>
        <PortfolioReveal>
          <h2>{cta.title}</h2>
          <p>{cta.description}</p>
        </PortfolioReveal>
        <PortfolioReveal delay={0.06}>
          <BoomFlixCtaButton label={cta.button} large />
        </PortfolioReveal>
      </div>
    </section>
  );
}
