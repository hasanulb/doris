export const dorisGooglePlaceId = 'ChIJEXujjFc3pjsRbtBMgOW6Uw0'
export const dorisGoogleReviewsUrl = 'https://www.google.com/maps?cid=960316640422842478'

export type ReviewMode = 'rating' | 'reviews'

export type GoogleReview = {
  rating: number
  text?: string
  language?: string
  date?: string
  source: string
  author: { name?: string; profile?: string; avatar?: string }
}

export type GoogleReviews = {
  rating: number
  count: number
  reviews: GoogleReview[]
  attributions: Array<{ name: string; url?: string }>
}

export type GoogleReviewsConfig = {
  enabled: boolean
  reviewsUrl: string
  writeUrl?: string
}

export function isGoogleUrl(value: unknown, allowedHosts: readonly string[]): value is string {
  if (typeof value !== 'string') return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password && !url.port &&
      allowedHosts.includes(url.hostname)
  } catch {
    return false
  }
}
