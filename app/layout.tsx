import { BotIdClient } from 'botid/client'
import type { Metadata } from 'next'
import './globals.css'

import { AnalyticsConsent } from '@/components/analytics-consent'
import { CallFloat } from '@/components/call-float'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { dorisGtmId } from '@/lib/analytics'
import { getGoogleReviewsConfig } from '@/lib/google-reviews-server'
import { districts } from '@/lib/districts'
import { keralaHub } from '@/lib/kerala-hub'
import { septicHub } from '@/lib/septic-tanks'
import { guides } from '@/lib/guides'
import { products } from '@/lib/products'
import { mlProducts } from '@/lib/products-ml'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.dorisglobal.com'),
  title: 'DORIS | Water Storage Tanks',
  description:
    'DORIS makes multi-layer polyethylene water tanks and septic tanks in Manjeri, Kerala. Compare sizes, wall layers, dimensions and material details.',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const gtmId = process.env.DORIS_GTM_ID === dorisGtmId ? dorisGtmId : undefined
  const vercelAnalytics = process.env.NODE_ENV === 'production'
  const analyticsPages = {
    // GEO-057 · C6: the page titles of app/page.tsx and app/products/page.tsx.
    '/': 'DORIS Water Tanks and Septic Tanks | Manjeri, Kerala',
    '/products': 'Water Tanks, 500 L to 5,000 L, and Septic Tanks | DORIS',
    '/septic-tanks': septicHub.metaTitle, // GEO-067
    '/water-tanks/kerala': keralaHub.metaTitle, // GEO-072
    ...Object.fromEntries(products.map(({ slug, name }) => [`/products/${slug}`, name])),
    ...Object.fromEntries(mlProducts.map(({ slug, pageTitle }) => [`/ml/products/${slug}`, pageTitle])),
    ...Object.fromEntries(guides.map(({ slug, metaTitle }) => [`/guides/${slug}`, metaTitle])),
    ...Object.fromEntries(districts.map(({ slug, metaTitle }) => [`/water-tanks/${slug}`, metaTitle])),
  }
  const productSlugs = products.map(({ slug }) => slug)
  const guideSlugs = guides.map(({ slug }) => slug)
  const districtSlugs = districts.map(({ slug }) => slug)

  return (
    <html lang="en">
      {getGoogleReviewsConfig().enabled && (
        <head><BotIdClient protect={[{ path: '/api/google-reviews', method: 'POST' }]} /></head>
      )}
      <body className="font-sans antialiased">
        {children}
        <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 flex flex-col items-end gap-3">
          <CallFloat />
          <WhatsAppFloat />
        </div>
        {(gtmId || vercelAnalytics) && (
          <AnalyticsConsent
            gtmId={gtmId}
            pages={analyticsPages}
            productSlugs={productSlugs}
            guideSlugs={guideSlugs}
            districtSlugs={districtSlugs}
            vercelAnalytics={vercelAnalytics}
          />
        )}
      </body>
    </html>
  )
}
