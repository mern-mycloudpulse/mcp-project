import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { seoAuditConsultingPage } from '@/data/digital/seoAuditConsultingPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  seoAuditConsultingPage.seoTitle,
  seoAuditConsultingPage.seoDescription,
  seoAuditConsultingPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={seoAuditConsultingPage} />;
}
