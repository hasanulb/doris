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
  // GEO-045: business directory listings.
  ['justdial.com', { source: 'justdial', medium: 'referral' }],
  ['www.justdial.com', { source: 'justdial', medium: 'referral' }],
  ['indiamart.com', { source: 'indiamart', medium: 'referral' }],
  ['www.indiamart.com', { source: 'indiamart', medium: 'referral' }],
  ['m.indiamart.com', { source: 'indiamart', medium: 'referral' }],
  ['dir.indiamart.com', { source: 'indiamart', medium: 'referral' }],
  ['maps.apple.com', { source: 'apple_maps', medium: 'referral' }],
])

const campaignSources = new Set([
  ...Array.from(referrers.values(), ({ source }) => source),
  'newsletter',
  'dealer',
])
const campaignMedia = new Set(['organic', 'referral', 'social', 'paid_social', 'cpc', 'email', 'offline'])
const campaignNames = new Set(['geo-2027', 'gbp'])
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

// GEO-037: contact clicks carry only these fixed values. Anything else drops the whole event,
// so no name, phone number, town, message, link, link text or URL can reach the dataLayer.
export const contactMethods = [
  'whatsapp_form',
  'whatsapp_chat',
  'phone',
  'email',
  'enquiry_link',
  'google_reviews',
  'google_write_review',
  // GEO-044: buttons for a dealer shown on a district page. Never the dealer's name, number or Maps URL.
  'dealer_phone',
  'dealer_directions',
] as const
export const contactPlacements = [
  'header',
  'floating',
  'about',
  'contact_form',
  'product_hero',
  'product_cta',
  'products_cta',
  'reviews',
  'footer',
  'guide_cta',
  'district_cta',
  'district_dealer',
] as const
export const enquiryDistricts = [
  'malappuram',
  'kozhikode',
  'kannur',
  'kasaragod',
  'other_kerala',
  'outside_kerala',
] as const

export type ContactMethod = (typeof contactMethods)[number]
export type ContactPlacement = (typeof contactPlacements)[number]
export type EnquiryDistrict = (typeof enquiryDistricts)[number]

function isListed<T extends string>(list: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && (list as readonly string[]).includes(value)
}

export function isEnquiryDistrict(value: unknown): value is EnquiryDistrict {
  return isListed(enquiryDistricts, value)
}

export function getContactEventPayload(
  { method, placement, district }: { method?: unknown, placement?: unknown, district?: unknown },
  pathname: string,
  productSlugs: readonly string[],
  guideSlugs: readonly string[] = [],
  districtSlugs: readonly string[] = [],
) {
  if (!isListed(contactMethods, method) || !isListed(contactPlacements, placement)) return null

  // Only pages that get a doris_page_view, so GTM's page context always matches the event.
  let pageType: 'home' | 'products' | 'product' | 'guide' | 'district'
  let product = '(none)'
  if (pathname === '/') pageType = 'home'
  else if (pathname === '/products') pageType = 'products'
  // GEO-067: the septic tanks category page reports the product-list page type, so GTM needs no change.
  else if (pathname === '/septic-tanks') pageType = 'products'
  // GEO-072: so does the Kerala page. It is not a district and sends no district value.
  else if (pathname === '/water-tanks/kerala') pageType = 'products'
  else if (pathname.startsWith('/guides/')) {
    // GEO-046: guide pages carry no product.
    if (!guideSlugs.includes(pathname.slice('/guides/'.length))) return null
    pageType = 'guide'
  } else if (pathname.startsWith('/water-tanks/')) {
    // GEO-044: district pages carry no product.
    if (!districtSlugs.includes(pathname.slice('/water-tanks/'.length))) return null
    pageType = 'district'
  } else {
    // GEO-048: the Malayalam product pages (/ml/products/<slug>) report the same page type and product.
    const productPath = pathname.startsWith('/ml/products/') ? pathname.slice('/ml'.length) : pathname
    const slug = productPath.startsWith('/products/') ? productPath.slice('/products/'.length) : undefined
    if (!slug || !productSlugs.includes(slug)) return null
    pageType = 'product'
    product = slug
  }

  let enquiryDistrict = '(not set)'
  if (method === 'whatsapp_form') {
    if (!isEnquiryDistrict(district)) return null
    enquiryDistrict = district
  }

  return {
    event: 'doris_contact_click',
    doris_contact_method: method,
    doris_contact_placement: placement,
    doris_page_type: pageType,
    doris_product: product,
    doris_enquiry_district: enquiryDistrict,
  }
}
