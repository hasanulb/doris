import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'

const compiled = process.env.GEO016_TEST_BUILD
const { getGoogleReviewsConfig, isGoogleReviewsVisitorAllowed, loadGoogleReviews, parsePlace } =
  (await import(pathToFileURL(join(compiled, 'google-reviews-server.js')).href)).default
const { reviewQuotaCommand, reserveGoogleReviewAttempt } =
  (await import(pathToFileURL(join(compiled, 'google-reviews-quota.js')).href)).default
const run = promisify(execFile)
const redis = (...args) => run('docker', ['exec', 'doris-geo016-redis-test', 'redis-cli', '--raw', ...args.map(String)])
  .then(({ stdout }) => stdout.trim())

const env = {
  VERCEL_ENV: 'production',
  GOOGLE_REVIEWS_ENABLED: 'true',
  GOOGLE_REVIEWS_WIF_PROVIDER: 'projects/411057803533/locations/global/workloadIdentityPools/doris-vercel/providers/vercel-production',
  GOOGLE_REVIEWS_SERVICE_ACCOUNT: 'doris-website-reviews@doris-website-reviews.iam.gserviceaccount.com',
  GOOGLE_REVIEWS_QUOTA_PROJECT: 'doris-website-reviews',
  GOOGLE_PLACE_ID: 'ChIJEXujjFc3pjsRbtBMgOW6Uw0',
  GOOGLE_WRITE_REVIEW_URL: 'https://g.page/r/CW7QTIDlulMNEAE/review',
}
const oidcToken = 'fixture.header.signature'
const place = {
  rating: 4.2,
  userRatingCount: 12,
  reviews: [
    {
      rating: 2,
      originalText: { text: 'പരിശോധനാ അവലോകനം', languageCode: 'ml' },
      googleMapsUri: 'https://www.google.com/maps/reviews/fixture-one',
      authorAttribution: { displayName: 'Test author one', uri: 'javascript:alert(1)' },
    },
    {
      rating: 5,
      originalText: { text: 'Synthetic test review', languageCode: 'en' },
      googleMapsUri: 'https://maps.google.com/maps/reviews/fixture-two',
      authorAttribution: { displayName: 'Test author two' },
    },
  ],
}

test('keeps original language, source order and mixed rating values', () => {
  const data = parsePlace(place, 'reviews')
  assert.deepEqual(data.reviews.map((review) => review.rating), [2, 5])
  assert.equal(data.reviews[0].text, place.reviews[0].originalText.text)
  assert.equal(data.reviews[0].language, 'ml')
  assert.equal(data.reviews[0].author.profile, undefined)
  assert.deepEqual(parsePlace(place, 'rating').reviews, [])
  assert.equal(parsePlace({ ...place, rating: 9 }, 'reviews'), null)
})

test('preview, development, disabled settings and invalid identity never reach the counter', async () => {
  const denyReserve = () => assert.fail('counter was called')
  for (const settings of [
    { ...env, VERCEL_ENV: 'preview' },
    { ...env, VERCEL_ENV: undefined },
    { ...env, GOOGLE_REVIEWS_ENABLED: 'false' },
    { ...env, GOOGLE_REVIEWS_WIF_PROVIDER: undefined },
    { ...env, GOOGLE_REVIEWS_QUOTA_PROJECT: 'another-project' },
    { ...env, VERCEL_ENV: 'development' },
    { ...env, GOOGLE_PLACE_ID: 'different-place' },
  ]) {
    assert.equal(await loadGoogleReviews('reviews', { env: settings, oidcToken, reserve: denyReserve }), null)
  }
  assert.equal(await loadGoogleReviews('reviews', { env, reserve: denyReserve }), null)
  assert.equal(await loadGoogleReviews('reviews', { env, oidcToken: 'invalid', reserve: denyReserve }), null)
  assert.equal(getGoogleReviewsConfig({ ...env, GOOGLE_WRITE_REVIEW_URL: 'https://example.com/' }).writeUrl, undefined)
})

test('quota exhaustion and counter outage fail closed before Google', async () => {
  for (const reserve of [async () => false, async () => { throw Error('offline') }]) {
    assert.equal(await loadGoogleReviews('reviews', { env, oidcToken, reserve, fetcher: () => assert.fail('unexpected fetch') }), null)
  }
  assert.equal(await reserveGoogleReviewAttempt({}), false)
  assert.equal(await reserveGoogleReviewAttempt({ GOOGLE_REVIEWS_REDIS_URL: 'https://example.com', GOOGLE_REVIEWS_REDIS_TOKEN: 'fixture' }), false)
})

function mockGoogle(calls, { rejectHost, status = 403 } = {}) {
  return async (url, request) => {
    const host = new URL(url).hostname
    calls.push(host)
    assert.equal(request.cache, 'no-store')
    assert.equal(request.redirect, 'error')
    if (host === rejectHost) return new Response(null, { status })
    if (host === 'sts.googleapis.com') {
      assert.equal(request.body.get('subject_token'), oidcToken)
      assert.equal(request.body.get('audience'), `//iam.googleapis.com/${env.GOOGLE_REVIEWS_WIF_PROVIDER}`)
      return Response.json({ access_token: 'fixture-federated-access' })
    }
    if (host === 'iamcredentials.googleapis.com') {
      assert.match(url, /doris-website-reviews\.iam\.gserviceaccount\.com:generateAccessToken$/)
      assert.equal(request.headers.Authorization, 'Bearer fixture-federated-access')
      assert.deepEqual(JSON.parse(request.body), {
        lifetime: '600s',
        scope: ['https://www.googleapis.com/auth/maps-platform.places.details'],
      })
      return Response.json({ accessToken: 'fixture-places-access' })
    }
    assert.match(url, /places\.googleapis\.com\/v1\/places\/ChIJEX/)
    assert.equal(request.headers.Authorization, 'Bearer fixture-places-access')
    assert.equal(request.headers['X-Goog-User-Project'], 'doris-website-reviews')
    assert.equal(request.headers['X-Goog-Api-Key'], undefined)
    calls.push(request.headers['X-Goog-FieldMask'])
    return Response.json(place)
  }
}

