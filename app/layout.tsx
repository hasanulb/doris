import { BotIdClient } from 'botid/client'
import type { Metadata } from 'next'
import './globals.css'

import { AnalyticsConsent } from '@/components/analytics-consent'
import { CallFloat } from '@/components/call-float'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { dorisGtmId } from '@/lib/analytics'
import { getGoogleReviewsConfig } from '@/lib/google-reviews-server'
import { products } from '@/lib/products'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.dorisglobal.com'),
  title: 'DORIS | Water Storage Tanks',
  description:
    'DORIS water storage tanks. An ISO 9001:2015 company with a 10-year guarantee and DORIS Pure anti-microbial range.',
  generator: 'v0.app',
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
        url: '/icon.svg',
        type: 'image/svg+xml',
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
    '/': 'DORIS | Water Storage Tanks',
    '/products': 'Products | DORIS',
    ...Object.fromEntries(products.map(({ slug, name }) => [`/products/${slug}`, name])),
  }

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
            vercelAnalytics={vercelAnalytics}
          />
        )}
      </body>
    </html>
  )
}
