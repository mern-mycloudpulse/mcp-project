import Image from 'next/image';
import Link from 'next/link';
import { Banner } from '@/components/Banner';
import { goodfirms2025Emerging } from '@/data/blog/goodfirms2025Emerging';
import styles from './InsightArticle.module.scss';

type InsightArticleData = typeof goodfirms2025Emerging;

export function InsightArticle({ article }: { article: InsightArticleData }) {
  return (
    <div className={styles.page}>
      <Banner
        title="Featured Insight"
        text={article.dek}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'GoodFirms 2025' },
        ]}
      />
      <article className={styles.article}>
        <header className={styles.header}>
          <p className={styles.meta}>{article.companyLine}</p>
          <h1 className={styles.title}>{article.title}</h1>
          <p className={styles.dek}>{article.dek}</p>
        </header>

        <div className={styles.heroMedia}>
          <Image
            src={article.image}
            alt={article.imageAlt}
            width={1520}
            height={855}
            priority
            fetchPriority="high"
            unoptimized
            decoding="async"
            sizes="(max-width: 760px) 100vw, 760px"
            className={styles.heroImage}
          />
        </div>

        <div className={styles.body}>
          {article.sections.map((section) => (
            <section key={section.title} className={styles.section}>
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </section>
          ))}

          <aside className={styles.cta}>
            <h2 className={styles.ctaTitle}>Build what your business needs next</h2>
            <p className={styles.ctaText}>
              Talk with MyCloudPulse about practical digital products, AI, cloud, and technology solutions shaped around your goals.
            </p>
            <Link href="/contact" className="btn">
              Start a conversation
            </Link>
          </aside>
        </div>
      </article>
    </div>
  );
}
