'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { AiServiceReferenceHero } from '@/components/AiServiceReferenceHero';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { AiDevelopmentServicesSection } from '@/components/AiDevelopmentServicesSection';
import { IndustryTechStack } from '@/components/industries/shared/IndustryTechStack';
import { LazyMount } from '@/components/LazyMount';
import { CaseStudyIndustryCta } from '@/components/portfolio/CaseStudyIndustryCta';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { servicesCategoryCtaImage, servicesCategoryCtaImageAlt } from '@/data/services/servicesCategoryCta';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import shared from '@/components/services/shared/ServiceExperiencePage.module.scss';
import styles from './ManagedItServicesPage.module.scss';

type Item = { title: string; text: string; icon: IconName };
type IconName = 'apps' | 'server' | 'cloud' | 'shield' | 'support' | 'devops' | 'remote' | 'strategy';

const capabilities: Item[] = [
  { title: 'Managed Applications', icon: 'apps', text: 'Keep business applications stable, current, connected, and ready to evolve through monitoring, maintenance, and release support.' },
  { title: 'Managed Infrastructure', icon: 'server', text: 'Maintain dependable foundations across servers, networks, databases, storage, and virtual environments with disciplined operations.' },
  { title: 'Managed Cloud', icon: 'cloud', text: 'Operate secure, efficient cloud environments with the visibility needed to control cost, performance, and scale.' },
  { title: 'Managed Cybersecurity', icon: 'shield', text: 'Strengthen day-to-day security through continuous oversight, practical controls, and rapid incident response support.' },
  { title: 'Help Desk and User Support', icon: 'support', text: 'Give teams responsive help for the technology issues that interrupt productive work across devices and applications.' },
  { title: 'Managed DevOps', icon: 'devops', text: 'Improve release reliability with managed automation, environments, delivery pipelines, and deployment support.' },
  { title: 'Remote IT Support', icon: 'remote', text: 'Resolve incidents, maintain systems, and support distributed teams without location becoming a constraint.' },
  { title: 'Strategic IT Advisory', icon: 'strategy', text: 'Align technology decisions with operational priorities, risk, budget, and long-term business growth.' },
];

const solutions: Item[] = [
  { title: 'Fully Managed IT', icon: 'server', text: 'End-to-end operational ownership for organizations that need a dependable external IT team.' },
  { title: 'Co-Managed IT', icon: 'support', text: 'Specialist capacity, tools, and coverage that strengthen the work of your internal IT team.' },
  { title: 'Managed Cloud', icon: 'cloud', text: 'Ongoing cloud operations, governance, security, reliability, and cost optimization.' },
  { title: 'Managed Applications', icon: 'apps', text: 'Continuous application support, performance management, releases, and enhancements.' },
  { title: 'Managed DevOps', icon: 'devops', text: 'Reliable delivery pipelines, automation, container operations, and deployment support.' },
  { title: 'IT Modernization', icon: 'strategy', text: 'A phased route from legacy constraints to modern platforms and operating practices.' },
  { title: 'Business Continuity and Recovery', icon: 'shield', text: 'Backup, recovery, resilience, and continuity planning designed around critical services.' },
  { title: 'Infrastructure and Operations', icon: 'remote', text: 'Monitoring and management across networks, servers, storage, databases, and endpoints.' },
];

const reasons: Item[] = [
  { title: 'Proactive IT Management', icon: 'support', text: 'We identify warning signs early and act before avoidable issues become business disruption.' },
  { title: 'End-to-End Technology Expertise', icon: 'apps', text: 'One delivery team can support applications, cloud, infrastructure, security, and DevOps.' },
  { title: 'Solutions Tailored to Your Environment', icon: 'strategy', text: 'Services fit your architecture, risk profile, internal team, and operating priorities.' },
  { title: 'Security-First Operations', icon: 'shield', text: 'Security controls and disciplined access practices are integrated into daily management.' },
  { title: 'Automation Where It Adds Value', icon: 'devops', text: 'Repeatable work is automated thoughtfully to improve speed, consistency, and reliability.' },
  { title: 'Scalable Technology Architecture', icon: 'cloud', text: 'Platforms and processes are prepared to support growth without unnecessary complexity.' },
  { title: 'Clear Visibility', icon: 'remote', text: 'Reporting, alerts, and service communication make performance and priorities easier to understand.' },
  { title: 'Continuous Improvement', icon: 'server', text: 'Operational insight is turned into practical, prioritized improvements over time.' },
];

