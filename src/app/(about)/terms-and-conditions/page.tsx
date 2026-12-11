import { pageMetadata } from '@/seo/metadata';
import { termsPage } from '@/data/about/legalPages';
import LegalDocumentPage from '@/components/about/LegalDocumentPage';

export const metadata = pageMetadata(
  termsPage.seoTitle,
  termsPage.seoDescription,
  `/${termsPage.slug}`,
);

export default function TermsAndConditionsPage() {
  return <LegalDocumentPage page={termsPage} />;
}
