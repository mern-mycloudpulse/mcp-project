import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import { boomFlixPreview } from '@/data/boomFlixPreview';
import styles from './BoomFlixPreview.module.scss';

export function BoomFlixHighlights() {
  const { highlights } = boomFlixPreview;

  return (
    <section className={styles.highlightsSection} id={highlights.id}>
      <div className={styles.container}>
        <PortfolioReveal className={styles.highlights}>
          {highlights.items.map((item) => (
            <div key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </PortfolioReveal>
      </div>
    </section>
  );
}
