import { pageMetadata } from '@/seo/metadata';
import { ServiceExperiencePage } from '@/components/services/cloud/ServiceExperiencePage';
import { cloudServicesPage } from '@/data/services/cloudServicesPage';

export const metadata = pageMetadata(
  cloudServicesPage.seoTitle,
  cloudServicesPage.seoDescription,
  `/${cloudServicesPage.slug}`,
);

export default function Page() {
  return <ServiceExperiencePage page={cloudServicesPage} />;
}
