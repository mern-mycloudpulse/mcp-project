'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { digitalPage } from '@/data/digitalPage';
import { DigitalLeadForm } from '@/components/DigitalLeadForm';
import '@/styles/digital-page.scss';

export function DigitalPageClient() {
  const [tab, setTab] = useState<(typeof digitalPage.impact.tabs)[number]['id']>(
    digitalPage.impact.tabs[0].id,
  );
  const activeTab = digitalPage.impact.tabs.find((t) => t.id === tab) ?? digitalPage.impact.tabs[0];

  return (
    <div className="dig">
      {/* Hero */}
      <section className="dig-hero">
        <div className="dig-hero-bg" aria-hidden="true" />
        <div className="wrap dig-hero-grid">
          <div className="dig-hero-copy">
            <p className="dig-hero-eyebrow">{digitalPage.hero.eyebrow}</p>
            <h1 className="dig-hero-title">
              {digitalPage.hero.titleLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="dig-hero-lead">{digitalPage.hero.lead}</p>
            <div className="dig-hero-actions">
              <a href={digitalPage.hero.ctaHref} className="dig-hero-cta">
                {digitalPage.hero.ctaLabel}
                <span aria-hidden="true">↓</span>
              </a>
              <a href={digitalPage.hero.secondaryCta.href} className="dig-hero-cta dig-hero-cta--ghost">
                {digitalPage.hero.secondaryCta.label}
              </a>
            </div>
            <div className="dig-awards">
              {digitalPage.hero.awards.map((a) => (
                <div className="dig-award" key={a.name}>
                  { }
                  <img src={a.image} alt={a.name} />
                </div>
              ))}
            </div>
          </div>
          <div className="dig-hero-visual" aria-hidden="true">
            <div className="dig-hero-orb dig-hero-orb--a" />
            <div className="dig-hero-orb dig-hero-orb--b" />
            <div className="dig-hero-card dig-hero-card--main">
              <Image src="/images/solutions/banner1.webp" alt="" fill sizes="420px" priority />
            </div>
            <div className="dig-hero-card dig-hero-card--float">
              <Image src="/images/case-fintech.webp" alt="" fill sizes="200px" />
            </div>
            <div className="dig-hero-metric">
              <strong>120%</strong>
              <span>Share of Voice</span>
            </div>
          </div>
        </div>
      </section>

      {/* Brand + form */}
      <section className="dig-brand">
        <div className="wrap dig-brand-grid">
          <div className="dig-brand-copy">
            <h2>{digitalPage.brand.title}</h2>
            <p>{digitalPage.brand.lead}</p>
            <ul className="dig-brand-points">
              {digitalPage.brand.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="dig-brand-form">
            <p className="dig-form-label">Submit Now</p>
            <DigitalLeadForm variant="card" />
          </div>
        </div>
      </section>

      {/* Powerhouse */}
      <section className="dig-power">
        <div className="wrap">
          <p className="dig-eyebrow">{digitalPage.powerhouse.eyebrow}</p>
          <h2>{digitalPage.powerhouse.title}</h2>
          <p className="dig-lead">{digitalPage.powerhouse.text}</p>
          <div className="dig-stats">
            {digitalPage.powerhouse.stats.map((s) => (
              <article key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="dig-services">
        <div className="wrap">
          <p className="dig-eyebrow">{digitalPage.services.eyebrow}</p>
          <h2 className="dig-section-title">{digitalPage.services.title}</h2>
          <p className="dig-lead">{digitalPage.services.lead}</p>
          <div className="dig-svc-grid">
            {digitalPage.services.items.map((item) => (
              <article className="dig-svc" key={item.title}>
                <span className="dig-svc-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="dig-process">
        <div className="wrap">
          <p className="dig-eyebrow">{digitalPage.process.eyebrow}</p>
          <h2 className="dig-section-title">{digitalPage.process.title}</h2>
          <div className="dig-steps">
            {digitalPage.process.steps.map((step) => (
              <article className="dig-step" key={step.num}>
                <span className="dig-step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Impact logos */}
      <section className="dig-impact">
        <div className="wrap">
          <h2>{digitalPage.impact.title}</h2>
          <div className="dig-tabs" role="tablist" aria-label="Impact segments">
            {digitalPage.impact.tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`dig-tab${tab === t.id ? ' is-on' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="dig-logos" role="tabpanel">
            {activeTab.logos.map((logo) => (
              <div className="dig-logo" key={`${activeTab.id}-${logo.name}`}>
                <Image src={logo.image} alt={logo.name} width={140} height={48} unoptimized />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth engine */}
      <section className="dig-engine" id={digitalPage.growthEngine.id}>
        <div className="wrap">
          <p className="dig-eyebrow">{digitalPage.growthEngine.eyebrow}</p>
          <h2 className="dig-engine-title">
            <span>{digitalPage.growthEngine.title}</span>
            <em>{digitalPage.growthEngine.titleAccent}</em>
          </h2>
          <a href={digitalPage.growthEngine.ctaHref} className="dig-engine-cta">
            {digitalPage.growthEngine.ctaLabel}
          </a>
          <div className="dig-pillars">
            {digitalPage.growthEngine.pillars.map((p) => (
              <article className="dig-pillar" key={p.title}>
                <div className="dig-pillar-media">
                  <Image src={p.image} alt="" fill sizes="280px" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Work / outcomes */}
      <section className="dig-work">
        <div className="wrap">
          <p className="dig-eyebrow">{digitalPage.work.eyebrow}</p>
          <h2 className="dig-section-title">{digitalPage.work.title}</h2>
          <div className="dig-work-grid">
            {digitalPage.work.items.map((item) => (
              <Link href={item.href} className="dig-work-card" key={item.title}>
                <div className="dig-work-media">
                  <Image src={item.image} alt="" fill sizes="400px" />
                </div>
                <div className="dig-work-body">
                  <span className="dig-work-cat">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <strong className="dig-work-result">{item.result}</strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="dig-industries">
        <div className="wrap">
          <p className="dig-eyebrow">{digitalPage.industries.eyebrow}</p>
          <p className="dig-lead dig-industries-lead">{digitalPage.industries.lead}</p>
          <div className="dig-chips" aria-hidden="true">
            {digitalPage.industries.chips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>
          <div className="dig-ind-grid">
            {digitalPage.industries.items.map((item) => (
              <article className="dig-ind" key={item.title}>
                <div className="dig-ind-icon">
                  <Image src={item.image} alt="" width={48} height={48} unoptimized />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="dig-voices">
        <div className="wrap">
          <p className="dig-eyebrow">{digitalPage.testimonials.eyebrow}</p>
          <h2 className="dig-section-title">{digitalPage.testimonials.title}</h2>
          <div className="dig-voice-grid">
            {digitalPage.testimonials.items.map((t) => (
              <blockquote className="dig-voice" key={t.name}>
                <p>“{t.quote}”</p>
                <footer>
                  { }
                  <img src={t.image} alt="" width={44} height={44} />
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="dig-contact" id={digitalPage.contact.id}>
        <div className="wrap dig-contact-grid">
          <div className="dig-contact-copy">
            <h2>{digitalPage.contact.title}</h2>
            <p className="dig-contact-lead">{digitalPage.contact.lead}</p>
            <a className="dig-mail" href={`mailto:${digitalPage.contact.email}`}>
              {digitalPage.contact.email}
            </a>
            <div className="dig-response">
              <span>{digitalPage.contact.responseLabel}</span>
              <strong>{digitalPage.contact.responseText}</strong>
            </div>
            <Link href="/contact" className="dig-contact-alt">
              Or open full contact form →
            </Link>
          </div>
          <div className="dig-contact-form">
            <DigitalLeadForm variant="dark" />
          </div>
        </div>
      </section>
    </div>
  );
}
