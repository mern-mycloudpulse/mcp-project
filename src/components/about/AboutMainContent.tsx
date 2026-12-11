import Link from 'next/link';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { VideoSlider } from '@/components/VideoSlider';
import { OurOffices } from '@/components/OurOffices';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';
import { caseStudies, type CaseStudy } from '@/data/caseStudies';
import { lifeAlbumPath } from '@/data/about/lifeAtPage';
import { AboutCapabilities, AboutJourney } from './AboutMainInteractions';
import { AboutPhoto } from './AboutPhoto';
import './AboutMainContent.scss';

/** About portfolio fan: Dating Cloud + Dishnexa lead; no duplicate strip below. */
const aboutPortfolioSlides: CaseStudy[] = [
  {
    slug: 'dating-cloud',
    title: 'Dating Cloud',
    tab: 'Dating Cloud',
    industry: 'Social',
    summary:
      'A modern dating platform for meaningful connections through profiles, mutual matching, messaging, and safety-focused administration.',
    challenge: '',
    solution: '',
    metrics: [
      { value: 'Mutual', label: 'Match-first discovery flow' },
      { value: 'Admin', label: 'Moderation & verification tools' },
    ],
    image: '/images/portfolio-list/dating-cloud.webp',
    tint: '#fde8f0',
    featured: true,
  },
  {
    slug: 'dish-nexa',
    title: 'Dishnexa',
    tab: 'Dishnexa',
    industry: 'Food',
    summary:
      'A cloud kitchen platform that connects online food ordering with kitchen operations, menus, and fulfillment.',
    challenge: '',
    solution: '',
    metrics: [
      { value: 'Orders', label: 'Kitchen-ready order boards' },
      { value: 'Menu', label: 'Live item availability' },
    ],
    image: '/images/portfolio-list/dishnexa.webp',
    tint: '#fff1e6',
    featured: true,
  },
  ...caseStudies.filter((study) => study.featured).slice(2),
];

