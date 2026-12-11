'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  getPortfolioFaqs,
  portfolioShared,
  PORTFOLIO_CATEGORY_TONE,
  type PortfolioProduct,
} from '@/data/portfolio/portfolio';
import { useContactModal } from '@/components/ContactModalProvider';
import { PortfolioReveal, portfolioEase } from '@/components/portfolio/PortfolioReveal';
import { LazyMount } from '@/components/LazyMount';
import { SectionSkeleton } from '@/components/SectionSkeleton';

function PackageTabs({ tone }: { tone: string }) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const activePkg = portfolioShared.packages[tab];

  return (
    <section className="pf-section pf-section--soft" id="package">
      <div className="wrap">
        <PortfolioReveal className="pf-sec-head">
          <span className="pf-kicker">Package</span>
          <h2>Everything in the box</h2>
          <p>Mobile apps, website, and admin panel — ready to white-label.</p>
        </PortfolioReveal>

        <PortfolioReveal delay={0.06}>
          <div className="pf-tabs" role="tablist" aria-label="Package modules">
            {portfolioShared.packages.map((pkg, i) => (
              <button
                key={pkg.id}
                type="button"
                role="tab"
                aria-selected={tab === i}
                className={tab === i ? 'is-on' : undefined}
                onClick={() => setTab(i)}
              >
                {tab === i ? (
                  <motion.span
                    layoutId="pf-prod-tab"
                    className="pf-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span>{pkg.label}</span>
              </button>
            ))}
          </div>
        </PortfolioReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activePkg.id}
            className="pf-tab-panel pf-tab-panel--rich"
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: portfolioEase }}
          >
            <div className="pf-tab-copy">
              <h3>{activePkg.title}</h3>
              <p>{activePkg.text}</p>
              <ul>
                {activePkg.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className={`pf-tab-visual ${tone}`} aria-hidden="true">
              <strong>{activePkg.label}</strong>
              <span>Included module</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="pf-section" id="features">
      <div className="wrap">
        <PortfolioReveal className="pf-sec-head">
          <span className="pf-kicker">Features</span>
          <h2>Built-in growth and ops modules</h2>
          <p>Acquisition, fulfillment, and analytics covered out of the box.</p>
        </PortfolioReveal>
        <div className="pf-features">
          {portfolioShared.features.map((f, i) => (
            <PortfolioReveal key={f.title} delay={Math.min(i, 8) * 0.04} y={20}>
              <article className="pf-panel-card pf-feature-card">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            </PortfolioReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  return (
    <section className="pf-section pf-section--soft" id="how-it-works">
      <div className="wrap">
        <PortfolioReveal className="pf-sec-head">
          <span className="pf-kicker">Journey</span>
          <h2>How it works</h2>
          <p>From request to fulfillment — fully orchestrated.</p>
        </PortfolioReveal>
        <ol className="pf-steps">
          {portfolioShared.steps.map((s, i) => (
            <PortfolioReveal key={s.title} delay={i * 0.06} y={18}>
              <li>
                <span className="pf-step-num">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            </PortfolioReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section className="pf-section" id="benefits">
      <div className="wrap">
        <PortfolioReveal className="pf-sec-head">
          <span className="pf-kicker">Benefits</span>
          <h2>Business outcomes that matter</h2>
          <p>What operators and founders care about when launching.</p>
        </PortfolioReveal>
        <div className="pf-benefits">
          {portfolioShared.benefits.map((b, i) => (
            <PortfolioReveal key={b.title} delay={i * 0.05}>
              <article className="pf-panel-card">
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </article>
            </PortfolioReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection({ shortTitle }: { shortTitle: string }) {
  const reduce = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = getPortfolioFaqs(shortTitle);

  return (
    <section className="pf-section pf-section--soft" id="faq">
      <div className="wrap pf-faq-wrap">
        <PortfolioReveal className="pf-sec-head">
          <span className="pf-kicker">FAQ</span>
          <h2>Questions teams ask first</h2>
        </PortfolioReveal>
        <div className="pf-faq">
          {faqs.map((item, i) => {
            const open = openFaq === i;
            return (
              <PortfolioReveal key={item.q} delay={Math.min(i, 5) * 0.04} y={14}>
                <div className={`pf-faq-item${open ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                  >
                    {item.q}
                  </button>
                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: portfolioEase }}
                      >
                        <p>{item.a}</p>
                      </motion.div>
                    ) : null}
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

function ProductCta({ shortTitle }: { shortTitle: string }) {
  const { openPopupModal } = useContactModal();

  return (
    <section className="pf-cta pf-cta--home">
      <div className="pf-cta-glow" aria-hidden="true" />
      <div className="wrap">
        <PortfolioReveal y={18}>
          <h2>Want a live demo of {shortTitle}?</h2>
          <p>We&apos;ll walk through apps, admin panel, and white-label options.</p>
          <div className="pf-hero-actions" style={{ justifyContent: 'center' }}>
            <button type="button" className="pf-btn pf-btn--primary" onClick={openPopupModal}>
              Request demo
            </button>
            <Link href="/portfolio" className="pf-btn pf-btn--ghost pf-btn--on-dark">
              All solutions
            </Link>
          </div>
        </PortfolioReveal>
      </div>
    </section>
  );
}

/** Below-fold product sections — mounted when near viewport. */
export function PortfolioProductBelowFold({
  product,
}: {
  product: PortfolioProduct;
}) {
  const tone = PORTFOLIO_CATEGORY_TONE[product.category];

  return (
    <>
      <LazyMount fallback={<SectionSkeleton variant="grid" />} minHeight={420}>
        <PackageTabs tone={tone} />
      </LazyMount>
      <LazyMount fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <FeaturesSection />
      </LazyMount>
      <LazyMount fallback={<SectionSkeleton />} minHeight={360}>
        <StepsSection />
      </LazyMount>
      <LazyMount fallback={<SectionSkeleton variant="grid" />} minHeight={320}>
        <BenefitsSection />
      </LazyMount>
      <LazyMount fallback={<SectionSkeleton />} minHeight={360}>
        <FaqSection shortTitle={product.shortTitle} />
      </LazyMount>
      <LazyMount fallback={<SectionSkeleton />} minHeight={240}>
        <ProductCta shortTitle={product.shortTitle} />
      </LazyMount>
    </>
  );
}
