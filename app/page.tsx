import type { Metadata } from 'next'
import './geo030.css'

import HomePage from './home-page-client'
import { getGoogleReviewsConfig } from '@/lib/google-reviews-server'

export const metadata: Metadata = {
  description: 'DORIS water storage tanks. Explore the DORIS range, including Easy Clean, overhead water tanks and septic tanks.',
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
  return <HomePage reviewsConfig={getGoogleReviewsConfig()} sampleReviews={sampleReviews} />
}
