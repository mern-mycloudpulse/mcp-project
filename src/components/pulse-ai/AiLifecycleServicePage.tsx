import type { ReactNode } from 'react';
import { AiBenefitsSection } from '@/components/pulse-ai/AiBenefitsSection';
import { AiPulseCardsSection } from '@/components/pulse-ai/AiPulseCardsSection';
import { AiPulseCtaSection, CtaAccent } from '@/components/pulse-ai/AiPulseCtaSection';
import { AiPulseFaqSection } from '@/components/pulse-ai/AiPulseFaqSection';
import { AiPulseOverviewSection } from '@/components/pulse-ai/AiPulseOverviewSection';
import { AiPulseProcessSection } from '@/components/pulse-ai/AiPulseProcessSection';
import { AiPulseTechStackSection } from '@/components/pulse-ai/AiPulseTechStackSection';
import { AiPulseWhySection } from '@/components/pulse-ai/AiPulseWhySection';
import { AiDevelopmentServicesSection } from '@/components/AiDevelopmentServicesSection';
import { AiLifecycleCardIcon } from '@/components/pulse-ai/AiLifecycleCardIcon';
import { AiServiceReferenceHero } from '@/components/AiServiceReferenceHero';
import { AiServiceSplitVisual } from '@/components/pulse-ai/AiServiceSplitVisual';
import { AiTestimonialsCarousel } from '@/components/AiTestimonialsCarousel';
import { ClientLogosMarquee } from '@/components/ClientLogosMarquee';
import { IndustriesServe } from '@/components/IndustriesServe';
import { LazyMount } from '@/components/LazyMount';
import { LifeAt } from '@/components/LifeAt';
import { SectionSkeleton } from '@/components/SectionSkeleton';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/seo/schemas';
import { SITE_URL } from '@/data/company';
import type { AiLifecyclePageData, AiServiceSection } from '@/data/pulse-ai/aiLifecycleServicePages';
import styles from './AiLifecycleServicePage.module.scss';

const aiModelIndustryImages: Record<string, string> = {
  Healthcare: '/images/services/healthcare-it-solutions/hero.webp',
  Finance: '/images/services/banking-finance-solutions/success.webp',
  'Retail & E-Commerce': '/images/services/on-demand-solutions/hero.webp',
  Manufacturing: '/images/services/managed-it-services/managed-it-operations-hero.webp',
  'Logistics & Supply Chain': '/images/services/ewallet-app-development/hero.webp',
  'Marketing & Advertising': '/images/services/digital-marketing-services/hero.webp',
};

const llmIndustryImages: Record<string, string> = {
  'E-Commerce': '/images/services/on-demand-solutions/hero.webp',
  Finance: '/images/services/banking-finance-solutions/success.webp',
  Healthcare: '/images/services/healthcare-it-solutions/hero.webp',
  Legal: '/images/pulseAi/llm-development-services/llm-studio-hero.webp',
  Travel: '/images/pulseAi/ai-mobile-app-development-services/reference-hero-section.webp',
  Education: '/images/services/elearning-solutions/outcomes.webp',
};

const chatbotIndustryImages: Record<string, string> = {
  eCommerce: '/images/pulseAi/ai-chatbot-development-services/ecommerce.webp',
  Healthcare: '/images/pulseAi/ai-chatbot-development-services/healthcare.webp',
  Travel: '/images/pulseAi/ai-chatbot-development-services/travel.webp',
  Banking: '/images/pulseAi/ai-chatbot-development-services/banking.webp',
  Education: '/images/pulseAi/ai-chatbot-development-services/education.webp',
  'Real Estate': '/images/pulseAi/ai-chatbot-development-services/real_estate.webp',
  Automotive: '/images/pulseAi/ai-chatbot-development-services/automotive.webp',
  Logistics: '/images/pulseAi/ai-chatbot-development-services/logistics.webp',
};

const aiSoftwareIndustryImages: Record<string, string> = {
  'E-commerce': '/images/services/on-demand-solutions/hero.webp',
  Finance: '/images/services/banking-finance-solutions/success.webp',
  'Pharma & Healthcare': '/images/services/healthcare-it-solutions/hero.webp',
  'Supply Networks': '/images/services/ewallet-app-development/hero.webp',
  'E-learning & Education': '/images/services/elearning-solutions/outcomes.webp',
  'SaaS & Tech': '/images/pulseAi/ai-development/ai-operations-hero.webp',
};