export function AboutMainContent() {
  return (
    <>
    <div className="about-v2">
      <section className="av2-hero av2-dark" id="about">
        <div className="av2-hero-grid">
          <h1>From first prototype to what comes next</h1>
          <div className="av2-hero-media">
            <AboutPhoto src="/images/about/foundation-celebration.webp" alt="MyCloudPulse team at Foundation Day celebration" priority sizes="(min-width: 979px) 900px, 92vw" />
          </div>
          <p>Your technology partner for designing, building and improving digital products. We unite product design, software engineering, AI and ongoing support around your business goals.</p>
          <div className="av2-actions">
            <Link className="av2-btn" href="/contact">Talk to Our Team <CtaArrowIcon className="av2-arrow" /></Link>
            <a className="av2-btn av2-outline" href="#work">Explore Our Work</a>
          </div>
        </div>
      </section>
      <section className="av2-stats" id="at-a-glance" aria-label="Company statistics">
        <div className="av2-wrap">
          <div className="av2-statsgrid">
            <article className="av2-stat">
              <strong>80+</strong>
              <p>Clients served</p>
            </article>
            <article className="av2-stat">
              <strong>40+</strong>
              <p>Team members</p>
            </article>
            <article className="av2-stat">
              <strong>18+</strong>
              <p>Years of team experience</p>
            </article>
            <article className="av2-stat">
              <strong>02</strong>
              <p>Office locations</p>
            </article>
          </div>
        </div>
      </section>
      <section className="av2-section av2-wrap av2-split" id="team">
        <div className="av2-media">
          <AboutPhoto src="/images/life-at-mycloudpulse/2025/foundation-day.webp" alt="MyCloudPulse team at Foundation Day" />
        </div>
        <div className="av2-team-copy">
          <h2>One team, from<br />discovery <span className="av2-accent">to launch.</span></h2>
          <p>Our product managers, designers, engineers, and QA specialists work together from the first workshop. We help you decide what to build first, test it with users, and plan how to support and improve it after launch.</p>
          <p>You stay with the same people through design, build, and release. Progress shows up in working software, and the team that ships the first version stays on to fix issues and plan the next one.</p>
        </div>
      </section>
      <AboutJourney />
      <div className="av2-mv">
        <article id="mission">
          <h2>Build with<br />purpose.</h2>
          <p>Help businesses improve how they operate and serve customers through thoughtful design, dependable software and clear communication.</p>
        </article>
        <article id="vision">
          <h2>Grow<br />together.</h2>
          <p>Be a long-term technology partner for businesses that want to build useful digital products and improve them as their needs evolve.</p>
        </article>
      </div>
    </div>
    <OurOffices id="locations" />
    <div className="about-v2">
      <section className="av2-section av2-dark" id="capabilities">
        <div className="av2-wrap">
          <div className="av2-headingrow">
            <div>
              <h2 className="av2-heading-large">Engineering that<br />moves business forward.</h2>
            </div>
            <p>From the first release to complex system modernization, our capabilities evolve with your needs.</p>
          </div>
          <AboutCapabilities />
        </div>
      </section>
      <VideoSlider
        id="work"
        title={<>Ideas turned into<br />digital products.</>}
        items={aboutPortfolioSlides}
      />
      <section className="av2-section av2-industry-band" id="industries">
        <div className="av2-wrap av2-indgrid">
          <div>
            <h2>Different industries.<br />Shared ambition.</h2>
            <div className="av2-media">
              <AboutPhoto src="/images/about/technology-partner.webp" alt="Software design and development" />
            </div>
          </div>
          <div className="av2-industries">
            <Link className="av2-industry" href="/finance">
              <span>
                <small>01</small>Fintech and payments</span>
              <CtaArrowIcon className="av2-arrow" />
            </Link>
            <Link className="av2-industry" href="/logistics-software-development-services">
              <span>
                <small>02</small>Logistics and mobility</span>
              <CtaArrowIcon className="av2-arrow" />
            </Link>
            <Link className="av2-industry" href="/ott-app-development">
              <span>
                <small>03</small>OTT and entertainment</span>
              <CtaArrowIcon className="av2-arrow" />
            </Link>
            <Link className="av2-industry" href="/healthcare">
              <span>
                <small>04</small>Healthcare</span>
              <CtaArrowIcon className="av2-arrow" />
            </Link>
            <Link className="av2-industry" href="/education-app-development">
              <span>
                <small>05</small>Education</span>
              <CtaArrowIcon className="av2-arrow" />
            </Link>
            <Link className="av2-industry" href="/retail-software-development">
              <span>
                <small>06</small>Retail and e-commerce</span>
              <CtaArrowIcon className="av2-arrow" />
            </Link>
            <Link className="av2-industry" href="/travel-app-development">
              <span>
                <small>07</small>Travel and hospitality</span>
              <CtaArrowIcon className="av2-arrow" />
            </Link>
          </div>
        </div>
      </section>
      <section className="av2-section av2-wrap" id="process">
        <div className="av2-headingrow">
          <div>
            <h2>From clarity<br />to continuous progress.</h2>
          </div>
          <p>A clear delivery process, with collaboration and feedback at each stage.</p>
        </div>
        <div className="av2-processgrid">
          <article className="av2-step">
            <b>01</b>
            <h3>Discovery</h3>
            <p>Agree on objectives, user needs, existing systems and measures of success.</p>
          </article>
          <article className="av2-step">
            <b>02</b>
            <h3>Design &amp; planning</h3>
            <p>Define release scope and review wireframes or a clickable prototype.</p>
          </article>
          <article className="av2-step">
            <b>03</b>
            <h3>Engineering &amp; integration</h3>
            <p>Build in milestones and demonstrate progress as the product takes shape.</p>
          </article>
          <article className="av2-step">
            <b>04</b>
            <h3>Testing &amp; launch</h3>
            <p>Validate critical workflows, complete QA and UAT, then prepare deployment.</p>
          </article>
          <article className="av2-step">
            <b>05</b>
            <h3>Support &amp; improvement</h3>
            <p>Monitor the product, resolve issues and prioritize improvements.</p>
          </article>
        </div>
      </section>
      <div id="reviews">
        <TestimonialsCarousel hideEyebrow className="about-reviews" />
      </div>
      <section className="av2-section av2-wrap" id="engagement">
        <div className="av2-headingrow">
          <div>
            <h2>Choose how<br />we work together.</h2>
          </div>
          <p>Find the arrangement that fits your product, team and delivery needs.</p>
        </div>
        <div className="av2-engagement">
          <article className="av2-engrow">
            <span className="av2-index">01</span>
            <h3>Defined project</h3>
            <p>Work with us on an agreed scope and delivery plan.</p>
          </article>
          <article className="av2-engrow">
            <span className="av2-index">02</span>
            <h3>Dedicated specialists</h3>
            <p>Extend your team with the design, engineering and QA skills you need.</p>
          </article>
          <article className="av2-engrow">
            <span className="av2-index">03</span>
            <h3>Ongoing support</h3>
            <p>Arrange continuous support and improvement for an existing product.</p>
          </article>
        </div>
      </section>
      <section className="av2-section av2-life" id="life">
        <div className="av2-wrap">
          <div className="av2-headingrow">
            <div>
              <h2>Good work.<br />Great moments.</h2>
            </div>
            <p>Our teams work across disciplines, share what they learn and make time to celebrate together. Here are some moments that bring our people together.</p>
          </div>
          <div className="av2-gallery">
            <Link className="av2-gallery-card" href={lifeAlbumPath({ year: 2026, album: 'rewa-trip' })}>
              <figure>
                <div className="av2-media">
                  <AboutPhoto src="/images/life-at-mycloudpulse/2026/rewa-trip.webp" alt="" />
                </div>
                <figcaption>Rewa team trip, 2026</figcaption>
              </figure>
            </Link>
            <Link className="av2-gallery-card" href={lifeAlbumPath({ year: 2026, album: 'holi' })}>
              <figure>
                <div className="av2-media">
                  <AboutPhoto src="/images/life-at-mycloudpulse/2026/holi.webp" alt="" />
                </div>
                <figcaption>Holi 2026</figcaption>
              </figure>
            </Link>
            <Link className="av2-gallery-card" href={lifeAlbumPath({ year: 2025, album: 'diwali' })}>
              <figure>
                <div className="av2-media">
                  <AboutPhoto src="/images/life-at-mycloudpulse/2025/diwali.webp" alt="" />
                </div>
                <figcaption>Diwali at the office</figcaption>
              </figure>
            </Link>
            <Link className="av2-gallery-card" href={lifeAlbumPath({ year: 2026, album: 'pushkar-trip' })}>
              <figure>
                <div className="av2-media av2-darkmedia">
                  <AboutPhoto src="/images/life-at-mycloudpulse/2026/pushkar-trip.webp" alt="" />
                </div>
                <figcaption>Pushkar team trip</figcaption>
              </figure>
            </Link>
          </div>
          <div className="av2-actions">
            <Link className="av2-btn" href="/life-at-mycloudpulse">Explore Life at MyCloudPulse <CtaArrowIcon className="av2-arrow" />
            </Link>
            <Link className="av2-btn av2-outline" href="/career">View Open Roles</Link>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
