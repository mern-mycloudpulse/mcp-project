'use client';

import { useEffect, useId, useRef } from 'react';
import { LazyImage } from '@/components/LazyImage';
import { ContactInquiryForm } from '@/components/ContactInquiryForm';
import '@/styles/contact-modal.scss';

const trustedClients = [
  { name: 'TovRide', image: '/images/clients-logos/tovride-cyan-wing-logo.webp' },
  { name: 'Capital Numbers', image: '/images/clients-logos/capital-numbers.svg' },
  { name: 'Payloop', image: '/images/clients-logos/payloop-logo.webp' },
];

const footerBadges = [
  { name: 'Clutch', image: '/images/excellence/clutch-badge.png' },
  { name: 'GoodFirms', image: '/images/excellence/goodfirms-badge.png' },
  { name: 'Top Developers', image: '/images/excellence/top-developers-badge.png' },
  { name: 'DesignRush', image: '/images/excellence/designrush-badge.png' },
  { name: 'Capterra', image: '/images/badges/capterra_top_rated_transparent.svg' },
  { name: 'G2', image: '/images/badges/G2_White.svg' },
  { name: 'SoftwareWorld', image: '/images/badges/softwareworld_reliability_transparent.svg' },
  { name: 'Trustpilot', image: '/images/badges/trust_pilot_white.svg' },
];

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmitted?: () => void;
};

export function ContactModal({ open, onClose, onSubmitted }: Props) {
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    if (root) root.scrollTop = 0;
    const t = window.setTimeout(() => {
      dialogRef.current?.querySelector<HTMLElement>('select, input, button')?.focus();
    }, 50);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    if (!root) return;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('select, textarea, input, .cm-code-menu, .cm-form-pane')) return;

      const max = root.scrollHeight - root.clientHeight;
      if (max <= 0) return;

      const next = Math.min(max, Math.max(0, root.scrollTop + e.deltaY));
      if (next === root.scrollTop) return;
      e.preventDefault();
      root.scrollTop = next;
    };

    root.addEventListener('wheel', onWheel, { passive: false });
    return () => root.removeEventListener('wheel', onWheel);
  }, [open]);

  if (!open) return null;

  return (
    <div className="cm-root" role="presentation" ref={rootRef}>
      <button type="button" className="cm-backdrop" aria-label="Close contact form" onClick={onClose} />
      <div
        className="cm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
      >
        <button type="button" className="cm-close" aria-label="Close" onClick={onClose}>
          ×
        </button>

        <div className="cm-layout">
          <aside className="cm-visual">
            <div className="cm-visual-glow" aria-hidden="true" />
            <div className="cm-visual-copy">
              <h2 id={titleId}>Lets Talk Growth</h2>
              <p>We&apos;re here to understand your challenges and map a custom path to success.</p>
            </div>

            <div className="cm-visual-cards" aria-label="Why contact us">
              <article className="cm-visual-card">
                <strong>24h</strong>
                <span>Typical first reply</span>
              </article>
              <article className="cm-visual-card">
                <strong>NDA</strong>
                <span>Ready before we talk</span>
              </article>
              <article className="cm-visual-card">
                <strong>Free</strong>
                <span>Discovery consultation</span>
              </article>
            </div>

            <div className="cm-badge-slider" aria-label="Company awards and recognition">
              <div className="cm-badge-track">
                {[...footerBadges, ...footerBadges].map((badge, index) => (
                  <div
                    className="cm-badge-slide"
                    key={`${badge.name}-${index}`}
                    aria-hidden={index >= footerBadges.length}
                  >
                    <LazyImage
                      src={badge.image}
                      alt={index < footerBadges.length ? badge.name : ''}
                      eager={index < footerBadges.length}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="cm-trust mt-auto">
              <div className="cm-trust-head">
                <span className="cm-trust-rule" aria-hidden="true" />
                <p>Trusted by Our Clients</p>
                <span className="cm-trust-rule" aria-hidden="true" />
              </div>
              <div className="cm-trust-logos">
                {trustedClients.map((client) => (
                  <div key={client.name} title={client.name} className="cm-trust-logo">
                    <LazyImage src={client.image} alt={`${client.name} logo`} eager />
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <ContactInquiryForm
            onSubmitted={() => {
              onSubmitted?.();
              onClose();
            }}
          />
        </div>
      </div>
    </div>
  );
}
