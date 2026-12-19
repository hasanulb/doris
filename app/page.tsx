import type { Metadata } from 'next'
import './geo030.css'
import './products/products.css'

import HomePage from './home-page-client'
import { getGoogleReviewsConfig } from '@/lib/google-reviews-server'
import { getHomeJsonLd, jsonLdScript } from '@/lib/product-structured-data'

export const metadata: Metadata = {
  // GEO-057 · C6. Keep in step with analyticsPages['/'] in app/layout.tsx.
  title: 'DORIS Water Tanks and Septic Tanks | Manjeri, Kerala',
  description:
    'DORIS makes 2 to 5-layer polyethylene water tanks from 500 L to 5,000 L and septic tanks in Manjeri, Kerala. Explore Easy Clean, Cool Tank, overhead and septic tanks.',
  alternates: { canonical: '/' },
}

export default async function Page({
  searchParams,
}: { searchParams: Promise<{ 'review-preview'?: string | string[] }> }) {
  const localSample = process.env.NODE_ENV === 'development' && process.env.DORIS_LOCAL_REVIEW_SAMPLE === 'true'
  const previewSample = process.env.VERCEL_ENV === 'preview' && (await searchParams)['review-preview'] === 'sample'
  const sampleReviews = localSample || previewSample
    ? (await import('@/lib/local-review-sample')).localReviewSample
    : undefined
  const reviewsConfig = getGoogleReviewsConfig()
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(getHomeJsonLd(reviewsConfig.reviewsUrl))} />
      <HomePage reviewsConfig={reviewsConfig} sampleReviews={sampleReviews} />
    </>
  )
}
