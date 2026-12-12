import React from 'react'
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { PwaInstall } from '@/components/portfolio/pwa-install'
import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-instrument-serif',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

const siteUrl = 'https://kushalswork.space'
const siteTitle = 'Kushal Mondal | Backend & Systems Developer'
const siteDescription =
  'Backend and systems engineering portfolio for Kushal Mondal — Go, TypeScript, NestJS, PostgreSQL, Redis, Kafka, containerized Linux workflows, and selected builds.'

export const viewport: Viewport = {
  themeColor: '#0c0d10',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Kushal Mondal',
  },
  description: siteDescription,
  applicationName: 'kushalswork.space',
  keywords: [
    'Kushal Mondal',
    'kushalswork.space',
    'Backend Developer',
    'Systems Engineer',
    'Go',
    'TypeScript',
    'NestJS',
    'Next.js',
    'PostgreSQL',
    'Redis',
    'Kafka',
    'Docker',
    'Podman',
    'Linux',
  ],
  authors: [{ name: 'Kushal Mondal', url: siteUrl }],
  creator: 'Kushal Mondal',
  publisher: 'Kushal Mondal',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'kushalswork.space',
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kushal Mondal — Backend & Systems Developer at kushalswork.space',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'kushalswork',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body
        className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
        <PwaInstall />
        <Analytics />
      </body>
    </html>
  )
}