test('OIDC reserves first, exchanges tokens and uses the approved masks', async () => {
  for (const mode of ['rating', 'reviews']) {
    const calls = []
    const result = await loadGoogleReviews(mode, {
      env, oidcToken, reserve: async () => Boolean(calls.push('reserve')), fetcher: mockGoogle(calls),
    })
    assert.deepEqual(calls.slice(0, 4), ['reserve', 'sts.googleapis.com', 'iamcredentials.googleapis.com', 'places.googleapis.com'])
    assert.equal(calls[4].includes('reviews.'), mode === 'reviews')
    assert.equal(result?.rating, 4.2)
    assert.equal(result?.reviews.length, mode === 'reviews' ? 2 : 0)
  }
})

test('STS, IAM and Places errors fall back without retry', async () => {
  const hosts = ['sts.googleapis.com', 'iamcredentials.googleapis.com', 'places.googleapis.com']
  for (const [index, rejectHost] of hosts.entries()) {
    for (const status of [403, 429, 500]) {
      const calls = []
      assert.equal(await loadGoogleReviews('rating', {
        env, oidcToken, reserve: async () => true, fetcher: mockGoogle(calls, { rejectHost, status }),
      }), null)
      assert.deepEqual(calls, hosts.slice(0, index + 1))
    }
  }
})

test('bot protection allows a real visitor and fails closed on a bot, bypass or outage', async () => {
  const human = { isHuman: true, isBot: false, isVerifiedBot: false, bypassed: false }
  assert.equal(await isGoogleReviewsVisitorAllowed(async () => human), true)
  for (const classification of [
    { ...human, isBot: true },
    { ...human, isVerifiedBot: true },
    { ...human, bypassed: true },
    { isHuman: true },
  ]) {
    assert.equal(await isGoogleReviewsVisitorAllowed(async () => classification), false)
  }
  assert.equal(await isGoogleReviewsVisitorAllowed(async () => { throw Error('unavailable') }), false)
})

test('Redis atomically admits five concurrent requests and enforces the combined monthly limit', async () => {
  const date = new Date('2027-01-10T12:00:00Z')
  const command = reviewQuotaCommand(date, 900, 'unused')
  await redis('DEL', command[3], command[4], command[5])
  await redis('SET', command[3], 895)
  await redis('SET', command[5], '2027-01:895')
  const results = await Promise.all(Array.from({ length: 20 }, (_, i) => redis(...reviewQuotaCommand(date, 900, `attempt-${i}`))))
  assert.equal(results.filter((result) => result === '1').length, 5)
  assert.equal(await redis('GET', command[3]), '900')
  await redis('DEL', command[4])
  assert.equal(await redis(...reviewQuotaCommand(date, 900, 'after-minute')), '0')
  await redis('SET', command[3], 0)
  await redis('SET', command[5], '2027-01:0')
  const minuteResults = await Promise.all(Array.from({ length: 12 }, (_, i) => redis(...reviewQuotaCommand(date, 900, `rate-${i}`))))
  assert.equal(minuteResults.filter((result) => result === '1').length, 5)
  assert.equal(await redis('GET', command[3]), '5')
})

test('monthly counter rolls over at Pacific midnight while the rolling limit is shared', async () => {
  const before = reviewQuotaCommand(new Date('2027-03-01T07:59:59Z'), 900, 'before')
  const after = reviewQuotaCommand(new Date('2027-03-01T08:00:00Z'), 900, 'after')
  assert.match(before[3], /2027-02$/)
  assert.match(after[3], /2027-03$/)
  assert.equal(before[4], after[4])
  await redis('DEL', before[3], after[3], before[4], before[5])
  await redis('SET', before[3], 900)
  await redis('SET', before[5], '2027-02:900')
  assert.equal(await redis(...before), '0')
  assert.equal(await redis(...after), '1')
  assert.equal(await redis('GET', after[3]), '1')
  assert.equal(await redis('GET', after[5]), '2027-03:1')
  assert.equal(await redis(...before), '0')
})

test('missing or inconsistent recovery state blocks attempts without resetting the month', async () => {
  const command = reviewQuotaCommand(new Date('2027-04-15T12:00:00Z'), 900, 'recovery')
  const month = command[3]
  const checkpoint = command[5]
  await redis('DEL', month, command[4], checkpoint)
  assert.equal(await redis(...command), '0')
  await redis('SET', checkpoint, '2027-04:2')
  assert.equal(await redis(...command), '0')
  await redis('SET', month, 1)
  assert.equal(await redis(...command), '0')
  await redis('SET', month, 2)
  assert.equal(await redis(...command), '1')
  assert.equal(await redis('GET', month), '3')
  assert.equal(await redis('GET', checkpoint), '2027-04:3')
})