const advanced: Item[] = [
  { title: 'Cloud-Native Infrastructure', icon: 'cloud', text: 'Build resilient environments around cloud-native services and operating patterns.' },
  { title: 'Infrastructure Automation', icon: 'devops', text: 'Standardize provisioning and configuration through repeatable automation.' },
  { title: 'Containerization', icon: 'apps', text: 'Package and operate applications consistently with Docker and Kubernetes.' },
  { title: 'Monitoring and Observability', icon: 'remote', text: 'Connect metrics, logs, traces, and alerts to improve operational understanding.' },
  { title: 'DevOps Automation', icon: 'devops', text: 'Streamline build, test, release, deployment, and environment workflows.' },
  { title: 'Hybrid and Multi-Cloud Management', icon: 'cloud', text: 'Coordinate governance and operations across cloud and on-premise environments.' },
  { title: 'Phased IT Modernization', icon: 'strategy', text: 'Reduce transformation risk through sequenced, outcome-led modernization.' },
];

const process: Item[] = [
  { title: 'Assess', icon: 'strategy', text: 'Understand your applications, infrastructure, risks, users, and service priorities.' },
  { title: 'Plan', icon: 'apps', text: 'Define the service scope, responsibilities, roadmap, controls, and success measures.' },
  { title: 'Transition', icon: 'remote', text: 'Transfer knowledge, establish access, and move services into management carefully.' },
  { title: 'Configure', icon: 'server', text: 'Set up monitoring, workflows, automation, reporting, escalation, and security controls.' },
  { title: 'Operate', icon: 'support', text: 'Monitor environments, resolve incidents, complete maintenance, and support users.' },
  { title: 'Optimize', icon: 'devops', text: 'Use operational evidence to improve performance, resilience, efficiency, and cost.' },
  { title: 'Review and Improve', icon: 'shield', text: 'Review service outcomes regularly and prioritize the next improvements together.' },
];

const industryItems = [
  { title: 'Healthcare', image: '/images/industries/cards/healthcare.webp', description: 'Managed technology support' },
  { title: 'Banking and FinTech', image: '/images/industries/cards/finance.webp', description: 'Managed technology support' },
  { title: 'Retail and Ecommerce', image: '/images/industries/cards/retail.webp', description: 'Managed technology support' },
  { title: 'Manufacturing', image: '/images/industries/cards/manufacturing.webp', description: 'Managed technology support' },
  { title: 'Logistics and Transportation', image: '/images/industries/cards/logistics.webp', description: 'Managed technology support' },
  { title: 'Education', image: '/images/industries/cards/education.webp', description: 'Managed technology support' },
  { title: 'Media and Entertainment', image: '/images/industries/cards/entertainment.webp', description: 'Managed technology support' },
  { title: 'Real Estate', image: '/images/industries/cards/real-estate.webp', description: 'Managed technology support' },
  { title: 'Travel and Hospitality', image: '/images/industries/cards/travel.webp', description: 'Managed technology support' },
  { title: 'Enterprise Businesses', image: '/images/industries/cards/startup.webp', description: 'Managed technology support' },
] as const;

