import { pageMetadata } from '@/seo/metadata';
import { faqPage } from '@/data/about/legalPages';
import LegalDocumentPage from '@/components/about/LegalDocumentPage';
import { faqJsonLd } from '@/seo/schemas';
import { JsonLd } from '@/seo/JsonLd';

export const metadata = pageMetadata(faqPage.seoTitle, faqPage.seoDescription, `/${faqPage.slug}`);

export default function FaqPage() {
  const faqs = (faqPage.faqs ?? []).map((item) => ({
    q: item.question,
    a: item.answer,
  }));

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <LegalDocumentPage page={faqPage} />
    </>
  );
}
