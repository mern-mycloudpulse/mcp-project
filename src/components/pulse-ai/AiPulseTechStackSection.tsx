'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import styles from './AiPulseTechStackSection.module.scss';

const toolkitIcons: Record<string, ReactNode> = {
  'Core languages and runtimes': <><path d="m9 7-5 5 5 5M15 7l5 5-5 5M13 4l-2 16" /></>,
  'Model training frameworks': <><circle cx="12" cy="12" r="3" /><circle cx="12" cy="4" r="2" /><circle cx="5" cy="8" r="2" /><circle cx="19" cy="8" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="m12 6v3M7 9l2.5 1.5M17 9l-2.5 1.5M8 17l2.4-2.5M16 17l-2.4-2.5" /></>,
  'LLM and agent orchestration': <><rect x="5" y="7" width="14" height="11" rx="3" /><path d="M9 11h.01M15 11h.01M9 15h6M12 3v4M8 3h8M3 11h2M19 11h2" /></>,
  'RAG and memory systems': <><ellipse cx="12" cy="5" rx="7" ry="3" /><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /><path d="m15 8 2-2 2 2" /></>,
  'Vector and knowledge stores': <><rect x="5" y="3" width="14" height="5" rx="2" /><rect x="5" y="10" width="14" height="5" rx="2" /><rect x="5" y="17" width="14" height="4" rx="2" /><path d="M9 5.5h.01M9 12.5h.01M9 19h.01" /></>,
  'Embedding and model hubs': <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" /><path d="m4.3 7.6 7.7 4.2 7.7-4.2M12 11.8V21" /></>,
  'Multi-modal pipelines': <><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="2" /><path d="m5 18 5-5 3 3 2-2 4 4" /></>,
  'Real-time and API gateways': <><path d="M6 18a4 4 0 0 1-.5-8A7 7 0 0 1 19 12a3 3 0 0 1-1 6Z" /><path d="M9 15h6M12 12v6" /></>,
  'Front-end and UX tooling': <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></>,
  'Workflow and ETL': <><circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="12" cy="18" r="2" /><path d="M8 6h8M17 8l-4 8M7 8l4 8" /></>,
  'DevOps and MLOps': <><path d="M8.5 8.5 6 6a3.5 3.5 0 1 0 0 5h12a3.5 3.5 0 1 0 0-5c-1 0-1.9.4-2.5 1.1L8.5 15.5A3.5 3.5 0 1 1 6 9.5h12a3.5 3.5 0 1 1-2.5 5.9Z" /></>,
  'Observability and evaluation': <><path d="M4 20V10M10 20V4M16 20v-7M22 20V7" /><path d="M2 20h21" /></>,
  'Safety and governance': <><path d="M12 3 5 6v5c0 4.7 2.9 8 7 10 4.1-2 7-5.3 7-10V6Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
  'Security and networking': <><circle cx="12" cy="12" r="3" /><circle cx="4" cy="7" r="2" /><circle cx="20" cy="7" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="m6 8 3.5 2M18 8l-3.5 2M7 18l3-3.5M17 18l-3-3.5" /></>,
  'Cloud and hardware infrastructure': <><path d="M6 18a4 4 0 0 1-.5-8A7 7 0 0 1 19 12a3 3 0 0 1-1 6Z" /><rect x="9" y="13" width="6" height="7" rx="1" /><path d="M11 15h2M11 18h2" /></>,
  Algorithms: <><path d="M5 5h5v5H5zM14 14h5v5h-5z"/><path d="M10 7.5h3a3.5 3.5 0 0 1 3.5 3.5v3M14 16.5h-3A3.5 3.5 0 0 1 7.5 13v-3"/></>,
  Fields: <><circle cx="12" cy="12" r="3"/><circle cx="5" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m7 7.5 2.7 2.7M17 7.5l-2.7 2.7M7 16.5l2.7-2.7M17 16.5l-2.7-2.7"/></>,
  Architectures: <><path d="m12 3 8 4-8 4-8-4 8-4Z"/><path d="m4 12 8 4 8-4M4 17l8 4 8-4"/></>,
  Cloud: <><path d="M7 18h11a4 4 0 0 0 .5-8A6 6 0 0 0 7.2 8.3 4.8 4.8 0 0 0 7 18Z"/><path d="M9 14h6M12 11v6"/></>,
  Languages: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></>,
  'Visualization Tools': <><path d="M4 20V11h4v9M10 20V5h4v15M16 20v-7h4v7M2 20h20"/></>,
  'Databases & Frameworks': <><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></>,
  'AI and Machine Learning Frameworks': <><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="2"/><circle cx="5" cy="8" r="2"/><circle cx="19" cy="8" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="m12 6v3M7 9l2.5 1.5M17 9l-2.5 1.5M8 17l2.4-2.5M16 17l-2.4-2.5"/></>,
  'Programming Languages': <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></>,
  'Data Processing Tools': <><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/><path d="m16 14 4 4M20 14l-4 4"/></>,
  'Cloud Platforms': <><path d="M7 18h11a4 4 0 0 0 .5-8A6 6 0 0 0 7.2 8.3 4.8 4.8 0 0 0 7 18Z"/><path d="M9 14h6M12 11v6"/></>,
  'MLOps and Deployment Tools': <><path d="M8.5 8.5 6 6a3.5 3.5 0 1 0 0 5h12a3.5 3.5 0 1 0 0-5c-1 0-1.9.4-2.5 1.1L8.5 15.5A3.5 3.5 0 1 1 6 9.5h12a3.5 3.5 0 1 1-2.5 5.9Z"/></>,
  'AI Frameworks': <><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="2"/><circle cx="5" cy="8" r="2"/><circle cx="19" cy="8" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="m12 6v3M7 9l2.5 1.5M17 9l-2.5 1.5M8 17l2.4-2.5M16 17l-2.4-2.5"/></>,
  'Deployment Tools': <><path d="M8.5 8.5 6 6a3.5 3.5 0 1 0 0 5h12a3.5 3.5 0 1 0 0-5c-1 0-1.9.4-2.5 1.1L8.5 15.5A3.5 3.5 0 1 1 6 9.5h12a3.5 3.5 0 1 1-2.5 5.9Z"/></>,
  'Data Processing': <><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></>,
  'Monitoring Tools': <><path d="M4 20V10M10 20V4M16 20v-7M22 20V7" /><path d="M2 20h21" /></>,
  TensorFlow: <><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="2"/><circle cx="5" cy="8" r="2"/><circle cx="19" cy="8" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="m12 6v3M7 9l2.5 1.5M17 9l-2.5 1.5M8 17l2.4-2.5M16 17l-2.4-2.5"/></>,
  PyTorch: <><path d="M12 3v5"/><path d="M16.5 6.5A7 7 0 1 1 8 5.7"/><circle cx="12" cy="15" r="2"/></>,
  Keras: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"/><path d="m8 8 4 4 4-4M12 12v5"/></>,
  'Foundation Models': <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
  Frameworks: <><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9h6v6H9z"/></>,
  Integrations: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/><path d="M10 7h4a3 3 0 0 1 3 3v4M14 17h-4a3 3 0 0 1-3-3v-4"/></>,
  'Business Intelligence': <><path d="M4 20V11h4v9M10 20V5h4v15M16 20v-7h4v7M2 20h20"/></>,
  'Natural Language Processing': <><path d="M4 5h16v11H8l-4 4Z"/><path d="M8 9h8M8 12h5"/></>,
  'Robotic Process Automation': <><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M9 11h.01M15 11h.01M9 15h6M12 3v4M8 3h8M3 11h2M19 11h2"/></>,
  'Generative AI': <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
  'Machine Learning': <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21h-4v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6V3h4v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
  'Predictive Analytics': <><path d="M4 19V5M4 19h16"/><path d="m7 15 4-4 3 2 5-6"/><path d="M16 7h3v3"/></>,
};

