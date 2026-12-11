'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import { useEffect, useState } from 'react';
import { SiteLink } from '@/components/SiteLink';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { LazyImage } from '@/components/LazyImage';
import { homePage } from '@/data/homePage';
import { pickRandomBlogs, type BlogStory } from '@/data/blogs';

const { latestStories: stories } = homePage;
const ease = [0.22, 1, 0.36, 1] as const;
const defaultItems: BlogStory[] = stories.items.map((story) => ({
  title: story.title,
  description: '',
  image: story.image,
  href: story.href,
  category: story.category,
  date: story.date,
  displayDate: story.displayDate,
}));

export function LatestStories({
  showViewAll = true,
  randomize = false,
}: { showViewAll?: boolean; randomize?: boolean } = {}) {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const [inView, setInView] = useState(false);
  const [items, setItems] = useState<BlogStory[]>(defaultItems);

  useEffect(() => {
    if (!randomize) {
      setItems(defaultItems);
      return;
    }
    setItems(pickRandomBlogs(3));
  }, [randomize, pathname]);

  return (
    <motion.section
      className={`stories ${inView ? 'is-in' : ''}`}
      viewport={{ once: false, amount: 0.15 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
    >
      <div className="wrap stories-head">
        <motion.h2
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.65, ease }}
        >
          {stories.title}
        </motion.h2>
      </div>

      <div className="wrap stories-grid">
        {items.map((story, i) => (
          <motion.article
            key={story.href}
            className="stories-card"
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ duration: 0.55, delay: reduce || !inView ? 0 : 0.1 * i, ease }}
          >
            <a className="stories-media" href={story.href} target="_blank" rel="noreferrer">
              <LazyImage src={story.image} alt={story.title} />
            </a>
            <div className="stories-meta">
              <span>{story.category}</span>
              <time dateTime={story.date}>{story.displayDate}</time>
            </div>
            <h3>
              <a href={story.href} target="_blank" rel="noreferrer">
                {story.title}
              </a>
            </h3>
          </motion.article>
        ))}
      </div>

      {showViewAll && <div className="wrap stories-foot">
        <SiteLink className="fan-all" href={stories.viewAllHref}>
          {stories.viewAllLabel} <CtaArrowIcon />
        </SiteLink>
      </div>}
    </motion.section>
  );
}
