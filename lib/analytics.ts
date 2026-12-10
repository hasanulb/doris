export const dorisGtmId = 'GTM-PNRXJQFT'
export const dorisGa4Id = 'G-Z42QVEPRXW'
export const analyticsOrigin = 'https://www.dorisglobal.com'

const referrers = new Map([
  ['www.google.com', { source: 'google', medium: 'organic' }],
  ['google.com', { source: 'google', medium: 'organic' }],
  ['www.google.co.in', { source: 'google', medium: 'organic' }],
  ['google.co.in', { source: 'google', medium: 'organic' }],
  ['www.google.co.uk', { source: 'google', medium: 'organic' }],
  ['google.co.uk', { source: 'google', medium: 'organic' }],
  ['gemini.google.com', { source: 'gemini', medium: 'referral' }],
  ['chatgpt.com', { source: 'chatgpt', medium: 'referral' }],
  ['www.chatgpt.com', { source: 'chatgpt', medium: 'referral' }],
  ['chat.openai.com', { source: 'chatgpt', medium: 'referral' }],
  ['claude.ai', { source: 'claude', medium: 'referral' }],
  ['www.claude.ai', { source: 'claude', medium: 'referral' }],
  ['claude.com', { source: 'claude', medium: 'referral' }],
  ['www.claude.com', { source: 'claude', medium: 'referral' }],
  ['facebook.com', { source: 'facebook', medium: 'social' }],
  ['www.facebook.com', { source: 'facebook', medium: 'social' }],
  ['m.facebook.com', { source: 'facebook', medium: 'social' }],
  ['l.facebook.com', { source: 'facebook', medium: 'social' }],
  ['lm.facebook.com', { source: 'facebook', medium: 'social' }],
  ['instagram.com', { source: 'instagram', medium: 'social' }],
  ['www.instagram.com', { source: 'instagram', medium: 'social' }],
  ['l.instagram.com', { source: 'instagram', medium: 'social' }],
  ['www.bing.com', { source: 'bing', medium: 'organic' }],
  ['bing.com', { source: 'bing', medium: 'organic' }],
  ['www.linkedin.com', { source: 'linkedin', medium: 'social' }],
  ['linkedin.com', { source: 'linkedin', medium: 'social' }],
  ['lnkd.in', { source: 'linkedin', medium: 'social' }],
  ['www.youtube.com', { source: 'youtube', medium: 'social' }],
  ['youtube.com', { source: 'youtube', medium: 'social' }],
  ['youtu.be', { source: 'youtube', medium: 'social' }],
  ['wa.me', { source: 'whatsapp', medium: 'referral' }],
  ['www.whatsapp.com', { source: 'whatsapp', medium: 'referral' }],
])

const campaignSources = new Set([
  ...Array.from(referrers.values(), ({ source }) => source),
  'newsletter',
  'dealer',
])
const campaignMedia = new Set(['organic', 'referral', 'social', 'paid_social', 'cpc', 'email', 'offline'])
const campaignNames = new Set(['geo-2027'])
const paidGoogleParameters = ['gclid', 'gbraid', 'wbraid', 'dclid']

function singleValue(params: URLSearchParams, key: string) {
  const [value, ...duplicates] = params.getAll(key)
  return value && duplicates.length === 0 ? value.toLowerCase() : undefined
}

export function getApprovedReferrer(referrer: string) {
  try {
    const url = new URL(referrer)
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.port) return

    const match = referrers.get(url.hostname)
    if (match) return { ...match, url: `${url.origin}/` }
  } catch {
    // Missing and invalid referrers carry no attribution.
  }
}

export function getLandingAttribution(search: string, referrer: string) {
  const params = new URLSearchParams(search)
  const rawSource = singleValue(params, 'utm_source')
  const source = rawSource === 'chatgpt.com' ? 'chatgpt' : rawSource
  const medium = singleValue(params, 'utm_medium')
  const campaign = singleValue(params, 'utm_campaign')
  const approvedReferrer = getApprovedReferrer(referrer)
  const hasGoogleClickId = paidGoogleParameters.some((key) => params.has(key))
  const referral = hasGoogleClickId && approvedReferrer?.source === 'google' ? undefined : approvedReferrer
  const approvedMedium = medium && campaignMedia.has(medium) ? medium : undefined
  // ChatGPT can provide its source without a medium when it links to a page.
  const taggedMedium = approvedMedium ?? (rawSource === 'chatgpt.com' && !params.has('utm_medium') ? 'referral' : undefined)
  const manual = source && campaignSources.has(source) && taggedMedium
    ? { source, medium: taggedMedium }
    : undefined

  return {
    doris_page_referrer: referral?.url ?? '',
    doris_campaign_source: manual?.source ?? referral?.source ?? '(direct)',
    doris_campaign_medium: manual?.medium ?? referral?.medium ?? '(none)',
    doris_campaign_name: manual && campaign && campaignNames.has(campaign) ? campaign : '(not set)',
  }
}
