import type { LegalPageData } from '@/data/about/legalPages';
import { AboutPageHero } from '@/components/about/AboutPageHero';
import styles from './LegalDocumentPage.module.scss';

type LegalDocumentPageProps = {
  page: LegalPageData;
};

export default function LegalDocumentPage({ page }: LegalDocumentPageProps) {
  const isFaq = page.kind === 'faq';
  const contentId = `${page.slug}-content`;
  const tocItems = (page.sections ?? []).map((section) => ({
    id: section.id,
    label: section.title,
  }));

  return (
    <main className={`${styles.page} ${isFaq ? styles.faqPage : ''}`}>
      <AboutPageHero
        headingId={`${page.slug}-hero-title`}
        eyebrow="About"
        title={page.title}
        description={page.intro}
        image={`/images/about/${page.slug}.webp`}
        primaryCta={{ label: isFaq ? 'Browse Questions' : 'Read the Document', href: `#${contentId}` }}
      >
        {page.updatedAt ? (
          <p className={styles.updated}>Last Updated — {page.updatedAt}</p>
        ) : null}
      </AboutPageHero>

      <section id={contentId} className={styles.body}>
        <div className={`wrap ${isFaq ? styles.faqLayout : styles.layout}`}>
          {!isFaq ? (
            <aside className={styles.toc} aria-label="On this page">
              <p className={styles.tocTitle}>On this page</p>
              <nav>
                <ol className={styles.tocList}>
                  {tocItems.map((item, index) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>
                        <span className={styles.tocIndex}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>
          ) : null}

          <div className={styles.content}>
            {isFaq ? (
              <div className={styles.faqList}>
                {(page.faqs ?? []).map((item) => (
                  <article key={item.id} id={item.id} className={styles.faqItem}>
                    <h2>{item.question}</h2>
                    <p>{item.answer}</p>
                  </article>
                ))}
              </div>
            ) : (
              (page.sections ?? []).map((section) => (
                <article key={section.id} id={section.id} className={styles.section}>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
