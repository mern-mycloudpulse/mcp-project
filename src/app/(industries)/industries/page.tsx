import { IndustriesPage } from '@/components/industries/IndustriesPage';
import { industriesPage } from '@/data/industries/industriesPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  industriesPage.seo.title,
  industriesPage.seo.description,
  '/industries',
);

export default function Page() {
  return <IndustriesPage />;
}
