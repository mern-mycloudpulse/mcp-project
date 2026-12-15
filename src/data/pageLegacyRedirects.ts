/**
 * Permanent redirects for retired marketing/case-study URLs that now have
 * similar content on newer canonical pages.
 */
export const pageLegacyRedirects: Array<{
  source: string;
  destination: string;
  permanent: true;
}> = [
  { source: '/get-quote', destination: '/contact', permanent: true },
  { source: '/get-quote/', destination: '/contact', permanent: true },
  { source: '/mobile-app-development', destination: '/application-development', permanent: true },
  { source: '/portfolio/food-delivery', destination: '/portfolio', permanent: true },
  { source: '/portfolio/taxi-booking', destination: '/portfolio', permanent: true },
  { source: '/portfolio/grocery-delivery', destination: '/portfolio', permanent: true },
  { source: '/banking-finance-solutions', destination: '/finance', permanent: true },
  { source: '/game-development-services', destination: '/mobile-game-app-development-services', permanent: true },
  { source: '/crm-development', destination: '/erp-software-development', permanent: true },
  { source: '/saas-development-company', destination: '/software-development', permanent: true },
  {
    source: '/case-study-short-video',
    destination: '/short-video-app-development',
    permanent: true,
  },
  {
    source: '/short-video-app',
    destination: '/short-video-app-development',
    permanent: true,
  },
  {
    source: '/ai-consulting-services',
    destination: '/ai-development',
    permanent: true,
  },
  {
    source: '/case-study-1radio-fm',
    destination: '/1rfm',
    permanent: true,
  },
  {
    source: '/zomato-app-clone-development',
    destination: '/food-delivery-app-development',
    permanent: true,
  },
  {
    source: '/telemedicine-software-development',
    destination: '/telemedicine-app-development',
    permanent: true,
  },
  {
    source: '/case-studies',
    destination: '/portfolio',
    permanent: true,
  },
  {
    source: '/on-demand-solutions',
    destination: '/on-demand-app-development',
    permanent: true,
  },
  {
    source: '/healthcare-it-solutions',
    destination: '/healthcare',
    permanent: true,
  },
];
