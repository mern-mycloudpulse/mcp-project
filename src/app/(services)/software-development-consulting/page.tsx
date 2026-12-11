import { pageMetadata } from '@/seo/metadata';
import { DocumentServicePage } from '@/components/services/document/DocumentServicePage';
import { getDocumentServicePage } from '@/data/services/documentServicePages';

const SLUG = 'software-development-consulting';
const page = getDocumentServicePage(SLUG)!;

export const metadata = pageMetadata(page.seoTitle, page.seoDescription, `/${page.slug}`);

export default function Page() {
  return <DocumentServicePage page={page} />;
}
