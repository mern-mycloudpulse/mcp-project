'use client';

import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import { getProjectPalette } from '@/data/portfolio/projectPalettes';
import styles from './CaseStudyPalette.module.scss';

export type CaseStudyPaletteColor = {
  hex: string;
  text?: 'light' | 'dark';
};

export type CaseStudyPaletteProps = {
  id?: string;
  project?: ProjectCaseStudy;
  title?: string;
  fontName?: string;
  fontWeights?: ReadonlyArray<string> | string[];
  colors?: ReadonlyArray<CaseStudyPaletteColor> | CaseStudyPaletteColor[];
  className?: string;
};

const defaultColors: CaseStudyPaletteColor[] = [
  { hex: '#EEB111', text: 'light' },
  { hex: '#EAEAEA', text: 'dark' },
  { hex: '#040404', text: 'light' },
  { hex: '#E21735', text: 'light' },
  { hex: '#000000', text: 'light' },
  { hex: '#9B9898', text: 'light' },
  { hex: '#E8E8E8', text: 'dark' },
  { hex: '#FFFFFF', text: 'dark' },
];

const defaultWeights = ['Regular', 'Medium', 'Semibold', 'Bold'];

function contrastText(hex: string): 'light' | 'dark' {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.65 ? 'dark' : 'light';
}

export function CaseStudyPalette({
  id = 'palette',
  project,
  title = 'Color Palette & Typography',
  fontName,
  fontWeights,
  colors,
  className = '',
}: CaseStudyPaletteProps) {
  const projectPalette = getProjectPalette(project?.slug);
  const resolvedColors = [...(colors ?? projectPalette?.colors ?? defaultColors)];
  const resolvedWeights = [...(fontWeights ?? projectPalette?.fontWeights ?? defaultWeights)];
  const resolvedFontName = fontName ?? projectPalette?.fontName ?? 'ROBOTO';
  const [titleStart, titleEnd] = title.includes('&')
    ? [title.slice(0, title.indexOf('&')).trim(), title.slice(title.indexOf('&') + 1).trim()]
    : [title, ''];

  return (
    <section className={`${styles.paletteSection} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        <PortfolioReveal className={styles.header}>
          <h2 id={`${id}-heading`} className={styles.heading}>
            {titleStart}
            {titleEnd ? (
              <>
                {' '}
                <span className={styles.ampersand}>&</span> {titleEnd}
              </>
            ) : null}
          </h2>
        </PortfolioReveal>

        <div className={styles.grid}>
          <PortfolioReveal className={styles.typography} delay={0.04}>
            <div className={styles.specimen} aria-hidden="true">
              Aa
            </div>
            <p className={styles.fontName}>{resolvedFontName}</p>
            <p className={styles.weights}>{resolvedWeights.join(', ')}</p>
            <div className={styles.alphabet}>
              <span>The quick brown fox jumps over the lazy dog.</span>
              <span>Clear typography helps users read with ease.</span>
            </div>
          </PortfolioReveal>

          <PortfolioReveal className={styles.swatches} delay={0.08}>
            {resolvedColors.map((color) => {
              const textTone = color.text ?? contrastText(color.hex);
              return (
                <div
                  key={`${project?.slug ?? 'default'}-${color.hex}`}
                  className={`${styles.swatch} ${textTone === 'dark' ? styles.swatchDarkText : styles.swatchLightText}`}
                  style={{ backgroundColor: color.hex }}
                >
                  <span>{color.hex.toUpperCase()}</span>
                </div>
              );
            })}
          </PortfolioReveal>
        </div>
      </div>
    </section>
  );
}
