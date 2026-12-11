'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { aiConsultingPage } from '@/data/pulse-ai/aiConsultingPage';
import styles from '@/components/AiDevelopmentPage.module.scss';

function ServiceIcon({ index }: { index: number }) {
  const icons = [
    <><path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4" /><circle cx="12" cy="12" r="4.5" /><path d="m8.8 8.8-2.2-2.2M17.4 17.4l-2.2-2.2M15.2 8.8l2.2-2.2M6.6 17.4l2.2-2.2" /></>,
    <><circle cx="11" cy="11" r="7" /><circle cx="11" cy="11" r="3" /><path d="m16.2 16.2 4.3 4.3M11 1.5V4M1.5 11H4" /></>,
    <><path d="m12 2.5 8 4.4v10.2l-8 4.4-8-4.4V6.9Z" /><path d="m4.3 7 7.7 4.3L19.7 7M12 11.3v10" /></>,
    <><path d="M5 18.5h8.5a5.5 5.5 0 1 0 0-11H9A6 6 0 0 0 5 18.5Z" /><path d="m15.8 3 .7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7Z" /></>,
    <><ellipse cx="12" cy="5.5" rx="7.5" ry="3" /><path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" /></>,
    <><path d="M9.5 14.5 14.5 9M7.2 16.8l-1.3 1.3a3.5 3.5 0 0 1-5-5l3.4-3.4a3.5 3.5 0 0 1 5 0M16.8 7.2l1.3-1.3a3.5 3.5 0 0 1 5 5l-3.4 3.4a3.5 3.5 0 0 1-5 0" /></>,
  ];

  return <span className={styles.serviceIcon} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[index % icons.length]}
    </svg>
  </span>;
}

export function AiServicesGrid() {
  const reduce = useReducedMotion();

  return <div className={styles.serviceGrid}>
    {aiConsultingPage.services.items.map((item, index) => <motion.article
      className={styles.serviceCard}
      key={item.title}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.serviceCardHead}>
        <ServiceIcon index={index} />
        <h3>{item.title}</h3>
      </div>
      <p>{item.description}</p>
      <span className={styles.serviceCardAccent} aria-hidden="true" />
    </motion.article>)}
  </div>;
}
