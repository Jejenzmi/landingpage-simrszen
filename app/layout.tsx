import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://simrszen.id'),
  title: {
    default: 'SIMRSZEN | Sistem Informasi Manajemen Rumah Sakit Terintegrasi',
    template: '%s | SIMRSZEN',
  },
  description:
    'SIMRSZEN adalah solusi Sistem Informasi Manajemen Rumah Sakit (SIMRS) terintegrasi dari PT Zen Multimedia Indonesia. Mengoptimalkan operasional, meningkatkan efisiensi, dan memberikan pelayanan kesehatan terbaik. Dipercaya oleh 500+ rumah sakit di Indonesia.',
  keywords: [
    'SIMRS',
    'Sistem Informasi Manajemen Rumah Sakit',
    'SIMRSZEN',
    'software rumah sakit',
    'rekam medis elektronik',
    'EMR',
    'hospital management system',
    'BPJS integration',
    'farmasi digital',
    'laboratorium digital',
    'radiologi PACS',
    'billing rumah sakit',
    'PT Zen Multimedia Indonesia',
  ],
  authors: [{ name: 'PT Zen Multimedia Indonesia' }],
  creator: 'PT Zen Multimedia Indonesia',
  publisher: 'PT Zen Multimedia Indonesia',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://simrszen.id',
    siteName: 'SIMRSZEN',
    title: 'SIMRSZEN | Sistem Informasi Manajemen Rumah Sakit Terintegrasi',
    description:
      'Solusi SIMRS terintegrasi dari PT Zen Multimedia Indonesia untuk transformasi digital rumah sakit Anda. 500+ RS telah mempercayakan operasional mereka kepada kami.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'SIMRSZEN - Hospital Management System',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SIMRSZEN | Sistem Informasi Manajemen Rumah Sakit Terintegrasi',
    description:
      'Solusi SIMRS terintegrasi untuk transformasi digital rumah sakit Anda.',
    images: ['/og-image.svg'],
    creator: '@simrszen',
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
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#2563eb' },
    { media: '(prefers-color-scheme: dark)', color: '#1e40af' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} scroll-smooth`}>
      <head>
        {/* Favicon - Using SIMRSZEN Logo */}
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'PT Zen Multimedia Indonesia',
              url: 'https://simrszen.id',
              logo: 'https://simrszen.id/logo.png',
              description:
                'Sistem Informasi Manajemen Rumah Sakit terintegrasi untuk transformasi digital layanan kesehatan Indonesia.',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Jl. Taman Pahlawan No.166, Purwamekar',
                addressLocality: 'Purwakarta',
                addressRegion: 'Jawa Barat',
                postalCode: '41119',
                addressCountry: 'ID',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+62-851-2104-5798',
                contactType: 'customer service',
                areaServed: 'ID',
                availableLanguage: 'Indonesian',
              },
              email: ['info@simrszen.id', 'info@zenmultimedia.co.id'],
              sameAs: [
                'https://facebook.com/simrszen',
                'https://twitter.com/simrszen',
                'https://instagram.com/simrszen',
                'https://linkedin.com/company/simrszen',
              ],
            }),
          }}
        />

        {/* Structured Data - SoftwareApplication */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'SIMRSZEN',
              applicationCategory: 'HealthApplication',
              operatingSystem: 'Web, Cloud',
              description:
                'Sistem Informasi Manajemen Rumah Sakit terintegrasi dengan modul lengkap untuk manajemen pasien, farmasi, laboratorium, radiologi, dan keuangan.',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'IDR',
                description: 'Demo Gratis tersedia',
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '4.9',
                ratingCount: '500',
                bestRating: '5',
                worstRating: '1',
              },
              featureList: [
                'Manajemen Pasien',
                'Rekam Medis Elektronik',
                'Farmasi Terintegrasi',
                'Laboratorium Digital',
                'Radiologi PACS',
                'Billing & Klaim BPJS',
                'Manajemen Rawat Inap',
                'Analitik Real-time',
              ],
            }),
          }}
        />

        {/* Structured Data - WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'SIMRSZEN',
              url: 'https://simrszen.id',
              potentialAction: {
                '@type': 'SearchAction',
                target: 'https://simrszen.id/search?q={search_term_string}',
                'query-input': 'required name=search_term_string',
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
