import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  Noto_Serif_Devanagari,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';
import { WEDDING_CONFIG } from '@/config/wedding';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: WEDDING_CONFIG.seo.title,
  description: WEDDING_CONFIG.seo.description,
  icons: {
    icon: '/icons/monogram.svg',
    apple: '/icons/monogram.svg',
  },
  openGraph: {
    type: 'website',
    title: WEDDING_CONFIG.seo.title,
    description: WEDDING_CONFIG.seo.description,
    images: [
      {
        url: WEDDING_CONFIG.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${WEDDING_CONFIG.couple.bride.fullName.en} & ${WEDDING_CONFIG.couple.groom.fullName.en} Wedding`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: WEDDING_CONFIG.seo.title,
    description: WEDDING_CONFIG.seo.description,
    images: [WEDDING_CONFIG.seo.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: '#5B1422',
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${playfair.variable} ${cormorant.variable} ${jakarta.variable} ${devanagari.variable}`}
    >
      <body
        className={
          locale === 'hi'
            ? 'font-hindi bg-ivory-100 text-espresso antialiased selection:bg-gold-200 selection:text-maroon-950'
            : 'font-sans bg-ivory-100 text-espresso antialiased selection:bg-gold-200 selection:text-maroon-950'
        }
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
