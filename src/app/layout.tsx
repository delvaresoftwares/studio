import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, Space_Grotesk, Syne } from 'next/font/google';
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from "@/components/theme-provider"
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name} — ${siteConfig.companyTagline}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords as unknown as string[],
  authors: [{ name: "Delvare" }, { name: "Alfas B" }],
  creator: "Delvare.in",
  applicationName: "Delvare",

  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },

  icons: {
    icon: siteConfig.icon,
    shortcut: siteConfig.icon,
    apple: siteConfig.icon,
  },

  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 500,
        height: 500,
        alt: 'Delvare — Software Development Company'
      }
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@delvare',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

import SmoothScroll from '@/components/smooth-scroll';
import LazyChatWidget from '@/components/lazy-chat-widget';
import VisitorTracker from '@/components/visitor-tracker';
import ScrollRestoration from '@/components/scroll-restoration';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Zoho PageSense: raw <script> (not next/script) so the exact snippet
            Zoho verifies is present in the initial HTML. */}
        <script src="https://cdn-in.pagesense.io/js/60101271388/9b9625445013439b9174d0e3cd35a6af.js" />
        {/* Without JavaScript, scroll-triggered Framer Motion elements keep
            their initial inline opacity:0 and the content is invisible. */}
        <noscript>
          <style>{`
            [style*="opacity:0"], [style*="opacity: 0"] { opacity: 1 !important; }
            [style*="translateY"], [style*="translate3d"] { transform: none !important; }
          `}</style>
        </noscript>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.GA4_MEASUREMENT_ID || 'G-BTCP5SPVD0'}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.GA4_MEASUREMENT_ID || 'G-BTCP5SPVD0'}', {
              send_page_view: true,
              anonymize_ip: true,
            });
          `}
        </Script>
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${syne.variable} font-body antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-xl focus:bg-primary-ink focus:px-5 focus:py-3 focus:text-sm focus:font-black focus:uppercase focus:tracking-widest focus:text-white focus:shadow-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          Skip to content
        </a>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          forcedTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SmoothScroll>
            <div id="main-content" tabIndex={-1} className="outline-none">
              {children}
            </div>
            <LazyChatWidget />
          </SmoothScroll>
          <VisitorTracker />
          <ScrollRestoration />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
