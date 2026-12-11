/** Full content for /life-at-mycloudpulse */

const IMG = '/images/life-at-mycloudpulse';
const foundationDay2025Image = `${IMG}/2025/foundation-day.webp`;

export function lifeAlbumPath({ year, album }: { year: number; album: string }) {
  return `/life-at-mycloudpulse/${year}/${album}`;
}

export const lifeAtPage = {
  seoTitle: 'Life @ MyCloudPulse | Company Culture & Events',
  seoDescription:
    'Discover the vibrant culture at MyCloudPulse! Explore team events, celebrations, and behind-the-scenes moments that make our workplace inspiring, fun, and full of life.',
  navLabel: 'Life @ MyCloudPulse',
  slug: 'life-at-mycloudpulse',

  hero: {
    eyebrow: 'Life at MyCloudPulse',
    title: 'Celebrations, trips, and the people behind the work',
    lead: 'Team celebrations, trips, and behind-the-scenes moments that make the workplace feel alive.',
    ctaPrimary: { label: 'See the moments', href: '#moments' },
    ctaSecondary: { label: 'Join Our Team', href: '/career' },
    image: `${IMG}/hero.webp`,
  },

  events: {
    eyebrow: 'Moments',
    title: 'Celebrations, trips, and team spirit',
    lead: 'From festivals to foundation day and weekend getaways—here’s a look at life inside MyCloudPulse.',
    items: [
      { title: 'Foundation Day 2026', year: 2026, album: 'foundation-2026', image: `${IMG}/2026/foundation-2026.webp` },
      { title: 'Holi Celebration 2026', year: 2026, album: 'holi', image: `${IMG}/2026/holi.webp` },
      { title: "Women's Day Celebration 2026", year: 2026, album: 'womens-day', image: `${IMG}/2026/womens-day.webp` },
      { title: 'Rewa Trip 2026', year: 2026, album: 'rewa-trip', image: `${IMG}/2026/rewa-trip.webp` },
      { title: 'Pushkar Trip 2026', year: 2026, album: 'pushkar-trip', image: `${IMG}/2026/pushkar-trip.webp` },
      { title: 'Halloween Celebration 2025', year: 2025, album: 'halloween', image: `${IMG}/2025/halloween.webp` },
      { title: 'Christmas Celebration 2025', year: 2025, album: 'christmas', image: `${IMG}/2025/christmas.webp` },
      { title: 'Diwali Celebration 2025', year: 2025, album: 'diwali', image: `${IMG}/2025/diwali.webp` },
      { title: 'Ganesh Chaturthi 2025', year: 2025, album: 'ganesh-chaturthi', image: `${IMG}/2025/ganesh.webp` },
      { title: 'Foundation Day 2025', year: 2025, album: 'foundation-day', image: foundationDay2025Image },
      { title: "Women's Day Celebration 2025", year: 2025, album: 'womens-day', image: `${IMG}/2025/womens-day.webp` },
      { title: 'New Year Celebration 2025', year: 2025, album: 'new-year', image: `${IMG}/2025/new-year.webp` },
      { title: 'Holi Celebration 2025', year: 2025, album: 'holi', image: `${IMG}/2025/holi.webp` },
      { title: "Men's Day Celebration 2024", year: 2024, album: 'mens-day', image: `${IMG}/2024/mens-day.webp` },
      { title: 'Christmas Celebration 2024', year: 2024, album: 'christmas', image: `${IMG}/2024/christmas.webp` },
      { title: 'Ganesh Chaturthi Celebration 2024', year: 2024, album: 'ganesh-chaturthi', image: `${IMG}/2024/ganesh.webp` },
      { title: 'Diwali Celebration 2024', year: 2024, album: 'diwali', image: `${IMG}/2024/diwali.webp` },
      { title: 'Sariska Trip 2024', year: 2024, album: 'sariska-trip', image: `${IMG}/2024/sariska.webp` },
    ],
  },

  cta: {
    title: "Let's build a masterpiece together",
    text: 'Reach out and we will get in touch within 24 hours.',
    image: foundationDay2025Image,
  },
};
