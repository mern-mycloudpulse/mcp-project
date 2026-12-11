import { pageMetadata } from '@/seo/metadata';
import { privacyPolicyPage } from '@/data/about/legalPages';
import LegalDocumentPage from '@/components/about/LegalDocumentPage';

export const metadata = pageMetadata(
  privacyPolicyPage.seoTitle,
  privacyPolicyPage.seoDescription,
  `/${privacyPolicyPage.slug}`,
);

export default function PrivacyPolicyPage() {
  return <LegalDocumentPage page={privacyPolicyPage} />;
}
