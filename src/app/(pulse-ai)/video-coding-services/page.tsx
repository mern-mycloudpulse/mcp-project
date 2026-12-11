import { AiLifecycleServicePage } from '@/components/pulse-ai/AiLifecycleServicePage';
import { videoCodingPage } from '@/data/pulse-ai/aiSpecialistServicePages';
import { pageMetadata } from '@/seo/metadata';

export const metadata = pageMetadata(
  'Video Coding Services | Scalable & Secure Solutions',
  'Get advanced video coding services for streaming, compression, transcoding, and delivery across modern platforms and devices.',
  '/video-coding-services',
);

export default function Page() {
  return (
    <>
      <link rel="preload" as="image" href={videoCodingPage.hero.image} fetchPriority="high" />
      <AiLifecycleServicePage content={videoCodingPage} />
    </>
  );
}