const aiMobileIndustryImages: Record<string, string> = {
  Healthcare: '/images/services/healthcare-it-solutions/hero.webp',
  'Banking & Finance': '/images/services/banking-finance-solutions/success.webp',
  'Retail & E-Commerce': '/images/services/on-demand-solutions/hero.webp',
  Insurance: '/images/services/banking-finance-solutions/success.webp',
  'Real Estate': '/images/pulseAi/ai-ml-consulting-services/ai-ml-consulting-business-impact.webp',
  Manufacturing: '/images/services/managed-it-services/managed-it-operations-hero.webp',
  'Transportation & Logistics': '/images/services/ewallet-app-development/hero.webp',
  Education: '/images/services/elearning-solutions/outcomes.webp',
  Sports: '/images/pulseAi/ai-development/ai-consulting-hero-banner.webp',
  'Entertainment & Media': '/images/pulseAi/prompt-coding-services/banner.webp',
  Energy: '/images/services/managed-it-services/managed-it-operations-hero.webp',
  Agriculture: '/images/services/on-demand-solutions/hero.webp',
};

const ctaBackgroundBySlug: Record<string, string> = {
  'ai-ml-consulting-services': '/images/pulseAi/ai-ml-consulting-services/ai-strategy-cta-background.webp',
  'ai-model-development': '/images/pulseAi/ai-model-development/custom-ai-model-cta-v2.webp',
  'llm-development-services': '/images/pulseAi/llm-development-services/llm-studio-hero.webp',
  'ai-chatbot-development-services': '/images/pulseAi/ai-chatbot-development-services/chatbot-operations-hero.webp',
  'ai-software-development-services': '/images/pulseAi/ai-development/ai-operations-hero.webp',
  'prompt-coding-services': '/images/pulseAi/prompt-coding-services/banner.webp',
  'ai-mobile-app-development-services': '/images/pulseAi/ai-mobile-app-development-services/reference-hero-section.webp',
  'video-coding-services': '/images/pulseAi/video-coding-services/banner.webp',
  'ai-deployment-services': '/images/pulseAi/ai-deployment-services/hero_section.webp',
  'ai-agent-development': '/images/pulseAi/ai-agent-development/agent-orchestration-hero.webp',
};

function ctaTitleForSlug(slug: string, fallback: string): ReactNode {
  switch (slug) {
    case 'ai-ml-consulting-services':
      return <>Get Your <CtaAccent>AI Strategy</CtaAccent> Today</>;
    case 'ai-model-development':
      return <>Build a <CtaAccent>Custom AI Model</CtaAccent> for What’s Next</>;
    case 'llm-development-services':
      return <>Integrate <CtaAccent>LLMs</CtaAccent> into Your Business</>;
    case 'ai-chatbot-development-services':
      return <>Start Your <CtaAccent>AI Chatbot</CtaAccent> Project</>;
    case 'ai-software-development-services':
      return <>Build <CtaAccent>AI Software</CtaAccent> Around Your Business</>;
    case 'prompt-coding-services':
      return <>Build Smarter AI with <CtaAccent>Precision Prompts</CtaAccent></>;
    case 'ai-mobile-app-development-services':
      return <>Need Help Building Your <CtaAccent>AI-Powered Mobile App?</CtaAccent></>;
    case 'video-coding-services':
      return <>Start Your <CtaAccent>Video Coding</CtaAccent> Project Today</>;
    case 'ai-deployment-services':
      return <>Turn AI Models into <CtaAccent>Production-Ready Systems</CtaAccent></>;
    default:
      return fallback;
  }
}

function isWhyPartnerSection(section: AiServiceSection) {
  if (section.variant === 'why') return true;
  const title = section.title.toLowerCase();
  return (
    title.includes('why choose')
    || title.includes('why mycloudpulse')
    || title.includes('why mycloudpulse tech')
    || section.eyebrow === 'Built for long-term value'
    || section.eyebrow === 'Why MyCloudPulse'
    || section.eyebrow === 'A reliable AI product partner'
    || section.eyebrow === 'A practical AI delivery partner'
    || section.eyebrow === 'A partner beyond launch'
  );
}

