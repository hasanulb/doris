import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'
import { promisify } from 'node:util'

const compiled = process.env.GEO016_TEST_BUILD
const { getGoogleReviewsConfig, loadGoogleReviews, parsePlace } =
  (await import(pathToFileURL(join(compiled, 'google-reviews-server.js')).href)).default
const { reviewQuotaCommand, reserveGoogleReviewAttempt } =
  (await import(pathToFileURL(join(compiled, 'google-reviews-quota.js')).href)).default
const run = promisify(execFile)
const redis = (...args) => run('docker', ['exec', 'doris-geo016-redis-test', 'redis-cli', '--raw', ...args.map(String)])
  .then(({ stdout }) => stdout.trim())

const env = {
  VERCEL_ENV: 'production',
  GOOGLE_REVIEWS_ENABLED: 'true',
  GOOGLE_REVIEWS_AUTH: 'api-key',
  GOOGLE_PLACES_API_KEY: 'synthetic-test-key',
  GOOGLE_PLACE_ID: 'ChIJEXujjFc3pjsRbtBMgOW6Uw0',
  GOOGLE_WRITE_REVIEW_URL: 'https://g.page/r/test-fixture/review',
}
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

test('preview, disabled settings and an unapproved authentication mode never reach the counter', async () => {
  const denyReserve = () => assert.fail('counter was called')
  for (const settings of [
    { ...env, VERCEL_ENV: 'preview' },
    { ...env, VERCEL_ENV: undefined },
    { ...env, GOOGLE_REVIEWS_ENABLED: 'false' },
    { ...env, GOOGLE_REVIEWS_AUTH: undefined },
    { ...env, GOOGLE_PLACE_ID: 'different-place' },
  ]) {
    assert.equal(await loadGoogleReviews('reviews', { env: settings, reserve: denyReserve }), null)
  }
  assert.equal(getGoogleReviewsConfig({ ...env, GOOGLE_WRITE_REVIEW_URL: 'https://example.com/' }).writeUrl, undefined)
})

test('quota exhaustion and counter outage fail closed before Google', async () => {
  for (const reserve of [async () => false, async () => { throw Error('offline') }]) {
    assert.equal(await loadGoogleReviews('reviews', { env, reserve, fetcher: () => assert.fail('unexpected fetch') }), null)
  }
  assert.equal(await reserveGoogleReviewAttempt({}), false)
  assert.equal(await reserveGoogleReviewAttempt({ GOOGLE_REVIEWS_REDIS_URL: 'https://example.com', GOOGLE_REVIEWS_REDIS_TOKEN: 'fixture' }), false)
})

test('Google errors return fallback without retry and the summary mask excludes reviews', async () => {
  for (const status of [403, 429, 500]) {
    let calls = 0
    const result = await loadGoogleReviews('rating', {
      env,
      reserve: async () => true,
      fetcher: async (url, request) => {
        calls++
        assert.match(url, /places\.googleapis\.com\/v1\/places\/ChIJEX/)
        assert.doesNotMatch(request.headers['X-Goog-FieldMask'], /reviews/)
        assert.equal(request.cache, 'no-store')
        return new Response(null, { status })
      },
    })
    assert.equal(result, null)
    assert.equal(calls, 1)
  }
})

test('Redis atomically admits five concurrent requests and enforces the combined monthly limit', async () => {
  const date = new Date('2027-01-10T12:00:00Z')
  const command = reviewQuotaCommand(date, 900, 'unused')
  await redis('DEL', command[3], command[4])
  await redis('SET', command[3], 895)
  const results = await Promise.all(Array.from({ length: 20 }, (_, i) => redis(...reviewQuotaCommand(date, 900, `attempt-${i}`))))
  assert.equal(results.filter((result) => result === '1').length, 5)
  assert.equal(await redis('GET', command[3]), '900')
  await redis('DEL', command[4])
  assert.equal(await redis(...reviewQuotaCommand(date, 900, 'after-minute')), '0')
  await redis('DEL', command[3])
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
  await redis('DEL', before[3], after[3], before[4])
  await redis('SET', before[3], 900)
  assert.equal(await redis(...before), '0')
  assert.equal(await redis(...after), '1')
  assert.equal(await redis('GET', after[3]), '1')
})
