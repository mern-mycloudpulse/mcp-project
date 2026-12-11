'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { caseStudies } from '@/data/caseStudies';

const videos = [
  'https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_30fps.mp4',
  'https://videos.pexels.com/video-files/3209298/3209298-uhd_2560_1440_25fps.mp4',
  'https://videos.pexels.com/video-files/5495903/5495903-uhd_2560_1440_25fps.mp4',
];

const slides = caseStudies.map((study, i) => ({
  ...study,
  video: videos[i % videos.length],
}));

export function WorkSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const go = (dir: number) => {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  };

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => go(1), 7000);
    return () => window.clearInterval(id);
  }, [paused, index]);

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index) {
        video.currentTime = 0;
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
  }, [index]);

  const slide = slides[index];

  return (
    <section
      className="work-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured work"
    >
      <div className="work-slider-head wrap">
        <div>
          <div className="kicker">Portfolio</div>
          <h2>Innovation, engineered by MyCloudPulse.</h2>
        </div>
        <Link className="btn btn-ghost slider-ghost" href="/portfolio">
          View portfolio
        </Link>
      </div>

      <div className="work-stage">
        {slides.map((item, i) => (
          <div key={item.slug} className={`work-slide ${i === index ? 'is-on' : ''}`}>
            <video
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              muted
              loop
              playsInline
              preload={i === 0 ? 'auto' : 'metadata'}
              poster={item.image}
            >
              <source src={item.video} type="video/mp4" />
            </video>
            <div className="work-shade" />
          </div>
        ))}

        <div className="work-copy wrap">
          <div className="kicker">{slide.industry}</div>
          <h3>{slide.title}</h3>
          <p>{slide.summary}</p>
          <div className="metrics">
            {slide.metrics.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
          <Link className="btn" href="/portfolio">
            View portfolio
          </Link>
        </div>

        <div className="work-controls">
          <button type="button" className="work-arrow" aria-label="Previous" onClick={() => go(-1)}>
            ‹
          </button>
          <span className="work-count">
            {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <button type="button" className="work-arrow" aria-label="Next" onClick={() => go(1)}>
            ›
          </button>
        </div>

        <div className="work-dots" role="tablist">
          {slides.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Go to ${item.title}`}
              className={i === index ? 'on' : ''}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
