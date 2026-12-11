'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { AiTestimonialsCarousel } from '@/components/AiTestimonialsCarousel';
import { LazyMount } from '@/components/LazyMount';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { VideoSlider } from '@/components/VideoSlider';
import { AiServiceReferenceHero } from '@/components/AiServiceReferenceHero';
import { AiDevelopmentServicesSection } from '@/components/AiDevelopmentServicesSection';
import { servicesCategoryCtaImage, servicesCategoryCtaImageAlt } from '@/data/services/servicesCategoryCta';
import '@/styles/home.scss';
import styles from './UiUxDesignPage.module.scss';

type Item = [string, string];
const importance: Item[] = [
  ['Make products effortless', 'Clear journeys help people finish important tasks without hesitation or second-guessing.'],
  ['Build lasting trust', 'Consistent, accessible interfaces make every interaction feel considered and dependable.'],
  ['Improve conversion', 'Evidence-led UX removes friction between user intent and meaningful business outcomes.'],
  ['Reduce delivery risk', 'Research and prototypes validate decisions before major engineering investment begins.'],
  ['Strengthen your brand', 'A distinctive experience makes your product memorable across every digital touchpoint.'],
  ['Scale with confidence', 'Reusable systems keep growing products and delivery teams aligned as scope expands.'],
];
const services: Item[] = [
  ['UX research', 'Interviews, surveys, behavioural analysis, and competitive reviews that reveal what users need.'],
  ['UX audit', 'A focused evaluation of usability, accessibility, content clarity, and conversion friction.'],
  ['Product strategy', 'A practical experience roadmap connecting customer needs with business priorities.'],
  ['Information architecture', 'Intuitive navigation and content structures for complex products and workflows.'],
  ['User journey design', 'End-to-end flows accounting for context, intent, edge cases, and key moments.'],
  ['Wireframing', 'Lean interface blueprints that align product, design, and engineering teams early.'],
  ['Rapid prototyping', 'Interactive prototypes for stakeholder alignment and meaningful user validation.'],
  ['UI design', 'Polished responsive interfaces with purposeful typography, colour, spacing, and motion.'],
  ['Design systems', 'Reusable tokens, components, patterns, and documentation for consistent delivery.'],
  ['Mobile app design', 'Native-feeling iOS and Android experiences designed for touch and real context.'],
  ['Web application design', 'Responsive dashboards, portals, and SaaS experiences built for real workflows.'],
  ['Accessibility & CRO', 'Inclusive WCAG-aware experiences optimized to help more users take action.'],
];
const process: Item[] = [
  ['Discover', 'Align on the vision, users, constraints, and measurable outcomes for the engagement.'],
  ['Research', 'Gather evidence through interviews, analytics review, and competitive market insight.'],
  ['Define', 'Turn insights into clear product problems, opportunities, and design priorities.'],
  ['Map journeys', 'Visualize critical paths, decisions, edge cases, and moments of friction.'],
  ['Architect', 'Create a clear information and navigation structure the product can grow on.'],
  ['Wireframe', 'Explore layouts and interactions without visual noise so teams stay aligned.'],
  ['Prototype', 'Make priority journeys realistic, clickable, and ready for user validation.'],
  ['Visual design', 'Apply a distinctive, accessible interface language across every key screen.'],
  ['Validate', 'Test concepts with users and delivery stakeholders before locking direction.'],
  ['Refine', 'Improve the experience using evidence, feedback, and delivery constraints.'],
  ['Systemize', 'Build reusable foundations, components, and guidance for ongoing delivery.'],
  ['Handoff', 'Deliver annotated assets and stay involved through implementation reviews.'],
];
const research: Item[] = [
  ['User interviews', 'Conversations that uncover motivations, context, and pain points.'],
  ['Usability testing', 'Task-based sessions that expose friction in real product journeys.'],
  ['Analytics review', 'Behavioural data translated into clear design priorities.'],
  ['Personas & JTBD', 'Decision tools based on goals, contexts, and behaviours.'],
  ['Competitive analysis', 'Category patterns, gaps, and opportunities mapped clearly.'],
  ['Accessibility review', 'Inclusive checks across content, interaction, and interface.'],
];
const benefits: Item[] = [
  ['Higher adoption', 'Make value easy to discover and the product easier to learn.'],
  ['Better conversion', 'Remove uncertainty and support confident decisions at key moments.'],
  ['Lower support costs', 'Prevent avoidable confusion through clear interaction design.'],
  ['Faster development', 'Validated flows and reusable patterns reduce rework later.'],
  ['Stronger retention', 'Create experiences people can rely on every day they return.'],
  ['Inclusive reach', 'Support a wider audience with accessible design choices.'],
  ['Consistent delivery', 'Give every team one shared source of design truth.'],
  ['Measurable improvement', 'Connect design decisions to product and business signals.'],
];
const reasons: Item[] = [
  ['Product-first thinking', 'We balance user value, technical reality, and business impact.'],
  ['Senior design talent', 'Experienced specialists lead from discovery through delivery.'],
  ['Research-led decisions', 'Evidence guides the experience—not preference or guesswork.'],
  ['Engineering collaboration', 'Designers partner with developers throughout implementation.'],
  ['Accessible by default', 'Inclusive patterns are considered from the first flow onward.'],
  ['Transparent process', 'You see progress, rationale, and risks throughout the engagement.'],
  ['Flexible collaboration', 'The team and cadence adapt to your product environment.'],
  ['Outcome focused', 'Success is defined by useful, measurable product improvement.'],
];
const engagements: Item[] = [
  ['UX audit sprint', 'A fast expert diagnosis with prioritized improvements.'],
  ['Product design sprint', 'Align, prototype, and test a critical journey in days.'],
  ['End-to-end design', 'Complete research, UX, UI, system, and handoff support.'],
  ['Embedded designer', 'Dedicated design capability integrated with your team.'],
  ['Design system program', 'Create or mature a scalable multi-product design system.'],
];
const industryItems = [
  { title: 'Healthcare', image: '/images/industries/cards/healthcare.webp', description: 'Explore solutions' },
  { title: 'Fintech', image: '/images/industries/cards/finance.webp', description: 'Explore solutions' },
  { title: 'Retail & eCommerce', image: '/images/industries/cards/ecommerce.webp', description: 'Explore solutions' },
  { title: 'Education', image: '/images/industries/cards/education.webp', description: 'Explore solutions' },
  { title: 'Travel & Hospitality', image: '/images/industries/cards/travel.webp', description: 'Explore solutions' },
  { title: 'Real Estate', image: '/images/industries/cards/real-estate.webp', description: 'Explore solutions' },
  { title: 'Media & Entertainment', image: '/images/industries/cards/entertainment.webp', description: 'Explore solutions' },
  { title: 'Logistics', image: '/images/industries/cards/logistics.webp', description: 'Explore solutions' },
  { title: 'Enterprise SaaS', image: '/images/industries/cards/startup.webp', description: 'Explore solutions' },
  { title: 'On-demand platforms', image: '/images/industries/cards/on-demand.webp', description: 'Explore solutions' },
] as const;
const faqs = [
  { q: 'What is the difference between UI and UX design?', a: 'UX design shapes how a product works—its structure, flows, usefulness, and ease of use. UI design shapes how that experience looks and responds through typography, colour, components, spacing, and interaction details.' },
  { q: 'What deliverables will we receive?', a: 'Depending on scope, deliverables can include research findings, journeys, information architecture, wireframes, prototypes, high-fidelity screens, a design system, usability reports, and developer-ready specifications.' },
  { q: 'Can you redesign an existing application?', a: 'Yes. We audit the current experience, review evidence, prioritize high-impact friction, and create a phased redesign that protects important workflows.' },
  { q: 'How much does a UI/UX engagement cost?', a: 'Cost depends on product complexity, research access, platforms and journeys, fidelity, design-system needs, and timeline. We scope the smallest useful engagement before work begins.' },
  { q: 'How long does a UI/UX project take?', a: 'A focused audit or sprint can take two to four weeks. A substantial end-to-end web or mobile product commonly takes six to twelve weeks.' },
  { q: 'How do designers work with developers?', a: 'We provide responsive behaviour, states, assets, accessibility guidance, and annotated prototypes, then stay involved through implementation reviews.' },
];

