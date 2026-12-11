import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import { boomFlixPreview } from '@/data/boomFlixPreview';
import styles from './BoomFlixPreview.module.scss';

export function BoomFlixPlatforms() {
  const { platforms } = boomFlixPreview;

  return (
    <section className={styles.platforms} id={platforms.id}>
      <div className={styles.container}>
        <PortfolioReveal className={`${styles.sectionIntro} ${styles.sectionIntroLight}`}>
          <h2>{platforms.title}</h2>
          <p>{platforms.description}</p>
        </PortfolioReveal>
        <div className={styles.platformGrid}>
          {platforms.items.map((item, index) => (
            <PortfolioReveal key={item.title} delay={0.04 * index}>
              <article className={styles.platformCard}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            </PortfolioReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
