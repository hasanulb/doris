import type { Metadata } from 'next'

import HomePage from './home-page-client'
import { getGoogleReviewsConfig } from '@/lib/google-reviews-server'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Page() {
  return <HomePage reviewsConfig={getGoogleReviewsConfig()} />
}
