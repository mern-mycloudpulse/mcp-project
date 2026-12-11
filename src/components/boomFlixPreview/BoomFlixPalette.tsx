import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import { boomFlixPreview } from '@/data/boomFlixPreview';
import styles from './BoomFlixPreview.module.scss';

export function BoomFlixPalette() {
  const { palette } = boomFlixPreview;

  return (
    <section className={styles.palette} id={palette.id}>
      <div className={`${styles.container} ${styles.paletteGrid}`}>
        <PortfolioReveal>
          <h2 className={styles.sectionHeading}>
            {palette.title} <span>{palette.titleAccent}</span> {palette.titleRest}
          </h2>
          <p>{palette.description}</p>
          <div className={styles.typeSample}>
            <p className={styles.typeLabel}>{palette.typeLabel}</p>
            <p className={styles.typeDisplay}>{palette.typeDisplay}</p>
            <p className={styles.typeName}>{palette.typeName}</p>
          </div>
        </PortfolioReveal>
        <PortfolioReveal delay={0.06}>
          <div className={styles.swatches} aria-label="BoomFlix color swatches">
            {palette.swatches.map((swatch) => (
              <div
                key={swatch.hex}
                className={`${styles.swatch}${swatch.light ? ` ${styles.swatchLight}` : ''}`}
                style={{
                  background: swatch.hex,
                  color: swatch.darkText ? '#111' : '#fff',
                }}
              >
                {swatch.hex}
              </div>
            ))}
          </div>
        </PortfolioReveal>
      </div>
    </section>
  );
}
