'use client';

import { useState } from 'react';
import { AboutPhoto } from './AboutPhoto';

const milestones = [
  {
    label: '2024',
    year: '2024',
    title: 'A focus on building digital products',
    text: 'Businesses should be able to bring in a technology team that understands the problem, can build the product and stays involved as requirements change.',
    image: '/images/life-at-mycloudpulse/2024/diwali.webp',
    imageAlt: 'MyCloudPulse team at a 2024 Diwali celebration',
  },
  {
    label: '2025',
    year: '2025',
    title: 'A milestone for our team',
    text: 'Our Foundation Day celebration brought the team together to mark our progress and recognize the people behind the work.',
    image: '/images/life-at-mycloudpulse/2025/foundation-day.webp',
    imageAlt: 'MyCloudPulse team at Foundation Day 2025',
  },
  {
    label: '2026',
    year: '2026',
    title: 'Broader engineering capabilities',
    text: 'Alongside web, mobile and enterprise software, we help businesses integrate systems, modernize cloud infrastructure and apply AI to document processing, knowledge search and customer support.',
    image: '/images/about/hero-team.webp',
    imageAlt: 'MyCloudPulse team',
  },
];

const capabilities = [
  {
    title: 'Web, mobile & enterprise software',
    text: 'Custom web platforms, mobile apps, SaaS products and enterprise systems designed around your users and workflows.',
    image: '/images/services/software-development/software-development-hero.webp',
  },
  {
    title: 'AI & workflow automation',
    text: 'AI assistants, knowledge search, document processing and workflow automation integrated with the tools your teams use.',
    image: '/images/about/PulseAI-poster.webp',
  },
  {
    title: 'Cloud, DevOps & modernization',
    text: 'Cloud migration, deployment automation, monitoring and modernization for applications that need to evolve without interrupting operations.',
    image: '/images/services/managed-it-services/managed-it-operations-hero.webp',
  },
  {
    title: 'Data, integration & security',
    text: 'Connect applications and third-party APIs, bring reporting data together and strengthen application and infrastructure security.',
    image: '/images/services/cybersecurity-services/cybersecurity-hero.webp',
  },
  {
    title: 'Dedicated engineering teams',
    text: 'Bring in design, development, QA and cloud specialists to extend your team or take ownership of a defined delivery scope.',
    image: '/images/about/hero-collaboration.webp',
  },
];

export function AboutJourney() {
  const [active, setActive] = useState(1);
  const milestone = milestones[active];

  return (
    <section className="av2-journey av2-section" id="journey">
      <div className="av2-wrap">
        <div className="av2-headingrow">
          <div>
            <h2 className="av2-heading-large">How MyCloudPulse<br />has grown.</h2>
          </div>
          <p>Built around a simple idea: technology should solve real business problems, and the people behind it should stay involved as needs evolve.</p>
        </div>
        <div className="av2-tabs" role="group" aria-label="Company journey">
          {milestones.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              className={index === active ? 'av2-tab av2-active' : 'av2-tab'}
              aria-pressed={index === active}
              aria-controls="about-milestone"
              onClick={() => setActive(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="av2-journeybody" id="about-milestone">
          <div className="av2-media">
            <AboutPhoto src={milestone.image} alt={milestone.imageAlt} />
          </div>
          <div aria-live="polite">
            <div className="av2-year">{milestone.year}</div>
            <h3>{milestone.title}</h3>
            <p>{milestone.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutCapabilities() {
  const [active, setActive] = useState(0);

  return (
    <div className="av2-servicegrid">
      <div className="av2-media av2-darkmedia">
        <AboutPhoto src={capabilities[active].image} alt="" />
      </div>
      <div className="av2-accordion">
        {capabilities.map(({ title, text }, index) => (
          <details
            key={title}
            name="about-capabilities"
            open={index === 0}
            onToggle={(event) => {
              if (event.currentTarget.open) setActive(index);
            }}
          >
            <summary><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{title}</summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
