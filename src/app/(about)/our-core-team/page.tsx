import { pageMetadata } from '@/seo/metadata';
import { coreTeamPage } from '@/data/about/coreTeamPage';
import { CoreTeamPage } from '@/components/about/CoreTeamPage';

export const metadata = pageMetadata(
  coreTeamPage.seoTitle,
  coreTeamPage.seoDescription,
  `/${coreTeamPage.slug}`,
);

export default function Page() {
  return <CoreTeamPage />;
}