function SectionBlock({ section, index, slug }: { section: AiServiceSection; index: number; slug: string }) {
  const id = `${slug}-section-${index + 1}`;
  const variant = section.variant ?? 'cards';
  const isChatbotWhySection = slug === 'ai-chatbot-development-services'
    && section.title === 'Why Choose Mycloudpulse Tech for Your AI Chatbot Development Services?';
  const isAiSoftwareFourColumnSection = slug === 'ai-software-development-services'
    && (section.title === 'Our Full Range of AI Software Development Services'
      || section.title === 'Why Choose Us as Your AI Software Development Partner?');
  const isVideoCodingWhySection = slug === 'video-coding-services'
    && section.title === 'Why Choose MyCloudPulse';
  const isAiMobileEngagementSection = slug === 'ai-mobile-app-development-services'
    && section.title === 'Our Engagement Models';
  return (
    <section className={`${styles.section} ${styles[variant]} ${index % 2 ? styles.soft : ''}`} aria-labelledby={id}>
      <div className="wrap">
        <div className={styles.sectionHead}>
          <span className={styles.eyebrow}>{section.eyebrow}</span>
          <h2 id={id}>{section.title}</h2>
          {section.description && <p>{section.description}</p>}
        </div>

        {variant === 'split' ? (
          <div className={`${styles.splitGrid} ${slug === 'ai-software-development-services' ? styles.splitMatchedHeight : ''}`}>
            <div className={styles.prose}>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
            </div>
            {section.visual ? (
              <AiServiceSplitVisual {...section.visual} />
            ) : (
              <div className={styles.workflow} aria-label="AI delivery workflow">
                <span>Business systems</span><i aria-hidden="true" /><strong>AI intelligence layer</strong><i aria-hidden="true" /><span>Production outcomes</span>
              </div>
            )}
          </div>
        ) : variant === 'process' ? (
          <ol className={styles.processGrid}>{section.items?.map((item, itemIndex) => <li key={item.title}><span>{String(itemIndex + 1).padStart(2, '0')}</span><div><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}</div></li>)}</ol>
        ) : (
          <div className={`${variant === 'tech' ? styles.techGrid : styles.cardGrid} ${isChatbotWhySection ? styles.chatbotWhyGrid : ''} ${isAiSoftwareFourColumnSection || isVideoCodingWhySection ? styles.aiSoftwareFourGrid : ''} ${isAiMobileEngagementSection ? styles.aiMobileEngagementGrid : ''}`}>
            {section.items?.map((item, itemIndex) => <article className={`${variant === 'tech' ? styles.techCard : styles.card} ${section.iconCards ? styles.iconCard : ''}`} key={item.title}>
              {section.iconCards ? <div className={styles.cardTopline}>
                <AiLifecycleCardIcon title={item.title} />
                <span className={styles.number}>{String(itemIndex + 1).padStart(2, '0')}</span>
              </div> : <span className={styles.number}>{String(itemIndex + 1).padStart(2, '0')}</span>}
              <h3>{item.title}</h3>
              {item.description && <p>{item.description}</p>}
              {item.points && <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>}
            </article>)}
          </div>
        )}
      </div>
    </section>
  );
}

