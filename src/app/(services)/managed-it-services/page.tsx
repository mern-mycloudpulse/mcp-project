import { pageMetadata } from '@/seo/metadata';
import { ManagedItServicesPage } from '@/components/services/managed-it-services/ManagedItServicesPage';

export const metadata = pageMetadata(
  'Managed IT Services & Solutions | MyCloudPulse Technology',
  'Simplify technology operations with managed IT services covering applications, cloud, infrastructure, cybersecurity, DevOps, monitoring, IT support, and modernization.',
  '/managed-it-services',
);

export default function Page() {
  return <ManagedItServicesPage />;
}
