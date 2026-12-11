import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import styles from './IndustryExperiencePage.module.scss';
import cards from './IndustryWhyChooseSection.module.scss';

type Props = {
  id: string;
  why: IndustryPageData['why'];
  compactTop?: boolean;
};

export function IndustryWhyChooseSection({ id, why, compactTop = false }: Props) {
  return (
    <section className={`${styles.section} ${styles.sectionShowcase}${compactTop ? ` ${styles.sectionCompactTop}` : ''}`} aria-labelledby={`${id}-why-title`}>
      <div className="wrap">
        <div className={styles.sectionHead}>
          <h2 id={`${id}-why-title`}>{why.title}</h2>
          {why.description && <p>{why.description}</p>}
        </div>
        <div className={`${styles.whyGrid} ${cards.grid}`}>
          {why.items.map((item, index) => (
            <article key={item.title} className={cards.card}>
              <div className={cards.numberRow} aria-hidden="true">
                <span className={cards.number}>{String(index + 1).padStart(2, '0')}</span>
                <span className={cards.line} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
