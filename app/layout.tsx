import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import StructuredData from '@/components/StructuredData'
import { LanguageProvider } from '@/contexts/LanguageContext'
import LanguageMetadata from '@/components/LanguageMetadata'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

// Multilingual metadata - default to English, updated dynamically by LanguageMetadata component
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://destinystar.com'),
  title: {
    default: 'DestinyStar - Modern Web Development Agency | Transform Your Digital Presence',
    template: '%s | DestinyStar'
  },
  description:
    'Transform your digital presence with cutting-edge web solutions. Expert web development services tailored to your business needs. We build modern, responsive websites and web applications that drive results.',
  keywords: [
    'web development',
    'web design',
    'web development agency',
    'next.js development',
    'react development',
    'modern websites',
    'responsive web design',
    'e-commerce development',
    'custom web applications',
    'digital transformation',
    'web design services',
    'professional web development',
    'creative web studio',
    'business website development',
    'SEO optimized websites'
  ],
  authors: [{ name: 'DestinyStar' }],
  creator: 'DestinyStar',
  publisher: 'DestinyStar',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/Destiny Star Global Logo.svg', type: 'image/svg+xml' },
      { url: '/Destiny Star Global Logo.png', type: 'image/png' }
    ],
    apple: '/Destiny Star Global Logo.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['fr_FR', 'de_DE', 'es_ES', 'it_IT', 'pt_PT'],
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://destinystar.com',
    siteName: 'DestinyStar',
    title: 'DestinyStar - Modern Web Development Agency | Transform Your Digital Presence',
    description: 'Transform your digital presence with cutting-edge web solutions. Expert web development services tailored to your business needs.',
    images: [
      {
        url: '/Destiny Star Global Logo.png',
        width: 1200,
        height: 630,
        alt: 'DestinyStar Logo',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DestinyStar - Modern Web Development Agency',
    description: 'Transform your digital presence with cutting-edge web solutions. Expert web development services.',
    images: ['/Destiny Star Global Logo.png'],
    creator: '@destinystar',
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
  alternates: {
    languages: {
      'en': '/',
      'fr': '/?lang=fr',
      'de': '/?lang=de',
      'es': '/?lang=es',
      'it': '/?lang=it',
      'pt': '/?lang=pt',
    },
  },
  verification: {
    // Add your Google Search Console verification code here
    // google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.className} bg-black text-white antialiased selection:bg-primary-500/40 selection:text-white`}
      >
        <StructuredData />
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_#1f2937_0,_#020617_35%,_#000_100%)]" />
        <div className="pointer-events-none fixed inset-0 -z-10 opacity-40 mix-blend-screen">
          <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary-600/40 blur-3xl" />
          <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-secondary-600/40 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-blue-500/30 blur-3xl" />
        </div>
        <LanguageProvider>
          <LanguageMetadata />
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}


