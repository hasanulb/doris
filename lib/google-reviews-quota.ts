import { randomUUID } from 'node:crypto'

const billingMonth = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: '2-digit',
})

export const reserveGoogleReviewAttemptScript = `
local checkpoint = redis.call('GET', KEYS[3])
if not checkpoint then return 0 end
local activeMonth, savedCount = string.match(checkpoint, '^(%d%d%d%d%-%d%d):(%d+)$')
local requestedMonth = ARGV[3]
if not activeMonth or activeMonth > requestedMonth then return 0 end
local currentCount = redis.call('GET', KEYS[1])
if activeMonth == requestedMonth then
  if not currentCount or tonumber(currentCount) ~= tonumber(savedCount) then return 0 end
elseif currentCount then
  return 0
end
local nowParts = redis.call('TIME')
local now = tonumber(nowParts[1]) * 1000000 + tonumber(nowParts[2])
local monthCount = tonumber(currentCount or '0')
if monthCount >= tonumber(ARGV[1]) then return 0 end
redis.call('ZREMRANGEBYSCORE', KEYS[2], '-inf', now - 60000000)
if redis.call('ZCARD', KEYS[2]) >= 5 then return 0 end
local nextCount = redis.call('INCR', KEYS[1])
redis.call('EXPIRE', KEYS[1], 3456000)
redis.call('ZADD', KEYS[2], now, ARGV[2])
redis.call('EXPIRE', KEYS[2], 60)
redis.call('SET', KEYS[3], requestedMonth .. ':' .. nextCount)
return 1
`

export function reviewQuotaCommand(date: Date, limit: number, attemptId: string) {
  const parts = Object.fromEntries(billingMonth.formatToParts(date).map(({ type, value }) => [type, value]))
  const prefix = '{doris-geo016:places}'
  const month = `${parts.year}-${parts.month}`
  return [
    'EVAL', reserveGoogleReviewAttemptScript, 3,
    `${prefix}:month:${month}`, `${prefix}:minute`, `${prefix}:checkpoint:v1`,
    limit, attemptId, month,
  ]
}

export async function reserveGoogleReviewAttempt(
  env = process.env,
  now = new Date(),
  fetcher = fetch,
): Promise<boolean> {
  const url = env.GOOGLE_REVIEWS_REDIS_URL
  const token = env.GOOGLE_REVIEWS_REDIS_TOKEN
  const limit = Number(env.GOOGLE_REVIEWS_MONTHLY_LIMIT ?? '900')
  if (!url || !token || !Number.isInteger(limit) || limit < 1 || limit > 900) return false
  try {
    const target = new URL(url)
    if (target.protocol !== 'https:' || !target.hostname.endsWith('.upstash.io') ||
      target.username || target.password || target.port || target.pathname !== '/' ||
      target.search || target.hash) return false
    const response = await fetcher(target, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewQuotaCommand(now, limit, randomUUID())),
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(1200),
    })
    if (!response.ok) return false
    const result = await response.json()
    return result?.result === 1 && !result.error
  } catch {
    return false
  }
}