function Glyph({ index = 0 }: { index?: number }) {
  const shapes = [
    <path key="a" d="M6 18V8a2 2 0 0 1 2-2h8M10 18h8V10M14 6h4v4" />,
    <path key="b" d="M5 12h14M12 5v14M7 7l10 10M17 7 7 17" />,
    <path key="c" d="M4 17 9 7l4 8 3-5 4 7M6 20h12" />,
    <path key="d" d="M5 6h14v12H5zM8 9h8M8 13h5M8 16h7" />,
    <g key="e"><circle cx="12" cy="12" r="7" /><path d="M12 8v8M8 12h8" /></g>,
    <path key="f" d="m5 12 4-4 4 4 6-6M15 6h4v4M5 18h14" />,
  ];
  return <svg viewBox="0 0 24 24" aria-hidden="true">{shapes[index % shapes.length]}</svg>;
}
function LifecycleIcon({ index }: { index: number }) {
  const icons = [
    <g key="understand"><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4M11 8v6M8 11h6" /></g>,
    <g key="frame"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></g>,
    <g key="create"><path d="m4 20 4.5-1 10-10-3.5-3.5-10 10L4 20Z" /><path d="m13.5 7 3.5 3.5M4.8 16l3.2 3" /></g>,
    <g key="validate"><path d="M5 4h14v16H5zM8 8h8M8 12h3" /><path d="m12.5 16 2 2 4-5" /></g>,
    <g key="scale"><path d="m4 8 8-4 8 4-8 4-8-4Z" /><path d="m4 12 8 4 8-4M4 16l8 4 8-4" /></g>,
  ];
  return <svg viewBox="0 0 24 24" aria-hidden="true">{icons[index]}</svg>;
}
function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function Heading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`${styles.heading} ${center ? styles.center : ''}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
function CardGrid({ items, className = '' }: { items: Item[]; className?: string }) {
  return (
    <div className={`${styles.cardGrid} ${className}`}>
      {items.map(([title, text], i) => (
        <Reveal key={title} delay={(i % 3) * 0.06}>
          <article className={styles.card}>
            <div className={styles.icon}><Glyph index={i} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function UiUxDesignPage() {
  return (
    <main className={styles.page}>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: 'UI/UX Design', path: '/ui-ux-design' }])} />
      <JsonLd data={serviceJsonLd('UI/UX Design Services', 'Research-led UI/UX design for intuitive, accessible, conversion-focused web and mobile products.', `${SITE_URL}/ui-ux-design`)} />
      <JsonLd data={faqJsonLd(faqs)} />

      <AiServiceReferenceHero
        title="Design Digital Experiences People Choose to Use"
        description="Create intuitive, engaging, accessible, and conversion-focused digital experiences through user-centered product design, polished interfaces, and evidence-led UX strategy."
        cta="Start Your Design Project"
        headingId="ui-ux-design-hero-title"
        backgroundImage="/images/services/ui-ux-design/ui-ux-hero.webp"
        backgroundPosition="center"
      />
      <ClientLogosMarquee />

      <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <section className={`${styles.section} ${styles.overviewSection}`}>
          <div className={`${styles.container} ${styles.overview}`}>
            <Reveal className={styles.overviewCopy}>
              <span className={styles.eyebrow}>Built for business growth</span>
              <h2>Great interfaces look clear. Great experiences feel effortless.</h2>
              <p>UI and UX are different disciplines with one shared purpose: helping people achieve what they came to do. UX defines the structure, logic, and journey. UI turns that foundation into a coherent visual and interactive experience.</p>
              <p>We bring both together so the product is desirable for users, practical for teams, and ready to grow across platforms and releases.</p>
            </Reveal>
            <Reveal className={styles.overviewMedia} delay={0.08}>
              <figure>
                <Image
                  src="/images/services/ui-ux-design/ui-ux-overview.webp"
                  alt="User-centered product design workspace showing interface flows, product metrics, and usability-focused dashboard design"
                  width={1586}
                  height={992}
                  sizes="(max-width: 900px) 92vw, 50vw"
                  unoptimized
                  loading="lazy"
                />
              </figure>
            </Reveal>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={`${styles.section} ${styles.soft}`}>
          <div className={styles.container}>
            <Heading eyebrow="What is UI/UX?" title="Two disciplines. One seamless product experience." center />
            <div className={styles.dual}>
              <Reveal>
                <article>
                  <div className={styles.largeIcon}><Glyph index={3} /></div>
                  <span>UI DESIGN</span>
                  <h3>Make every interaction clear and distinctive.</h3>
                  <p>Interface design creates the visual language of your product—typography, colour, components, responsive layouts, motion, and states.</p>
                </article>
              </Reveal>
              <Reveal delay={0.1}>
                <article>
                  <div className={styles.largeIcon}><Glyph index={5} /></div>
                  <span>UX DESIGN</span>
                  <h3>Make the complete journey useful and intuitive.</h3>
                  <p>Experience design shapes structure, navigation, flows, content, and behaviour around the goals and context of real users.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading eyebrow="Why UI/UX matters" title="Design decisions that move product metrics." text="Thoughtful experience design turns usability into trust, adoption, conversion, and sustainable growth." />
            <CardGrid items={importance} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={`${styles.section} ${styles.blueWash}`}>
          <div className={styles.container}>
            <Heading eyebrow="Our UI/UX capabilities" title="Everything needed to move from insight to interface." text="Choose a focused service or combine capabilities into a complete product-design engagement." />
            <CardGrid items={services} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <section className={styles.section} id="design-process">
          <div className={styles.container}>
            <Heading eyebrow="A clear path to production" title="Our UI/UX design process" text="A collaborative, evidence-led sequence that keeps decisions visible and momentum high." center />
            <div className={styles.processGrid}>
              {process.map(([title, text], i) => (
                <Reveal key={title} delay={(i % 4) * 0.05}>
                  <article className={styles.processCard}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <div className={styles.icon}><Glyph index={i} /></div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={`${styles.section} ${styles.darkSection}`}>
          <div className={styles.container}>
            <Heading eyebrow="Designed for every screen" title="Mobile and web experiences shaped for their context." text="One product vision, adapted to the distinct behaviours and opportunities of each platform." />
            <div className={styles.platformGrid}>
              <article>
                <span>01 / MOBILE</span>
                <h3>Mobile app UI/UX design</h3>
                <p>Native-feeling iOS and Android journeys designed for touch, smaller screens, motion, accessibility, and use on the move.</p>
                <ul>
                  <li>iOS and Android patterns</li>
                  <li>Onboarding and activation</li>
                  <li>Gesture and micro-interactions</li>
                  <li>Responsive prototypes</li>
                </ul>
              </article>
              <article>
                <span>02 / WEB</span>
                <h3>Web application UI/UX design</h3>
                <p>Responsive SaaS, dashboard, portal, and platform experiences that make complex workflows manageable.</p>
                <ul>
                  <li>Responsive interfaces</li>
                  <li>Data-rich dashboards</li>
                  <li>Role-based workflows</li>
                  <li>Conversion-focused websites</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={`${styles.section} ${styles.lifecycleSection}`}>
          <div className={styles.container}>
            <Heading eyebrow="Product design lifecycle" title="From opportunity to an experience ready to scale." center />
            <div className={styles.lifecycle}>
              {['Understand', 'Frame', 'Create', 'Validate', 'Scale'].map((x, i) => (
                <Reveal key={x} delay={i * 0.07}>
                  <article>
                    <span><LifecycleIcon index={i} /></span>
                    <h3>{x}</h3>
                    <p>{['Explore users and business context.', 'Define the opportunity and success signals.', 'Design flows, prototypes, and interface.', 'Test assumptions and refine the details.', 'Systemize delivery and measure impact.'][i]}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={720}>
        <VideoSlider />
      </LazyMount>

      <LazyMount rootMargin="280px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
        <AiDevelopmentServicesSection
          title="Interfaces built around real-world workflows."
          description="We adapt research, content, compliance, and interaction patterns to each domain."
          items={industryItems}
          headingId="ui-ux-industries-title"
          ariaLabel="UI and UX industry experience"
          showNumbers={false}
        />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <section className={`${styles.section} ${styles.researchSection}`}>
          <div className={styles.container}>
            <Heading
              eyebrow="Research & validation"
              title="Replace assumptions with product evidence."
              text="Research is scaled to the decision at hand, from lean discovery to continuous learning."
              center
            />
            <div className={styles.researchBody}>
              <Reveal className={styles.researchListWrap}>
                <ul className={styles.researchList}>
                  {research.map(([title, text], i) => (
                    <li key={title}>
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <strong>{title}</strong>
                        <p>{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className={styles.researchVisual} delay={0.08}>
                <figure>
                  <Image
                    src="/images/services/ui-ux-design/ui-ux-overview.webp"
                    alt="UX research and product validation workspace with customer insights, product metrics, feedback, and interface testing"
                    width={1600}
                    height={900}
                    sizes="(max-width: 991px) 92vw, 52vw"
                    unoptimized
                    loading="lazy"
                  />
                </figure>
              </Reveal>
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading eyebrow="Business impact" title="The benefits of professional UI/UX design." />
            <CardGrid items={benefits} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={`${styles.section} ${styles.blueWash}`}>
          <div className={styles.container}>
            <Heading eyebrow="Why MyCloudPulse" title="A design partner invested in what happens after Figma." text="Product thinking, visual craft, and delivery discipline in one collaborative team." />
            <CardGrid items={reasons} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading eyebrow="Flexible engagement models" title="The right design partnership for your next stage." center />
            <div className={styles.engagementGrid}>
              {engagements.map(([title, text], i) => (
                <Reveal key={title} delay={i * 0.06}>
                  <article>
                    <span>0{i + 1}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <a href="#contact">Discuss this model →</a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <section className={`${styles.section} ${styles.testimonials}`}>
          <div className={styles.container}>
            <Heading eyebrow="Client testimonials" title="Encouraging words from our clients" center />
            <AiTestimonialsCarousel compactSpacing />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={480}>
        <section className={styles.faq} aria-labelledby="ui-ux-faq-title">
          <div className={styles.container}>
            <div className={styles.faqGrid}>
              <div className={styles.faqHead}>
                <h2 id="ui-ux-faq-title">What to know before starting</h2>
              </div>
              <div className={styles.faqList}>
                {faqs.map((item) => (
                  <details key={item.q} name="ui-ux-faq">
                    <summary>
                      <h3>{item.q}</h3>
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <CaseStudyIndustryCta
          id="ui-ux-design-cta"
          titleId="ui-ux-design-cta-title"
          eyebrow="Ready for what's next?"
          title="Design a product experience people remember."
          description="Share your challenge and we’ll map a research-led path forward."
          buttonLabel="Start a conversation"
          image={servicesCategoryCtaImage}
          imageAlt={servicesCategoryCtaImageAlt}
        />
      </LazyMount>
    </main>
  );
}
