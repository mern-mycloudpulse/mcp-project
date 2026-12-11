import { notFound } from 'next/navigation';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { breadcrumbJsonLd } from '@/seo/schemas';
import { getPortfolioProduct, portfolioProducts } from '@/data/portfolio/portfolio';
import { PortfolioProductLazy } from '@/components/portfolio/PortfolioProductLazy';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolioProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getPortfolioProduct(slug);
  if (!product) return {};
  return pageMetadata(product.seoTitle, product.seoDescription, `/portfolio/${product.slug}`);
}

export default async function PortfolioProductRoute({ params }: Props) {
  const { slug } = await params;
  const product = getPortfolioProduct(slug);
  if (!product) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: product.shortTitle, path: `/portfolio/${product.slug}` },
        ])}
      />
      <PortfolioProductLazy product={product} />
    </>
  );
}