export function AiLifecycleServicePage({ content }: { content: AiLifecyclePageData }) {
  const usesConsultingDesign = content.slug === 'ai-ml-consulting-services' || content.slug === 'ai-model-development' || content.slug === 'ai-agent-development' || content.slug === 'llm-development-services' || content.slug === 'ai-chatbot-development-services' || content.slug === 'ai-software-development-services' || content.slug === 'prompt-coding-services' || content.slug === 'ai-mobile-app-development-services' || content.slug === 'video-coding-services' || content.slug === 'ai-deployment-services';
  const industryCardImages = content.slug === 'ai-model-development' ? aiModelIndustryImages : content.slug === 'llm-development-services' ? llmIndustryImages : content.slug === 'ai-chatbot-development-services' ? chatbotIndustryImages : content.slug === 'ai-software-development-services' ? aiSoftwareIndustryImages : content.slug === 'ai-mobile-app-development-services' ? aiMobileIndustryImages : null;

  return <div className={styles.page}>
    <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: content.hero.title, path: `/${content.slug}` }])} />
    <JsonLd data={serviceJsonLd(content.hero.title, content.hero.description, `${SITE_URL}/${content.slug}`)} />
    {content.faqs && <JsonLd data={faqJsonLd(content.faqs.map(({ question, answer }) => ({ q: question, a: answer })))} />}

    <AiServiceReferenceHero title={content.hero.title} description={content.hero.description} cta={content.hero.cta} headingId={`${content.slug}-hero-title`} backgroundImage={content.hero.image} />
    <ClientLogosMarquee />

    {content.sections.map((section, index) => {
      const headingId = `${content.slug}-section-${index + 1}`;
      const wrap = (node: ReactNode) => (
        <LazyMount key={section.title} rootMargin="100px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={480}>
          {node}
        </LazyMount>
      );

      if (index === 0 && section.variant === 'split' && section.visual) {
        return wrap(<AiPulseOverviewSection
          eyebrow={section.eyebrow}
          title={section.title}
          paragraphs={section.paragraphs ?? (section.description ? [section.description] : [])}
          visual={section.visual}
          headingId={headingId}
        />);
      }

      if (index === 1 && section.variant === 'cards') {
        return wrap(<AiPulseCardsSection
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
          items={(section.items ?? []).map((item) => ({ title: item.title, description: item.description ?? item.points?.join(' · ') }))}
          headingId={headingId}
          maxItems={6}
        />);
      }

      if (content.slug === 'ai-software-development-services' && section.title === 'Hire Dedicated AI Software Engineers') {
        return wrap(<AiBenefitsSection
          title={section.title}
          description={section.description ?? ''}
          items={(section.items ?? []).map((item) => ({ title: item.title, description: item.description ?? '' }))}
          headingId={headingId}
          imageAlt="AI software engineers collaborating on an enterprise artificial intelligence solution"
          videoSrc="/images/hero-images/generative-ai-development.mp4"
          titleAccent="AI Software Engineers"
          contentSizedCards
        />);
      }

      if (section.variant === 'agent-process' || section.variant === 'process') {
        return wrap(<AiPulseProcessSection
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
          items={(section.items ?? []).map((item) => ({ title: item.title, description: item.description ?? '' }))}
          headingId={headingId}
        />);
      }

      if (section.variant === 'agent-toolkit' || section.variant === 'tech') {
        return wrap(<AiPulseTechStackSection
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
          items={(section.items ?? []).map((item) => ({ title: item.title, description: item.points?.join(', ') ?? item.description }))}
          headingId={headingId}
        />);
      }

      if (isWhyPartnerSection(section)) {
        return wrap(<AiPulseWhySection
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
          items={(section.items ?? []).map((item) => ({ title: item.title, description: item.description ?? item.points?.join(' · ') }))}
          headingId={headingId}
        />);
      }

      return wrap(<SectionBlock section={section} index={index} slug={content.slug} />);
    })}

    {content.industries && (
      <LazyMount rootMargin="280px 0px" fallback={<SectionSkeleton variant="grid" />} minHeight={640}>
        {industryCardImages ? (
          <AiDevelopmentServicesSection
            title={content.industries.title}
            description={content.industries.description}
            headingId={`${content.slug}-industries-title`}
            ariaLabel={content.industries.title}
            columns={3}
            showNumbers={false}
            items={content.industries.items.map((item) => ({
              title: item.name,
              description: item.description,
              number: item.number,
              image: industryCardImages[item.name] || '/images/industries/cards/startup.webp',
              href: '/industries',
            }))}
          />
        ) : (
          <IndustriesServe className={usesConsultingDesign ? '' : styles.industries} title={content.industries.title} lead={content.industries.description} items={content.industries.items} showViewAll={false} />
        )}
      </LazyMount>
    )}

    {content.faqs && (
      <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
        <AiPulseFaqSection
          items={content.faqs}
          headingId={`${content.slug}-faq-title`}
        />
      </LazyMount>
    )}

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={320}>
      <AiPulseCtaSection
        eyebrow="Ready for what’s next?"
        title={ctaTitleForSlug(content.slug, content.conclusion.title)}
        paragraphs={content.conclusion.paragraphs}
        cta={content.conclusion.cta}
        headingId={`${content.slug}-conclusion-title`}
        backgroundImage={ctaBackgroundBySlug[content.slug]}
      />
    </LazyMount>

    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
      <AiTestimonialsCarousel compactSpacing hideRatingSummary centerHeader flatCards />
    </LazyMount>
    <LazyMount rootMargin="80px 0px" fallback={<SectionSkeleton />} minHeight={420}>
      <LifeAt title="Life @ MyCloudpulse" />
    </LazyMount>
  </div>;
}
