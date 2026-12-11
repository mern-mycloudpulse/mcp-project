'use client';
import { CtaArrowIcon } from '@/components/icons/CtaArrowIcon';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { serveIndustries } from '@/data/industries';
import { homePage } from '@/data/homePage';

const { industries } = homePage;
const ease = [0.22, 1, 0.36, 1] as const;

type IndustryItem = { name: string; icon: string; number?: string; description?: string };

export function IndustriesServe({
  items = serveIndustries,
  lead = industries.lead,
  title = industries.title,
  showViewAll = true,
  className = '',
}: {
  items?: readonly IndustryItem[];
  lead?: string;
  title?: string;
  showViewAll?: boolean;
  className?: string;
} = {}) {
  const reduce = useReducedMotion();

  return (
    <section className={`iserve ${className}`}>
      <div className="wrap iserve-head">
        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.28, ease }}
        >
          {title}
        </motion.h2>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.28, ease }}
        >
          {lead}
        </motion.p>
      </div>

      <div className="wrap iserve-grid">
        {items.map((item, i) => (
          <motion.article
            key={item.name}
            className="iserve-card"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15, margin: '40px 0px' }}
            transition={{ duration: 0.22, delay: reduce ? 0 : Math.min(i, 6) * 0.03, ease }}
          >
            <span className="iserve-ico" aria-hidden="true">
              {/* Small SVG icons: skip LazyImage fade (opacity:0 until load breaks on mobile). */}
              <Image src={item.icon} alt="" width={24} height={24} unoptimized decoding="async" />
            </span>
            {item.number && <span className="iserve-number">{item.number}</span>}
            <h3>{item.name}</h3>
            {item.description && <p>{item.description}</p>}
          </motion.article>
        ))}
      </div>

      {showViewAll && (
        <div className="wrap iserve-foot">
          <Link className="fan-all" href={industries.viewAllHref}>
            {industries.viewAllLabel} <CtaArrowIcon />
          </Link>
        </div>
      )}
    </section>
  );
}
