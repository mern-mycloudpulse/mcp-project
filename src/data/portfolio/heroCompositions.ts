/** Portfolio hero composition metadata — kept server-safe (no client component imports). */

export type HeroCompositionImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  role: 'main' | 'secondary' | 'primaryMobile' | 'secondaryMobile';
};

export const portfolioHeroCompositions: Record<string, { label: string; images: HeroCompositionImage[] }> = {
  veezpay: {
    label: 'VeezPay payment platform shown across web, dashboard, and mobile screens',
    images: [
      { src: '/images/portfolio/veezpay/hero-section.webp', alt: 'VeezPay digital payment platform for bills, subscriptions, and top-ups', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/veezpay/mobile-1.webp', alt: 'VeezPay mobile home screen for bills, transfers, and payments', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'bhagwant-university': {
    label: 'Bhagwant University ERP shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/bhagwant-university/hero-section.webp', alt: 'Bhagwant University digital platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/bhagwant-university/mobile-1.webp', alt: 'Bhagwant University mobile experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  boomflix: {
    label: 'BoomFlix entertainment platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/boomflix/hero-section.webp', alt: 'BoomFlix digital entertainment platform for content discovery and engagement on desktop', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/boomflix/mobile-1.webp', alt: 'BoomFlix digital entertainment platform for content discovery and engagement on mobile', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  caresyspro: {
    label: 'CareSysPro healthcare platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/caresyspro/hero-section.webp', alt: 'CareSysPro healthcare management platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/caresyspro/mobile-1.webp', alt: 'CareSysPro mobile application experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  payloop: {
    label: 'Payloop loyalty and cashback platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/payloop/hero-section.webp', alt: 'Payloop cashback and loyalty dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/payloop/mobile-1.webp', alt: 'Payloop mobile outlet discovery experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  tovride: {
    label: 'TovRide mobility platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/tovride/hero-section.webp', alt: 'TovRide connected ride and mobility platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/tovride/mobile-1.webp', alt: 'TovRide mobile active trip experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  supa: {
    label: 'Supa mobility and delivery platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/supa/hero-section.webp', alt: 'Supa mobility and delivery platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/supa/mobile-1.webp', alt: 'Supa mobile service marketplace', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  jcchaudary: {
    label: 'JCChaudary numerology platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/jcchaudary/hero-section.webp', alt: 'JCChaudary customized digital business solution', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/jcchaudary/mobile-1.webp', alt: 'JCChaudary mobile numerology insights experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  circo: {
    label: 'Circo social content platform shown across web, admin, and mobile screens',
    images: [
      { src: '/images/portfolio/circo/hero-section.webp', alt: 'Circo customized digital product', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/circo/mobile-1.webp', alt: 'Circo mobile creator experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  fitsphere: {
    label: 'FitSphere fitness platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/fitsphere/hero-section.webp', alt: 'FitSphere fitness management dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/fitsphere/mobile-1.webp', alt: 'FitSphere mobile activity and workout experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'penny-pilot': {
    label: 'PennyPilot personal finance platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/penny-pilot/hero-section.webp', alt: 'PennyPilot personal finance platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/penny-pilot/mobile-1.webp', alt: 'PennyPilot mobile spending overview', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  biftech: {
    label: 'Biftech business technology platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/biftech/hero-section.webp', alt: 'Biftech AI knowledge mapping platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/biftech/mobile-1.webp', alt: 'Biftech mobile experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  davypay: {
    label: 'DavyPay digital payments platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/davypay/hero-section.webp', alt: 'DavyPay digital payments platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/davypay/mobile-1.webp', alt: 'DavyPay mobile payments experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'med-harmony': {
    label: 'MedHarmony AI healthcare platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/med-harmony/hero-section.webp', alt: 'MedHarmony AI healthcare web workspace', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/med-harmony/mobile-1.webp', alt: 'MedHarmony mobile healthcare assistant', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  mediora: {
    label: 'Mediora digital healthcare platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/mediora/hero-section.webp', alt: 'Mediora medicine and lab testing web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/mediora/mobile-1.webp', alt: 'Mediora mobile healthcare experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  zagoduhealth: {
    label: 'Zagoduhealth telemedicine platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/zagoduhealth/hero-section.webp', alt: 'Zagoduhealth online telemedicine web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/zagoduhealth/mobile-1.webp', alt: 'Zagoduhealth mobile telemedicine experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  allyhealth: {
    label: 'Allyhealth digital healthcare platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/allyhealth/hero-section.webp', alt: 'Allyhealth healthcare platform web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/allyhealth/mobile-1.webp', alt: 'Allyhealth mobile healthcare experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  telemedicine: {
    label: 'Telemedicine healthcare platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/telemedicine/telemedicine-hero-website.webp', alt: 'Telemedicine appointments and doctor discovery web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/telemedicine/telemedicine-hero-mobile.webp', alt: 'Telemedicine mobile consultation experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'parth-remedies': {
    label: 'Parth Remedies medicine commerce platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/parth-remedies/hero-section.webp', alt: 'Parth Remedies medicine shopping web storefront', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/parth-remedies/mobile-1.webp', alt: 'Parth Remedies mobile medicine shopping experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  flixv: {
    label: 'FlixV entertainment platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/flixv/hero-section.webp', alt: 'FlixV OTT content and audience dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/flixv/mobile-1.webp', alt: 'FlixV mobile streaming experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'clip-vibe': {
    label: 'ClipVibe short-drama platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/clip-vibe/hero-section.webp', alt: 'ClipVibe short-drama analytics dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/clip-vibe/mobile-1.webp', alt: 'ClipVibe mobile short-drama viewing experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'ebba-tube': {
    label: 'EbbaTube video platform shown across website and mobile screens',
    images: [
      { src: '/images/portfolio/ebba-tube/ebba-tube-hero-website.webp', alt: 'EbbaTube video platform web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/ebba-tube/ebba-tube-hero-mobile.webp', alt: 'EbbaTube mobile video experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  tanaabaana: {
    label: 'Tanaa Baana audio storytelling platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/tanaabaana/tanaabaana-hero-website.webp', alt: 'Tanaa Baana audio story web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/tanaabaana/tanaabaana-hero-mobile.webp', alt: 'Tanaa Baana mobile audio story experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'pod-loom': {
    label: 'PodLoom podcast platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/pod-loom/pod-loom-hero-website.webp', alt: 'PodLoom podcast library web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/pod-loom/pod-loom-hero-mobile.webp', alt: 'PodLoom mobile podcast library experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  tuneora: {
    label: 'Tuneora music platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/tuneora/tuneora-hero-website.webp', alt: 'Tuneora music library web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/tuneora/tuneora-hero-mobile.webp', alt: 'Tuneora mobile music streaming experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  ebook: {
    label: 'eBook digital publishing platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/ebook/hero-section.webp', alt: 'eBook rental and purchase web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/ebook/mobile-1.webp', alt: 'eBook mobile reading and discovery experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  wakaride: {
    label: 'WakaRide transportation platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/wakaride/hero-section.webp', alt: 'WakaRide digital ride-hailing platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/wakaride/mobile-1.webp', alt: 'WakaRide mobile ride booking experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'ship-nexa': {
    label: 'ShipNexa logistics platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/ship-nexa/hero-section.webp', alt: 'ShipNexa courier and shipment management platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/ship-nexa/mobile-1.webp', alt: 'ShipNexa mobile shipment tracking experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'edu-vanta': {
    label: 'EduVanta learning platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/edu-vanta/hero-section.webp', alt: 'EduVanta learner dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/edu-vanta/mobile-1.webp', alt: 'EduVanta mobile learning experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'nipun-path': {
    label: 'NipunPath skill-learning platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/nipun-path/hero-section.webp', alt: 'NipunPath skill-learning platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/nipun-path/mobile-1.webp', alt: 'NipunPath mobile skill-learning experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  mycoach: {
    label: 'MyCoach fitness platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/mycoach/hero-section.webp', alt: 'MyCoach personal fitness web workspace', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/mycoach/mobile-1.webp', alt: 'MyCoach mobile workout experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'trip-nexa': {
    label: 'TripNexa travel platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/trip-nexa/hero-section.webp', alt: 'TripNexa travel booking dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/trip-nexa/mobile-1.webp', alt: 'TripNexa mobile travel booking experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  stayops: {
    label: 'StayOps hotel management platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/stayops/hero-section.webp', alt: 'StayOps hotel operations dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/stayops/mobile-1.webp', alt: 'StayOps mobile property management experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  dineora: {
    label: 'Dineora food marketplace shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/dineora/hero-section.webp', alt: 'Dineora multi-vendor food ordering platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/dineora/mobile-1.webp', alt: 'Dineora mobile food ordering experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  restrova: {
    label: 'Restrova restaurant management platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/restrova/hero-section.webp', alt: 'Restrova restaurant management and operations platform', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/restrova/mobile-1.webp', alt: 'Restrova mobile restaurant operations experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'dish-nexa': {
    label: 'DishNexa cloud kitchen platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/dish-nexa/hero-section.webp', alt: 'DishNexa online menu and ordering web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/dish-nexa/mobile-1.webp', alt: 'DishNexa mobile food ordering experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  laundexa: {
    label: 'Laundexa laundry service platform shown across web and mobile screens',
    images: [
      { src: '/images/portfolio/laundexa/hero-section.webp', alt: 'Laundexa laundry pickup booking web experience', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/laundexa/mobile-1.webp', alt: 'Laundexa mobile laundry booking experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'estate-pro': {
    label: 'EstatePro real estate platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/estate-pro/hero-section.webp', alt: 'EstatePro property discovery dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/estate-pro/mobile-1.webp', alt: 'EstatePro mobile property discovery experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  'erp-system': {
    label: 'ERP System shown across enterprise dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/erp-system/hero-section.webp', alt: 'ERP System enterprise operations dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/erp-system/mobile-1.webp', alt: 'ERP System mobile operations dashboard', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
  loanly: {
    label: 'Loanly digital lending platform shown across dashboard and mobile screens',
    images: [
      { src: '/images/portfolio/loanly/hero-section.webp', alt: 'Loanly lending administration dashboard', width: 626, height: 386, role: 'main' },
      { src: '/images/portfolio/loanly/mobile-1.webp', alt: 'Loanly mobile loan application experience', width: 198, height: 342, role: 'secondaryMobile' },
    ],
  },
};
