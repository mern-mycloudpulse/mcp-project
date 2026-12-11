import { pageMetadata } from '@/seo/metadata';
import { UiUxDesignPage } from '@/components/services/ui-ux-design/UiUxDesignPage';

export const metadata = pageMetadata(
  'UI/UX Design Services',
  'Create intuitive web and mobile experiences with MyCloudPulse UI/UX research, interface design, prototyping, design systems, and usability services.',
  '/ui-ux-design',
);

export default function Page() {
  return <UiUxDesignPage />;
}