const technologyGroups = [
  { label: 'Cloud Platforms', items: ['AWS', 'Microsoft Azure', 'Google Cloud Platform'].map((name) => ({ name })) },
  { label: 'Containers and Infrastructure', items: ['Docker', 'Kubernetes', 'Terraform', 'Ansible'].map((name) => ({ name })) },
  { label: 'CI/CD and Delivery', items: ['Jenkins', 'GitHub Actions', 'GitLab CI/CD', 'Azure DevOps'].map((name) => ({ name })) },
  { label: 'Backend Technologies', items: ['.NET', 'Java', 'Node.js', 'Python', 'PHP'].map((name) => ({ name })) },
  { label: 'Frontend and Mobile', items: ['React', 'Angular', 'Vue.js', 'Next.js', 'Android', 'iOS', 'Flutter', 'React Native'].map((name) => ({ name })) },
  { label: 'Data Platforms', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Microsoft SQL Server', 'Oracle', 'Redis'].map((name) => ({ name })) },
  { label: 'Monitoring and Observability', items: ['Prometheus', 'Grafana', 'Elastic Stack', 'Datadog', 'Cloud-native monitoring'].map((name) => ({ name })) },
];

const securityPoints = ['Security monitoring', 'Vulnerability management', 'User-access controls', 'Infrastructure configuration', 'Cloud security', 'Software patching', 'Application security', 'Backup protection', 'Incident-response support', 'Security reporting'];

const faqs = [
  { q: 'What are managed IT services?', a: 'Managed IT services provide ongoing monitoring, maintenance, support, security, and improvement of business technology through a dedicated service partner.' },
  { q: 'What types of managed IT services do you provide?', a: 'We support applications, cloud platforms, infrastructure, cybersecurity operations, help desk needs, DevOps workflows, remote users, continuity, and modernization initiatives.' },
  { q: 'Can you work with our existing internal IT team?', a: 'Yes. A co-managed model can add specialist capability, tools, coverage, or operational capacity while your internal team retains ownership where it makes sense.' },
  { q: 'Do you provide cloud-management services?', a: 'Yes. We support AWS, Microsoft Azure, Google Cloud Platform, hybrid environments, and multi-cloud operations, including monitoring, migration, backup, security configuration, optimization, and cost visibility.' },
  { q: 'Can you manage existing applications?', a: 'Yes. We can monitor, maintain, troubleshoot, optimize, integrate, release, and continuously enhance existing business applications.' },
  { q: 'Do you provide cybersecurity support?', a: 'Yes. Our managed approach can include security monitoring, user-access controls, vulnerability and patch management, incident support, backup planning, and compliance readiness.' },
  { q: 'What is managed DevOps?', a: 'Managed DevOps is the ongoing operation and improvement of delivery pipelines, infrastructure automation, containers, monitoring, environments, and release processes.' },
  { q: 'Are managed IT services suitable for growing businesses?', a: 'Yes. The model can scale support, environments, automation, and governance as users, systems, locations, and service expectations grow.' },
  { q: 'Can you modernize an existing IT environment?', a: 'Yes. We assess dependencies and risk, then create a phased modernization path that may include cloud adoption, application improvements, automation, and platform renewal.' },
  { q: 'How do you start a managed IT engagement?', a: 'We begin with a discovery and assessment to understand your environment, risks, responsibilities, service expectations, and the most useful first phase.' },
];

function Icon({ name }: { name: IconName }) {
  const icons: Record<IconName, React.ReactNode> = {
    apps: <><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><path d="M13 16.5h7M16.5 13v7" /></>,
    server: <><rect x="4" y="4" width="16" height="6" rx="2" /><rect x="4" y="14" width="16" height="6" rx="2" /><path d="M8 7h.01M8 17h.01M12 7h5M12 17h5" /></>,
    cloud: <path d="M7 18h10a4 4 0 0 0 .7-7.94A6 6 0 0 0 6.36 8.2 4.8 4.8 0 0 0 7 18Z" />,
    shield: <><path d="M12 3 5 6v5c0 4.7 2.8 8.1 7 10 4.2-1.9 7-5.3 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
    support: <><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><path d="M6 12H4v5h3M18 12h2v5h-3M18 18c-1 2-3 3-6 3" /></>,
    devops: <><path d="M8 7a5 5 0 0 0 0 10h2l4-10h2a5 5 0 1 1 0 10h-1" /><path d="m8 14 2 3-3 2" /></>,
    remote: <><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M8 21h8M12 17v4M8 10h8" /></>,
    strategy: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 4V2M20 12h2M12 20v2M4 12H2" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{icons[name]}</svg>;
}

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Heading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`${shared.heading} ${center ? shared.center : ''}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

function Cards({ items }: { items: Item[] }) {
  return (
    <div className={shared.featureGrid}>
      {items.map((item, index) => (
        <Reveal key={item.title} delay={(index % 4) * 0.05}>
          <article className={shared.featureCard}>
            <div className={shared.icon}><Icon name={item.icon} /></div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function ManagedItServicesPage() {
  return (
    <main className={shared.page}>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: 'Managed IT Services', path: '/managed-it-services' }])} />
      <JsonLd data={serviceJsonLd('Managed IT Services', 'Managed applications, cloud, infrastructure, cybersecurity, DevOps, monitoring, IT support, and modernization.', `${SITE_URL}/managed-it-services`)} />
      <JsonLd data={faqJsonLd(faqs)} />

      <AiServiceReferenceHero
        title="Managed IT Services for Secure, Reliable, and Scalable IT Operations"
        description="Simplify complex IT operations with managed services designed to support your applications, infrastructure, cloud environments, networks, and business systems. MyCloudPulse helps businesses manage evolving technology environments through proactive monitoring, infrastructure management, cloud operations, cybersecurity, application support, DevOps, and technical assistance."
        cta="Start Your Managed IT Project"
        headingId="managed-it-services-hero-title"
        backgroundImage="/images/services/managed-it-services/managed-it-drive-hero.webp"
        backgroundPosition="center"
      />
      <ClientLogosMarquee />

      <LazyMount rootMargin="120px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <section className={shared.section}>
          <div className={`${shared.container} ${shared.overview}`}>
            <Reveal className={shared.overviewCopy}>
              <span className={shared.eyebrow}>Built for business growth</span>
              <h2>Managed IT Services to Drive Business Growth</h2>
              <p>Modern applications, cloud platforms, infrastructure, databases, networks, and digital workflows need consistent operational attention. Managed IT services provide structured, ongoing responsibility for the technology that keeps a business operating.</p>
              <p>Through proactive monitoring, maintenance, support, security, and continuous optimization, we help reduce downtime, control risk, improve reliability, and free internal teams to focus on business priorities.</p>
            </Reveal>
            <Reveal className={shared.overviewMedia} delay={0.08}>
              <figure>
                <Image
                  src="/images/services/managed-it-services/managed-it-drive-overview.webp"
                  alt="Managed IT specialists monitoring secure cloud infrastructure and business technology operations"
                  width={900}
                  height={620}
                  sizes="(max-width: 991px) 92vw, 48vw"
                  unoptimized
                  loading="lazy"
                />
              </figure>
            </Reveal>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={`${shared.section} ${shared.soft}`}>
          <div className={shared.container}>
            <Heading eyebrow="End-to-end operations" title="Core Managed IT Capabilities" text="Combine the services you need into a managed operating model built around your environment." />
            <Cards items={capabilities} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={shared.section}>
          <div className={shared.container}>
            <Heading eyebrow="Solutions by business need" title="Managed IT Solutions for Different Business Needs" text="Choose complete ownership, focused specialist support, or a phased modernization engagement." />
            <Cards items={solutions} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="100px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <section className={styles.security}>
          <div className={shared.container}>
            <Heading
              eyebrow="Security, compliance and quality"
              title="Operational discipline with security built in."
              text="Security is integrated into daily service management rather than treated as a separate afterthought."
              center
            />
            <div className={styles.securityGrid}>
              <Reveal className={styles.securityVisual}>
                <Image
                  src="/images/services/managed-it-services/ai-deployment-services.webp"
                  alt="Secure managed IT operations and infrastructure monitoring"
                  fill
                  sizes="(max-width: 991px) 92vw, 48vw"
                  unoptimized
                  loading="lazy"
                />
              </Reveal>
              <Reveal className={styles.securityCopy} delay={0.08}>
                <div className={styles.checkGrid}>{securityPoints.map((point) => <span key={point}>{point}</span>)}</div>
                <p>Continuous monitoring, logging, alerts, backup and recovery planning, availability reviews, and compliance readiness support help protect services while keeping operational priorities visible.</p>
              </Reveal>
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={`${shared.section} ${shared.blueWash}`}>
          <div className={shared.container}>
            <Heading eyebrow="A dependable technology partner" title="Why Choose MyCloudPulse for Managed IT Services" />
            <Cards items={reasons} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="tech" />} minHeight={520}>
        <section className={shared.section}>
          <div className={shared.container}>
            <Heading
              eyebrow="Technologies and platforms"
              title="Technologies & Tech Stack"
              text="We work across cloud, application, data, delivery, and observability ecosystems without locking your service into one narrow platform."
            />
            <IndustryTechStack groups={technologyGroups} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
        <section className={shared.section}>
          <div className={shared.container}>
            <Heading eyebrow="Modern operations" title="Advanced & Emerging Technologies" text="Improve platforms and practices in deliberate stages, with service continuity and measurable outcomes kept in view." />
            <Cards items={advanced} />
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={520}>
        <section className={shared.section}>
          <div className={shared.container}>
            <Heading
              eyebrow="Our managed IT process"
              title="A controlled path from assessment to continuous improvement."
              text="Clear ownership, careful transition, and regular service review keep operations stable while improvements move forward."
              center
            />
            <div className={shared.processGrid}>
              {process.map((item, index) => (
                <Reveal key={item.title} delay={(index % 4) * 0.05}>
                  <article className={shared.processCard}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div className={shared.icon}><Icon name={item.icon} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="280px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
        <AiDevelopmentServicesSection
          title="Managed IT Solutions for Different Industries"
          description="We adapt service workflows, support priorities, security controls, and reporting to the needs of each industry."
          items={industryItems}
          headingId="managed-it-industries-title"
          ariaLabel="Managed IT solutions for different industries"
          showNumbers={false}
        />
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={480}>
        <section className={shared.faq} aria-labelledby="managed-it-faq-title">
          <div className={shared.container}>
            <div className={shared.faqGrid}>
              <div className={shared.faqHead}>
                <h2 id="managed-it-faq-title">What to know before starting</h2>
              </div>
              <div className={shared.faqList}>
                {faqs.map((faq) => (
                  <details key={faq.q} name="managed-it-faq">
                    <summary>
                      <h3>{faq.q}</h3>
                      <span aria-hidden="true">+</span>
                    </summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </LazyMount>

      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <CaseStudyIndustryCta
          id="managed-it-services-cta"
          titleId="managed-it-services-cta-title"
          eyebrow="Ready for what's next?"
          title="Turn IT Operations into a Stronger Business Foundation"
          description="Keep applications, infrastructure, and cloud systems secure, reliable, and ready to support growth."
          buttonLabel="Talk to Our Managed IT Experts"
          image={servicesCategoryCtaImage}
          imageAlt={servicesCategoryCtaImageAlt}
        />
      </LazyMount>
    </main>
  );
}
