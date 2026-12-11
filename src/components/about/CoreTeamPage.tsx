'use client';

import { ContactPopupButton } from '@/components/ContactPopupButton';
import Image from 'next/image';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { coreTeamPage as page, type CoreTeamMember } from '@/data/about/coreTeamPage';
import { ServiceHero } from '@/components/ServiceHero';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { LifeAt } from '@/components/LifeAt';
import styles from './CoreTeamPage.module.scss';

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function Portrait({ member }: { member: CoreTeamMember }) {
  return (
    <article className={styles.card}>
      <div className={styles.frame}>
        {member.image ? (
          <Image
            className={styles.shot}
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 380px"
            unoptimized
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className={styles.monogram} aria-hidden="true">
            {initials(member.name)}
          </div>
        )}
      </div>
      <div className={styles.copy}>
        <p className={styles.role}>{member.role}</p>
        <h3 className={styles.name}>{member.name}</h3>
        <p className={styles.bio}>{member.bio}</p>
      </div>
    </article>
  );
}

export function CoreTeamPage() {
  return (
    <div className="ab-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: page.navLabel, path: `/${page.slug}` },
        ])}
      />

      <ServiceHero
        className="ab-svc-hero"
        headingId="core-team-hero-title"
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        description={page.hero.lead}
        backgroundImage={page.hero.image}
        posterImage={page.hero.image}
        backgroundPosition="center 30%"
        contentWidth="740px"
        overlayGradient="linear-gradient(90deg, #071426 0%, rgba(8, 22, 43, 0.92) 40%, rgba(8, 22, 43, 0.48) 68%, rgba(8, 22, 43, 0.22) 100%)"
        primaryCta={{ label: page.hero.cta.label, href: page.hero.cta.href }}
      />

      <div className={styles.sheet} id="team">
        <section className={styles.founder} aria-labelledby="core-founder-name">
          <div className="wrap">
            <div className={styles.founderGrid}>
              <div className={styles.stage}>
                <div className={styles.plate}>
                  <Image
                    className={styles.shot}
                    src={page.founder.image ?? ''}
                    alt={`${page.founder.name}, ${page.founder.role}`}
                    fill
                    priority
                    fetchPriority="high"
                    unoptimized
                    decoding="async"
                    sizes="(max-width: 860px) 100vw, 420px"
                  />
                </div>
              </div>
              <div className={styles.founderCopy}>
                <p className={styles.kicker}>{page.founder.role}</p>
                <h2 className={styles.founderName} id="core-founder-name">
                  <span>{page.founder.given}</span>
                  <span className={styles.surname}>{page.founder.surname}</span>
                </h2>
                <p className={styles.founderBio}>{page.founder.bio}</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.roster} aria-labelledby="core-team-roster-title">
          <div className="wrap">
            <div className={styles.intro}>
              <h2 id="core-team-roster-title">{page.intro.title}</h2>
              <p>{page.intro.lead}</p>
            </div>
            <div className={styles.grid}>
              {page.members.map((member) => (
                <Portrait key={member.name} member={member} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.close} aria-labelledby="core-team-cta-title">
          <div className="wrap">
            <div className={styles.closePanel}>
              <div className={styles.closeCopy}>
                <p className={styles.closeKicker}>{page.cta.eyebrow}</p>
                <h2 id="core-team-cta-title">{page.cta.title}</h2>
                <p className={styles.closeText}>{page.cta.text}</p>
                <ContactPopupButton className={styles.closeBtn}>
                  {page.cta.button}
                </ContactPopupButton>
              </div>
              <div className={styles.faces} aria-hidden="true">
                {[page.founder, ...page.members.filter((member) => member.image).slice(0, 4)].map((member) => (
                  <span key={member.name} className={styles.face}>
                    <Image
                      src={member.image ?? ''}
                      alt=""
                      fill
                      sizes="88px"
                      unoptimized
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <TestimonialsCarousel />
      <LifeAt title="Life @ MyCloudPulse" />
    </div>
  );
}
