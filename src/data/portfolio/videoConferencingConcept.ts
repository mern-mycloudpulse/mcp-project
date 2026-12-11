import type { ProjectCaseStudy } from './projectDetails';

export const videoConferencingConcept: ProjectCaseStudy = {
  slug: 'zoom-app-clone-development',
  route: '/zoom-app-clone-development',
  name: 'Video Conferencing Platform',
  label: 'Portfolio concept',
  headline: 'Zoom-Style Video Conferencing App Development',
  description: 'A video meeting platform concept for teams that need quick guest access, clear host controls, and dependable calls across devices.',
  contribution: 'Product design and technical architecture concept',
  heroCta: 'Explore the Concept',
  secondaryCta: 'Discuss Your Video App',
  theme: 'product',
  image: '/images/portfolio/zoom-app-clone-development/hero-section.webp',
  imageAlt: 'Video conferencing platform interface mockup',
  overview: {
    title: 'One meeting link, from invitation to wrap-up',
    paragraphs: ['The concept pairs browser-based guest access with a workspace where organizers can schedule meetings, manage participants, and share follow-up materials.'],
    facts: [{ label: 'Platforms', value: 'Web and mobile' }, { label: 'Scope', value: 'Meetings and collaboration' }, { label: 'Status', value: 'Design concept' }],
  },
  challenge: {
    title: 'Make joining easy and hosting predictable',
    paragraphs: ['Guests may join from a phone, a managed work laptop, or a weak connection. Hosts need tools to manage disruptions while keeping the conversation moving.'],
    bullets: ['Support guest access without a mandatory download.', 'Give hosts control over access, screen sharing, and recording.', 'Keep audio usable when the connection degrades.'],
  },
  solution: {
    title: 'Give participants the right controls at each step',
    paragraphs: ['A pre-call lobby provides device checks and a waiting room. A compact toolbar keeps audio, video, chat, and screen sharing within reach during the call.'],
    bullets: ['Offer an audio-only fallback.', 'Separate workspace administrators, meeting hosts, and guests.', 'Show recording notices and follow workspace retention settings.'],
  },
  features: [
    { icon: 'integration', title: 'Meeting links and scheduling', description: 'Start a call immediately or schedule it with a calendar invitation and a reusable agenda.' },
    { icon: 'shield', title: 'Waiting rooms and host controls', description: 'Admit guests, assign co-hosts, and control screen sharing and recording permissions.' },
    { icon: 'responsive', title: 'Screen sharing and chat', description: 'Share a window or screen and exchange links without leaving the meeting.' },
    { icon: 'performance', title: 'Adaptive audio and video', description: 'Use connection indicators and audio-only mode to keep calls usable on slower networks.' },
    { icon: 'accessibility', title: 'Captions and keyboard controls', description: 'Offer captions, labeled controls, and keyboard shortcuts for common actions.' },
    { icon: 'records', title: 'Recording and follow-up', description: 'Make recordings available to authorized participants according to workspace policy.' },
  ],
  experience: {
    title: 'A meeting interface that keeps the focus on the call',
    subtitle: 'Device checks, accessible controls, and clear status indicators',
    paragraphs: ['The layout prioritizes the active speaker and shared content. Attendees can see when they are muted, when a recording starts, and how to rejoin if their connection drops.'],
  },
  journey: [
    { title: 'Schedule or start', description: 'The host creates a link and decides who can join, present, or record.' },
    { title: 'Join and collaborate', description: 'Guests check their devices and use chat or screen sharing as permitted.' },
    { title: 'Wrap up', description: 'The host ends the call and shares approved follow-up materials.' },
  ],
  technology: {
    intro: 'The proposed architecture separates live media from accounts, scheduling, and meeting records.',
    groups: [
      { title: 'Real-time media', icon: 'performance', items: ['WebRTC', 'Selective forwarding unit (SFU)', 'STUN and TURN'] },
      { title: 'Application services', icon: 'api', items: ['React or Next.js', 'WebSocket signaling', 'PostgreSQL'] },
      { title: 'Administration', icon: 'security', items: ['Role-based access', 'Audit events', 'Configurable recording retention'] },
    ],
    closing: 'A pilot would validate browser compatibility, meeting capacity, and media quality before finalizing deployment.',
  },
  process: [
    { title: 'Define meeting scenarios', description: 'Agree on room sizes, guest access, supported devices, and recording requirements.' },
    { title: 'Prototype the call flow', description: 'Test joining, switching devices, screen sharing, and reconnecting.' },
    { title: 'Validate a pilot', description: 'Measure call quality, review permissions, and observe participants using real devices.' },
  ],
  results: {
    title: 'What a pilot would measure',
    paragraphs: ['This portfolio concept outlines a proposed implementation. A pilot would establish targets and identify usability issues before launch.'],
    bullets: ['Time from opening an invite to joining.', 'Audio continuity and reconnection on variable networks.', 'How easily hosts can manage guests and permissions.'],
  },
  highlights: [{ label: 'Guest access', value: 'Browser-based' }, { label: 'Media architecture', value: 'WebRTC' }, { label: 'Host controls', value: 'Role-based' }],
  faqs: [
    { q: 'Can guests join without installing an app?', a: 'The concept supports a compatible browser. Native apps can be added for mobile-specific capabilities.' },
    { q: 'Can the platform support webinars?', a: 'Webinars can be scoped as a separate mode with presenter roles, audience controls, and capacity targets.' },
    { q: 'Is this an official Zoom product?', a: 'This is an independent portfolio concept with its own interface and branding.' },
  ],
  finalCta: { title: 'Plan your video conferencing platform', description: 'Tell us about your audience, meeting sizes, and collaboration needs so we can help scope a first release.', button: 'Discuss Your Video App' },
  seo: { title: 'Zoom-Style Video Conferencing App Development', description: 'Explore a MyCloudPulse portfolio concept for a video conferencing platform with browser-based guest access, screen sharing, host controls, and WebRTC.' },
};
