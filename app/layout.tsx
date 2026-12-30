import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans, Sora } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import SmoothScroll from '@/components/SmoothScroll';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import AnalyticsManager from '@/components/AnalyticsManager';
import JsonLd from '@/components/JsonLd';
import {
  buildOrganizationSchema,
  buildProfessionalServiceSchema,
  buildWebSiteSchema,
} from '@/lib/schema';
import { absoluteUrl, SITE } from '@/lib/site';

const sora = Sora({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-sora',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl('/')),
  title: {
    default: SITE.defaultTitle,
    template: '%s | Digikrishi',
  },
  description: SITE.defaultDescription,
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    url: absoluteUrl('/'),
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
  },
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#092D25] text-[#F5F7EF] antialiased selection:bg-[#C6F36B] selection:text-[#092D25]"
      >
        <JsonLd
          data={[
            buildOrganizationSchema(),
            buildProfessionalServiceSchema(),
            buildWebSiteSchema(),
          ]}
        />
        <Preloader />
        <SmoothScroll />
        <Navbar />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <AnalyticsManager />
      </body>
    </html>
  );
}
