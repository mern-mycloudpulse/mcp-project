'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ContactForm } from '@/components/ContactForm';
import { contact, contactOffices } from '@/data/company';
import { OfficeCountryFlag } from '@/components/icons/OfficeCountryFlag';
import { homePage } from '@/data/homePage';
import { megaCategoryLinks, megaNav, type MegaLink } from '@/data/megaNav';
import { isCpadminPath } from '@/lib/isCpadminPath';

const { footerContact } = homePage;
const FOOTER_LINK_LIMIT = 10;
const footerAboutLinks = [
  { label: 'FAQs', href: '/faq' },
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms and Conditions', href: '/terms-and-conditions' },
];

/** Footer-only short labels for Pulse AI (2–3 words). */
const pulseAiFooterLabels: Record<string, string> = {
  '/ai-agent-development': 'AI Agents',
  '/ai-ml-consulting-services': 'AI/ML Consulting',
  '/ai-chatbot-development-services': 'AI Chatbots',
  '/ai-development': 'AI Consulting',
  '/ai-deployment-services': 'AI Deployment',
  '/ai-integration-services': 'AI Integration',
  '/ai-model-development': 'AI Models',
  '/ai-software-development-services': 'AI Software',
  '/ai-mobile-app-development-services': 'AI Mobile Apps',
  '/generative-ai-development': 'Generative AI',
  '/llm-development-services': 'LLM Development',
  '/prompt-coding-services': 'Prompt Coding',
  '/video-coding-services': 'Video Coding',
};

const aboutMenu = (() => {
  const menu = megaNav.find((item) => item.id === 'about');
  if (!menu) return null;
  const links = menu.panels
    .flatMap((panel) => panel.links)
    .filter((link): link is MegaLink & { href: string } => Boolean(link.href));
  return { id: menu.id, label: menu.label, links: [...links, ...footerAboutLinks], seeMoreHref: null as string | null };
})();

const truncatedCategoryMenus = (['pulseai', 'services', 'industries', 'digital'] as const).map((id) => {
  const category = megaCategoryLinks[id];
  const links = category.links
    .filter((link): link is MegaLink & { href: string } => Boolean(link.href))
    .slice(0, FOOTER_LINK_LIMIT)
    .map((link) =>
      id === 'pulseai'
        ? { ...link, label: pulseAiFooterLabels[link.href] ?? link.label }
        : link,
    );
  return {
    id,
    label: category.label,
    links,
    seeMoreHref: category.href,
  };
});

const footerMenus = [aboutMenu, ...truncatedCategoryMenus].filter(
  (menu): menu is NonNullable<typeof menu> => Boolean(menu),
);

