import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { SiteHeader } from '@/components/SiteHeader';
import { Footer } from '@/components/Footer';
import { ClearStaleServiceWorkers } from '@/components/ClearStaleServiceWorkers';
import { ContactModalProvider } from '@/components/ContactModalProvider';
import { CookieBanner } from '@/components/CookieBanner';
import { ChatWidgets } from '@/components/ChatWidgets';
import { PromoFloat } from '@/components/PromoFloat';
import { ScrollReveal } from '@/components/ScrollReveal';
import { JsonLd } from '@/seo/JsonLd';
import { organizationJsonLd } from '@/seo/schemas';
import { SITE_NAME, SITE_URL } from '@/data/company';
import { homePage } from '@/data/homePage';
import '@/styles/global.scss';
import '@/styles/promo-float.scss';

const inter = Inter({ subsets: ['latin'], display: 'swap' });
const { seo } = homePage;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: seo.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: seo.description,
  keywords: [...seo.keywords],
  authors: seo.authors.map((name) => ({ name })),
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#c7ecff',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Keep this site-wide snippet in the root head. every chatboat don't change this tag at any cost before confirmation*/}
        <script async src="https://www.googletagmanager.com/gtm.js?id=G-SW984TWLVB" />
        <script dangerouslySetInnerHTML={{
          __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
` }} />
        {/* Keep analytics storage denied until the visitor opts in. */}
        <script
          id="google-analytics-bootstrap"
          dangerouslySetInnerHTML={{ __html: `
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
          ` }}
        />
        {/* Cheap hints for contact-form geo/flags (fetched after idle, not on critical path). */}
        <link rel="dns-prefetch" href="https://get.geojs.io" />
        <link rel="dns-prefetch" href="https://flagcdn.com" />
        {/* Without JS, entrance animations never run; show their server-rendered start state. */}
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <ContactModalProvider>
          <ClearStaleServiceWorkers />
          <ScrollReveal />
          <JsonLd data={organizationJsonLd()} />
          <div className="site">
            <SiteHeader />
            <main>{children}</main>
            <Footer />
          </div>
          <CookieBanner />
          <PromoFloat />
          <ChatWidgets />
        </ContactModalProvider>
      </body>
    </html>
  );
}
