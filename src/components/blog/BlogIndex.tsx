import Link from 'next/link';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { Banner } from '@/components/Banner';
import { posts } from '@/data/content';

export const metadata = pageMetadata(
  'Insights & Blog',
  'Practical notes from MyCloudPulse engineers on AI, cloud, and shipping maintainable products.',
  '/blog',
);

export default function BlogIndex() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }])} />
      <Banner
        title="Notes from the delivery floor."
        text="Short writing on engineering decisions we see across client teams."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog' },
        ]}
      />
      <section className="block">
        <div className="wrap grid3">
          {posts.map((p) => {
            const href = 'href' in p && p.href ? p.href : undefined;
            const card = (
              <>
                <div className="kicker">{p.date}</div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
              </>
            );

            return href ? (
              <Link className="tile" key={p.slug} href={href}>
                {card}
              </Link>
            ) : (
              <article className="tile" key={p.slug}>
                {card}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
