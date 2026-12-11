import { pageMetadata } from '@/seo/metadata';
import { refundPolicyPage } from '@/data/about/legalPages';
import LegalDocumentPage from '@/components/about/LegalDocumentPage';

export const metadata = pageMetadata(
  refundPolicyPage.seoTitle,
  refundPolicyPage.seoDescription,
  `/${refundPolicyPage.slug}`,
);

export default function RefundPolicyPage() {
  return <LegalDocumentPage page={refundPolicyPage} />;
}
