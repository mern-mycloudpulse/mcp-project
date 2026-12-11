'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PortfolioReveal } from '@/components/portfolio/PortfolioReveal';
import type { ProjectCaseStudy } from '@/data/portfolio/projectDetails';
import styles from './CaseStudyFaq.module.scss';

export type CaseStudyFaqItem = {
  question: string;
  answer: string | string[];
};

export type CaseStudyFaqProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: ReadonlyArray<CaseStudyFaqItem> | CaseStudyFaqItem[];
  defaultOpenIndex?: number;
  project?: ProjectCaseStudy;
  className?: string;
};

export function CaseStudyFaq({
  id = 'faq',
  title = 'Frequently Asked Questions',
  description = 'Answers that clarify scope, architecture, and delivered capabilities.',
  items,
  defaultOpenIndex = 0,
  project,
  className = '',
}: CaseStudyFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  const resolvedTitle = title;
  const resolvedDescription = description;

  const resolvedItems: CaseStudyFaqItem[] = items
    ? [...items]
    : project?.faqs
    ? project.faqs.map((f) => ({ question: f.q, answer: f.a }))
    : [
        {
          question: 'Which platforms does this case study cover?',
          answer:
            'The delivered BoomFlix browsing experience on web and mobile viewports, including category navigation, shelves, title pages, and Buy Plan entry.',
        },
        {
          question: 'What content types can audiences browse?',
          answer:
            'Movies and series from the home catalogue, mini dramas, audiobooks and audio series on Story Hub, and creator videos such as Vocal for Local.',
        },
        {
          question: 'What is confirmed about subscriptions?',
          answer:
            'The UI exposes a Buy Plan action for subscription access. This page does not assert checkout completion rates or plan-tier details beyond that visible entry point.',
        },
        {
          question: 'How is content management handled for operators?',
          answer:
            'The public experience is structured so new titles can land in categories, ranked shelves, and collections. Operator CMS internals are outside the verified scope of this write-up.',
        },
      ];

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className={`${styles.faqSection} ${className}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className={styles.container}>
        {/* Header with Centered Title & Description */}
        <PortfolioReveal className={styles.sectionHeader}>
          <h2 id={`${id}-heading`} className={styles.sectionHeading}>
            {resolvedTitle}
          </h2>
          {resolvedDescription && <p className={styles.sectionDescription}>{resolvedDescription}</p>}
        </PortfolioReveal>

        {/* Accordion List */}
        <div className={styles.faqList}>
          {resolvedItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <PortfolioReveal key={item.question || idx} delay={idx * 0.05} y={12}>
                <div className={`${styles.faqItem} ${isOpen ? styles.isOpen : ''}`}>
                  <button
                    type="button"
                    className={styles.faqQuestion}
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-answer-${idx}`}
                  >
                    <span>{item.question}</span>
                    <span className={styles.iconCircle} aria-hidden="true">
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${id}-answer-${idx}`}
                        className={styles.faqAnswer}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className={styles.answerInner}>
                          {(Array.isArray(item.answer) ? item.answer : [item.answer]).map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </PortfolioReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
