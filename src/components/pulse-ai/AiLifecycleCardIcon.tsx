import type { ReactNode } from 'react';
import styles from './AiLifecycleServicePage.module.scss';

const serviceIcons: Record<string, ReactNode> = {
  'AI & ML Strategy Consulting': <><path d="M4 19V9l8-5 8 5v10"/><path d="M8 16v-4h8v4M9 20h6"/></>,
  'Data Assessment & Preparation': <><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/><path d="m9 18 2 2 4-4"/></>,
  'Predictive Analytics': <><path d="M4 19V5M4 19h16"/><path d="m7 15 4-4 3 2 5-6"/><path d="M16 7h3v3"/></>,
  'Machine Learning Consulting': <><rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M19 9h3M2 15h3M19 15h3"/></>,
  'Natural Language Processing': <><path d="M4 5h16v11H8l-4 4Z"/><path d="M8 9h8M8 12h5"/></>,
  'Computer Vision': <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
  'AI Software Development': <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/></>,
  'Robotic Process Automation': <><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M9 11h.01M15 11h.01M9 15h6M12 3v4M8 3h8M3 11h2M19 11h2"/></>,
  'Personalization & Recommendation Engines': <><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.7-3.5 2.5-5 5.5-5s4.8 1.5 5.5 5"/><path d="m17 7 .8 1.7L20 9l-1.6 1.3.4 2.2L17 11.4l-1.8 1.1.4-2.2L14 9l2.2-.3Z"/></>,
  'AI + IoT Solutions': <><circle cx="12" cy="12" r="3"/><circle cx="4" cy="7" r="2"/><circle cx="20" cy="7" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="m6 8 3.5 2M18 8l-3.5 2M7 18l3-3.5M17 18l-3-3.5"/></>,
  'Fraud Detection': <><path d="M12 3 5 6v5c0 4.7 2.9 8 7 10 4.1-2 7-5.3 7-10V6Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
  'AI Chatbots & Virtual Assistants': <><path d="M4 5h16v12H9l-5 4Z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></>,
  'Deep Learning': <><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4" r="2"/><circle cx="5" cy="8" r="2"/><circle cx="19" cy="8" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/><path d="m12 6v3M7 9l2.5 1.5M17 9l-2.5 1.5M8 17l2.4-2.5M16 17l-2.4-2.5"/></>,
  'Business Intelligence': <><path d="M4 20V11h4v9M10 20V5h4v15M16 20v-7h4v7M2 20h20"/></>,
  'Generative AI Consulting': <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
};

const fallbackIcons: Record<string, ReactNode> = {
  analytics: <><path d="M4 19V5M4 19h16"/><path d="m7 15 4-4 3 2 5-6"/><path d="M16 7h3v3"/></>,
  automation: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
  language: <><path d="M4 5h16v11H8l-4 4Z"/><path d="M8 9h8M8 12h5"/></>,
  vision: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
  security: <><path d="M12 3 5 6v5c0 4.7 2.9 8 7 10 4.1-2 7-5.3 7-10V6Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
  scale: <><path d="M5 18V9M12 18V5M19 18v-6"/><path d="M3 18h18M7 7l5-4 5 4"/></>,
  people: <><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20c.6-4 2.5-6 6-6s5.4 2 6 6M14 15c3.6-.6 5.9 1 6.5 4"/></>,
  default: <><path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/></>,
};

function getFallbackIcon(title: string) {
  const value = title.toLowerCase();
  if (/(predict|forecast|decision|accuracy|real-time)/.test(value)) return fallbackIcons.analytics;
  if (/(automation|process|operational|optimization|learning)/.test(value)) return fallbackIcons.automation;
  if (/(language|chat|nlp)/.test(value)) return fallbackIcons.language;
  if (/(vision|image)/.test(value)) return fallbackIcons.vision;
  if (/(security|fraud|risk)/.test(value)) return fallbackIcons.security;
  if (/(scale|infrastructure|integration)/.test(value)) return fallbackIcons.scale;
  if (/(customer|personal|engineer|agile|experience)/.test(value)) return fallbackIcons.people;
  return fallbackIcons.default;
}

export function AiLifecycleCardIcon({ title, className }: { title: string; className?: string }) {
  const icon = serviceIcons[title] ?? getFallbackIcon(title);

  return <span className={className ?? styles.cardIcon} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{icon}</svg>
  </span>;
}