function TechIcon({ title }: { title: string }) {
  const icon = toolkitIcons[title] ?? <><path d="M4 5h16v12H8l-4 4Z"/><path d="M8 9h8M8 12h5"/></>;

  return (
    <span className={styles.icon} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {icon}
      </svg>
    </span>
  );
}

type TechItem = string | { readonly title: string; readonly description?: string };

export type AiPulseTechStackSectionProps = {
  title: string;
  items: readonly TechItem[];
  eyebrow?: string;
  description?: string;
  headingId?: string;
};

export function AiPulseTechStackSection({
  title,
  items,
  eyebrow,
  description,
  headingId = 'ai-pulse-tech-title',
}: AiPulseTechStackSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className="wrap">
        <motion.div
          className={styles.head}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow ? <span className={styles.badge}>{eyebrow}</span> : null}
          <h2 id={headingId}>{title}</h2>
          {description ? <p>{description}</p> : null}
        </motion.div>

        <div className={styles.grid}>
          {items.map((item, index) => {
            const normalized = typeof item === 'string' ? { title: item } : item;
            return (
              <motion.article
                className={styles.card}
                key={normalized.title}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: reduce ? 0 : (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <TechIcon title={normalized.title} />
                <div className={styles.copy}>
                  <h3>{normalized.title}</h3>
                  {normalized.description ? <p>{normalized.description}</p> : null}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
