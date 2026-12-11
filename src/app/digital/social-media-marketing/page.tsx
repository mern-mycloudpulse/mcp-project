import { DigitalGrowthPage } from '@/components/digital/DigitalGrowthPage';
import { socialMediaPage } from '@/data/digital/socialMediaPage';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  socialMediaPage.seoTitle,
  socialMediaPage.seoDescription,
  socialMediaPage.path,
);

export default function Page() {
  return <DigitalGrowthPage page={socialMediaPage} />;
}
