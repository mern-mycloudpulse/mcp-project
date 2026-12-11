'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  getPortfolioOverview,
  PORTFOLIO_CATEGORY_TONE,
  type PortfolioProduct,
} from '@/data/portfolio/portfolio';
import { useContactModal } from '@/components/ContactModalProvider';
import { PortfolioReveal, portfolioEase } from '@/components/portfolio/PortfolioReveal';
import { SectionSkeleton } from '@/components/SectionSkeleton';

const PortfolioProductBelowFold = dynamic(
  () =>
    import('@/components/portfolio/PortfolioProductBelowFold').then((m) => ({
      default: m.PortfolioProductBelowFold,
    })),
  {
    loading: () => <SectionSkeleton variant="grid" />,
    ssr: false,
  },
);

export function PortfolioProductPage({ product }: { product: PortfolioProduct }) {
  const { openPopupModal } = useContactModal();
  const reduce = useReducedMotion();
  const overview = getPortfolioOverview(product.shortTitle);
  const tone = PORTFOLIO_CATEGORY_TONE[product.category];

  return (
    <div className={`pf pf-product ${tone}`}>
      <section className="pf-prod-hero">
        <div className="pf-prod-hero-bg" aria-hidden="true">
          <span className="pf-prod-hero-wash" />
          <span className="pf-prod-hero-grid" />
          <motion.span
            className="pf-prod-blob pf-prod-blob--a"
            animate={reduce ? undefined : { y: [0, -16, 0], scale: [1, 1.06, 1] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className="pf-prod-blob pf-prod-blob--b"
            animate={reduce ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="wrap pf-prod-hero-layout">
          <div className="pf-prod-hero-copy">
            <motion.nav
              className="pf-crumbs"
              aria-label="Breadcrumb"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: portfolioEase }}
            >
              <Link href="/portfolio">Portfolio</Link>
              <span>/</span>
              <span>{product.shortTitle}</span>
            </motion.nav>

            <motion.p
              className="pf-brand"
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: reduce ? 0 : 0.05, ease: portfolioEase }}
            >
              MyCloudPulse · {product.badge}
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: reduce ? 0 : 0.1, ease: portfolioEase }}
            >
              {product.shortTitle}
              <span> built to launch</span>
            </motion.h1>

            <motion.p
              className="pf-prod-lead"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: reduce ? 0 : 0.18, ease: portfolioEase }}
            >
              White-label apps, website, and admin — ready to brand for your market.
            </motion.p>

            <motion.div
              className="pf-hero-actions"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: reduce ? 0 : 0.26, ease: portfolioEase }}
            >
              <button type="button" className="pf-btn pf-btn--primary" onClick={openPopupModal}>
                Request demo
              </button>
              <a href="#package" className="pf-btn pf-btn--ghost">
                View package
              </a>
            </motion.div>
          </div>

          <motion.div
            className="pf-prod-stage"
            initial={reduce ? false : { opacity: 0, x: 36, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.85, delay: reduce ? 0 : 0.15, ease: portfolioEase }}
            aria-hidden="true"
          >
            <div className="pf-prod-device pf-prod-device--desk">
              <div className="pf-prod-device-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="pf-prod-device-screen">
                <strong>{product.shortTitle}</strong>
                <em>Admin dashboard</em>
                <div className="pf-prod-bars">
                  <i style={{ width: '72%' }} />
                  <i style={{ width: '54%' }} />
                  <i style={{ width: '86%' }} />
                  <i style={{ width: '40%' }} />
                </div>
              </div>
            </div>

            <motion.div
              className="pf-prod-device pf-prod-device--phone"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="pf-prod-notch" />
              <div className="pf-prod-phone-ui">
                <b>{product.tags[0] ?? 'Customer App'}</b>
                <small>Live order flow</small>
                <div className="pf-prod-phone-cards">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="pf-section" id="overview">
        <div className="wrap">
          <PortfolioReveal className="pf-sec-head">
            <span className="pf-kicker">Overview</span>
            <h2>What this solution delivers</h2>
            <p>Scope, audience, and why teams pick this white-label stack.</p>
          </PortfolioReveal>
          <div className="pf-overview">
            {overview.map((item, i) => (
              <PortfolioReveal key={item.title} delay={i * 0.07}>
                <article className="pf-panel-card">
                  <span className="pf-why-num">0{i + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </PortfolioReveal>
            ))}
          </div>
        </div>
      </section>

      <PortfolioProductBelowFold product={product} />
    </div>
  );
}