const socials = [
  { name: 'Pinterest', href: 'https://www.pinterest.com/mycloudpulse/', icon: 'pinterest' },
  { name: 'Behance', href: 'https://www.behance.net/cloudpulse', icon: 'behance' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/cloudpulse09/', icon: 'linkedin' },
  { name: 'Instagram', href: 'https://www.instagram.com/mycloudpulse/', icon: 'instagram' },
];

function SocialIcon({ icon }: { icon: string }) {
  if (icon === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 9.5H3.8V20H6.5V9.5ZM5.15 4C4.2 4 3.5 4.7 3.5 5.6C3.5 6.5 4.2 7.2 5.15 7.2C6.1 7.2 6.8 6.5 6.8 5.6C6.8 4.7 6.1 4 5.15 4ZM20.2 12.9C20.2 10.4 18.9 9.2 16.95 9.2C15.85 9.2 15.05 9.75 14.65 10.4H14.6V9.5H12.05V20H14.75V14.2C14.75 12.7 15.05 11.25 16.9 11.25C18.7 11.25 18.75 13 18.75 14.3V20H21.45V13.45C21.45 10.9 20.95 9.2 18.5 9.2"
          fill="currentColor"
        />
      </svg>
    );
  }
  if (icon === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    );
  }
  if (icon === 'behance') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3.5 7.2H9.1C10.9 7.2 12.1 8.2 12.1 10C12.1 11.2 11.4 12 10.4 12.4C11.7 12.7 12.6 13.7 12.6 15.1C12.6 17.1 11.1 18.3 9 18.3H3.5V7.2ZM6 9.4V11.8H8.6C9.4 11.8 9.9 11.4 9.9 10.6C9.9 9.8 9.4 9.4 8.6 9.4H6ZM6 13.9V16.1H8.8C9.7 16.1 10.3 15.6 10.3 14.9C10.3 14.2 9.7 13.9 8.8 13.9H6ZM14.2 14.1H20C19.8 15.7 18.7 16.7 17.1 16.7C15.3 16.7 14.1 15.4 14.1 13.5C14.1 11.5 15.4 10.2 17.2 10.2C19 10.2 20.1 11.4 20.2 13.3H16.4C16.5 13.9 16.9 14.1 17.4 14.1H14.2ZM14.4 8.5H19.8V9.9H14.4V8.5Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12.2 3C7.8 3 5 6.1 5 9.8C5 12.1 6.1 14.5 8.1 15.2C8.4 15.3 8.6 15.2 8.7 14.9C8.8 14.6 9.2 13.2 9.3 12.8C9.35 12.6 9.3 12.5 9.2 12.3C8.4 11.4 7.8 10 7.8 8.8C7.8 6.1 9.9 3.9 13 3.9C15.8 3.9 17.7 5.7 17.7 8.4C17.7 11.5 16.1 13.6 14.1 13.6C13 13.6 12.2 12.7 12.5 11.6C12.9 10.2 13.6 8.7 13.6 7.7C13.6 6.8 13.1 6 12.1 6C10.9 6 9.9 7.2 9.9 8.9C9.9 9.9 10.3 10.6 10.3 10.6C10.3 10.6 8.9 16.1 8.7 17C8.3 18.6 8.8 21 8.9 21.2C8.95 21.4 9.1 21.45 9.25 21.3C9.4 21.1 11 18.8 11.4 17.2C11.55 16.6 12.2 14.2 12.2 14.2C12.6 15 13.8 15.7 15.1 15.7C18.9 15.7 21.5 12.5 21.5 8.5C21.5 4.8 18.4 3 12.2 3Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();

  if (isCpadminPath(pathname)) return null;

  return (
    <footer className="site-foot">
      {pathname !== '/contact' && <section className="foot-contact" id="contact">
        <div className="wrap foot-contact-grid">
          <div className="foot-form-pane">
            <div className="foot-form-shell">
              <h2>{footerContact.formTitle}</h2>
              <p>{footerContact.formLead}</p>
              <ContactForm />
            </div>
          </div>

          <div className="foot-info-pane">
            <div className="foot-info-shell">
              <span className="foot-eyebrow">{footerContact.visitEyebrow}</span>
              <h2>{footerContact.visitTitle}</h2>

              <div className="foot-offices">
                <div className="foot-office">
                  <strong>
                    <OfficeCountryFlag className="foot-country-flag" country="india" />
                    India
                  </strong>
                  <span className="foot-office-label">Head Office</span>
                  <address>{contactOffices.india.address}</address>
                  <a href={contactOffices.india.phoneHref}>{contactOffices.india.phone}</a>
                </div>
                <div className="foot-office">
                  <strong>
                    <OfficeCountryFlag className="foot-country-flag" country="canada" />
                    Canada
                  </strong>
                  <address>{contactOffices.canada.address}</address>
                  <a href={contactOffices.canada.phoneHref}>{contactOffices.canada.phone}</a>
                </div>
              </div>

              <div className="foot-reach-follow">
                <div className="foot-reach">
                  <p>{footerContact.writeLabel}</p>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
                <div className="foot-follow">
                  <h3>{footerContact.followTitle}</h3>
                  <ul className="foot-social">
                    {socials.map((s) => (
                      <li key={s.name}>
                        <a href={s.href} target="_blank" rel="noreferrer nofollow" aria-label={s.name}>
                          <SocialIcon icon={s.icon} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="foot-trust">
                <p>{footerContact.trustLead}</p>
                <ul>
                  {footerContact.trustPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>}

      <section className="foot-main">
        <div className="wrap">
          <div className="foot-cols">
            {footerMenus.map((menu) => (
              <div key={menu.id} className={`foot-col foot-col--${menu.id}`}>
                <h4>{menu.label}</h4>
                <div className="foot-menu-links">
                  {menu.links.map((link) => (
                    <Link
                      key={`${menu.id}-${link.label}`}
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {menu.seeMoreHref ? (
                    <Link className="foot-see-more" href={menu.seeMoreHref}>
                      See more
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div className="foot-copy">
            <span>© 2024 - 2026. MyCloudpulse Technology PVT. LTD. All Rights Reserved.</span>
            <span>CIN: U62090RJ2025PTC100827</span>
          </div>
        </div>
      </section>
    </footer>
  );
}
