import { pageMetadata } from '@/seo/metadata';
import { DocumentServicePage } from '@/components/services/document/DocumentServicePage';
import { getDocumentServicePage } from '@/data/services/documentServicePages';

const SLUG = 'fintech-consulting-services';
const page = getDocumentServicePage(SLUG)!;

export const metadata = pageMetadata(page.seoTitle, page.seoDescription, `/${page.slug}`);

export default function Page() {
  return <DocumentServicePage page={page} />;
}
