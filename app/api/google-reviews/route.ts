import { reserveGoogleReviewAttempt } from '@/lib/google-reviews-quota'
import { loadGoogleReviews } from '@/lib/google-reviews-server'

export const runtime = 'nodejs'

const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' }

export async function POST(request: Request) {
  const url = new URL(request.url)
  const mode = url.searchParams.get('mode')
  if (request.headers.get('origin') !== 'https://www.dorisglobal.com' ||
    url.origin !== 'https://www.dorisglobal.com' ||
    request.headers.get('sec-fetch-site') !== 'same-origin') {
    return Response.json({ data: null }, { status: 403, headers })
  }
  if (mode !== 'rating' && mode !== 'reviews') {
    return Response.json({ data: null }, { status: 400, headers })
  }
  const data = await loadGoogleReviews(mode, {
    oidcToken: request.headers.get('x-vercel-oidc-token'),
    reserve: reserveGoogleReviewAttempt,
  })
  return Response.json({ data }, { headers })
}
