import {
  dorisGooglePlaceId,
  dorisGoogleReviewsUrl,
  isGoogleUrl,
  type GoogleReview,
  type GoogleReviews,
  type GoogleReviewsConfig,
  type ReviewMode,
} from './google-reviews'
import { exchangeGoogleReviewsToken, getGoogleReviewsIdentity } from './google-reviews-auth'

const mapHosts = ['www.google.com', 'maps.google.com', 'maps.app.goo.gl', 'g.page']
const approvedWriteUrl = 'https://g.page/r/CW7QTIDlulMNEAE/review'
const avatarHosts = ['lh3.googleusercontent.com', 'lh4.googleusercontent.com', 'lh5.googleusercontent.com', 'lh6.googleusercontent.com']
const ratingFields = 'rating,userRatingCount,attributions.provider,attributions.providerUri'
const reviewFields = [
  ratingFields, 'reviews.rating', 'reviews.originalText', 'reviews.publishTime',
  'reviews.googleMapsUri', 'reviews.authorAttribution',
].join(',')

export function getGoogleReviewsConfig(env = process.env): GoogleReviewsConfig {
  const writeUrl = env.GOOGLE_WRITE_REVIEW_URL === approvedWriteUrl ? approvedWriteUrl : undefined
  return {
    enabled: env.VERCEL_ENV === 'production' && env.GOOGLE_REVIEWS_ENABLED === 'true' &&
      env.GOOGLE_PLACE_ID === dorisGooglePlaceId && !!writeUrl && !!getGoogleReviewsIdentity(env),
    reviewsUrl: env.GOOGLE_REVIEWS_URL === dorisGoogleReviewsUrl ? env.GOOGLE_REVIEWS_URL : dorisGoogleReviewsUrl,
    writeUrl,
  }
}

export async function isGoogleReviewsVisitorAllowed(check: () => Promise<{
  isHuman?: boolean
  isBot?: boolean
  isVerifiedBot?: boolean
  bypassed?: boolean
}>) {
  try {
    const result = await check()
    return result.isHuman === true && result.isBot === false &&
      result.isVerifiedBot !== true && result.bypassed !== true
  } catch {
    return false
  }
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? value as Record<string, unknown> : {}
}

function string(value: unknown) {
  return typeof value === 'string' && value.trim() ? value : undefined
}

function isRating(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 1 && value <= 5
}

export function parsePlace(value: unknown, mode: ReviewMode): GoogleReviews | null {
  const place = record(value)
  if (!isRating(place.rating) || typeof place.userRatingCount !== 'number' ||
    !Number.isSafeInteger(place.userRatingCount) || place.userRatingCount < 1) return null

  const reviews = mode === 'reviews' && Array.isArray(place.reviews) ?
    place.reviews.slice(0, 5).flatMap((item: unknown): GoogleReview[] => {
      const review = record(item)
      const original = record(review.originalText)
      const author = record(review.authorAttribution)
      const name = string(author.displayName)
      if (!isRating(review.rating) || !isGoogleUrl(review.googleMapsUri, mapHosts) || !name) return []
      const language = string(original.languageCode)
      const date = string(review.publishTime)
      return [{
        rating: review.rating,
        text: string(original.text),
        language: language && /^[a-z]{2,8}(?:-[a-z0-9]{1,8})*$/i.test(language) ? language : undefined,
        date: date && Number.isFinite(Date.parse(date)) ? date : undefined,
        source: review.googleMapsUri,
        author: {
          name,
          profile: isGoogleUrl(author.uri, mapHosts) ? author.uri : undefined,
          avatar: isGoogleUrl(author.photoUri, avatarHosts) ? author.photoUri : undefined,
        },
      }]
    }) : []
  const attributions = Array.isArray(place.attributions) ?
    place.attributions.flatMap((value: unknown) => {
      const item = record(value)
      const name = string(item.provider)
      const url = string(item.providerUri)
      return name ? [{ name, url: url && /^https:\/\//i.test(url) ? url : undefined }] : []
    }) : []
  return { rating: place.rating, count: place.userRatingCount, reviews, attributions }
}

type Dependencies = {
  env?: NodeJS.ProcessEnv
  oidcToken?: string | null
  reserve: () => Promise<boolean>
  fetcher?: typeof fetch
}

export async function loadGoogleReviews(mode: ReviewMode, {
  env = process.env,
  oidcToken,
  reserve,
  fetcher = fetch,
}: Dependencies): Promise<GoogleReviews | null> {
  const identity = getGoogleReviewsIdentity(env)
  if (!getGoogleReviewsConfig(env).enabled || !identity || !oidcToken ||
    !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(oidcToken) || oidcToken.length > 8192) return null
  try {
    if (!await reserve()) return null
    const signal = AbortSignal.timeout(4000)
    const token = await exchangeGoogleReviewsToken(identity, oidcToken, fetcher, signal)
    if (!token) return null
    const response = await fetcher(`https://places.googleapis.com/v1/places/${dorisGooglePlaceId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'X-Goog-User-Project': identity.project,
        'X-Goog-FieldMask': mode === 'rating' ? ratingFields : reviewFields,
      },
      cache: 'no-store',
      redirect: 'error',
      signal,
    })
    return response.ok ? parsePlace(await response.json(), mode) : null
  } catch {
    return null
  }
}
