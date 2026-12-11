import type { IndustryPageData } from '@/data/industries/industryPageTypes';
import styles from './IndustryExperiencePage.module.scss';
import processStyles from './IndustryProcessSection.module.scss';

type Props = {
  id: string;
  process: IndustryPageData['process'];
};

export function IndustryProcessSection({ id, process }: Props) {
  return (
    <section className={`${styles.section} ${styles.sectionCompactBottom}`} aria-labelledby={`${id}-process-title`}>
      <div className="wrap">
        <div className={processStyles.heading}>
          <h2 id={`${id}-process-title`}>{process.title}</h2>
          {process.description && <p>{process.description}</p>}
        </div>
        <ol className={processStyles.steps}>
          {process.items.map((item, index) => (
            <li key={item.title}>
              <div className={processStyles.stepHeader} aria-hidden="true">
                <span className={processStyles.number}>
                  STEP {index + 1}
                  <svg
                    className={processStyles.caret}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>
              </div>
              <div className={processStyles.copy}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
