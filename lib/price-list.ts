/**
 * GEO-051 · 0.3: DORIS factory prices, including GST, from 1 December 2026.
 * The only source is growth/GEO-051/GEO-051_price_table_final.md, approved by Management on 18 Dec 2026.
 * Every price on /guides/water-tank-price-list is generated from this file; change prices here only,
 * and only with Management's approval. tests/price-list.test.mjs checks the page against it.
 */

export const priceListEffectiveDate = '1 December 2026'

export type PremiumPriceRow = {
  litres: number
  /** 3 Layer, White or Yellow (same price). */
  threeLayerWhite: number
  twoLayerBlack: number
  twoLayerBlue: number
  twoLayerBrown: number
}

/** Premium overhead tanks. 5,000 L is made to order and matches the 5,000 L guide (Management, 18 Dec 2026). */
export const premiumPrices: PremiumPriceRow[] = [
  { litres: 500, threeLayerWhite: 4425, twoLayerBlack: 3481, twoLayerBlue: 3658, twoLayerBrown: 4591 },
  { litres: 750, threeLayerWhite: 6638, twoLayerBlack: 5222, twoLayerBlue: 5487, twoLayerBrown: 6447 },
  { litres: 1000, threeLayerWhite: 8850, twoLayerBlack: 6962, twoLayerBlue: 7316, twoLayerBrown: 8307 },
  { litres: 1500, threeLayerWhite: 13275, twoLayerBlack: 10443, twoLayerBlue: 10974, twoLayerBrown: 12215 },
  { litres: 2000, threeLayerWhite: 17700, twoLayerBlack: 13924, twoLayerBlue: 14632, twoLayerBrown: 15250 },
  { litres: 3000, threeLayerWhite: 26550, twoLayerBlack: 20886, twoLayerBlue: 21948, twoLayerBrown: 22467 },
  { litres: 5000, threeLayerWhite: 39500, twoLayerBlack: 34500, twoLayerBlue: 35500, twoLayerBrown: 35500 },
]

/** Capsule, 4 Layer Foam and Cool Tank: 1,000 L and 1,500 L only. */
export const otherTankPrices: { name: string; litres1000: number; litres1500: number }[] = [
  { name: 'Premium Capsule 3 Layer, White', litres1000: 11564, litres1500: 17346 },
  { name: 'Premium 4 Layer Foam (50 mm PUF), White', litres1000: 10000, litres1500: 16800 },
  { name: 'Cool Tank, 4 layer, White', litres1000: 10000, litres1500: 15000 },
]

/** Easy Clean 5 Layer, 1,000 L, White, with its stand. */
export const easyCleanPrices: { standHeight: string; price: number }[] = [
  { standHeight: '2.5 ft', price: 18700 },
  { standHeight: '4 ft', price: 20650 },
  { standHeight: '6 ft', price: 23000 },
]

/** Septic tanks, excluding installation and excavation. Flush ratings are from lib/products.ts. */
export const septicPrices: { model: string; dailyFlushes: string; price: number }[] = [
  { model: 'D Series D3', dailyFlushes: '15–20', price: 15800 },
  { model: 'D Series D2', dailyFlushes: '25–35', price: 18700 },
  { model: 'D Series D1', dailyFlushes: '35–45', price: 22300 },
  { model: 'UG Series UGS 1', dailyFlushes: '25–30', price: 17500 },
  { model: 'UG Series UGS 2', dailyFlushes: '35–45', price: 23500 },
  { model: 'UG Series UGS 3', dailyFlushes: '55–65', price: 27700 },
  { model: 'UG Series UGS 4', dailyFlushes: '70–80', price: 36500 },
]

/** Thousands separator, independent of the runtime's locale data. Below 1,00,000 Indian and
 * international grouping are the same, and every listed figure is below that. */
function grouped(value: number) {
  if (!Number.isInteger(value) || value < 0 || value >= 100000) throw new Error(`Unexpected figure ${value}`)
  return String(value).replace(/\B(?=(\d{3})+$)/, ',')
}

/** 39500 → '₹39,500'. */
export function rupees(price: number) {
  return `₹${grouped(price)}`
}

/** 1000 → '1,000 L'. */
export function litresLabel(litres: number) {
  return `${grouped(litres)} L`
}

/** GEO-058: one priced size or model on a product page. */
export type ProductPrice = { label: string; price: number }

const premiumColumns: Record<string, 'threeLayerWhite' | 'twoLayerBlack' | 'twoLayerBlue'> = {
  'overhead-water-tank': 'threeLayerWhite',
  'black-2-layer-tank': 'twoLayerBlack',
  'blue-2-layer-tank': 'twoLayerBlue',
}

const otherTankNames: Record<string, string> = {
  'capsule-tank': 'Premium Capsule 3 Layer, White',
  'four-layer-foam-tank': 'Premium 4 Layer Foam (50 mm PUF), White',
  'cool-tank': 'Cool Tank, 4 layer, White',
}

const septicSeries: Record<string, string> = {
  'septic-tank': 'D Series ',
  'septic-tank-ug-series': 'UG Series ',
}

/** GEO-058: the two product pages whose prices exclude installation and excavation. */
export const isSepticPriceSlug = (slug: string) => Object.prototype.hasOwnProperty.call(septicSeries, slug)

/** Own keys only, so names such as 'constructor' are not product slugs. */
const own = <T,>(table: Record<string, T>, slug: string) => (Object.prototype.hasOwnProperty.call(table, slug) ? table[slug] : undefined)

const septicRows = (slug: string) => septicPrices.filter(({ model }) => model.startsWith(septicSeries[slug]))

/** GEO-058: the priced sizes or models shown on a product page, in the order of the price list. */
export function productPrices(slug: string): ProductPrice[] {
  const column = own(premiumColumns, slug)
  if (column) return premiumPrices.map((row) => ({ label: litresLabel(row.litres), price: row[column] }))
  const otherName = own(otherTankNames, slug)
  const other = otherName ? otherTankPrices.find(({ name }) => name === otherName) : undefined
  if (other) {
    return [
      { label: litresLabel(1000), price: other.litres1000 },
      { label: litresLabel(1500), price: other.litres1500 },
    ]
  }
  if (slug === 'easy-clean-tank') return easyCleanPrices.map(({ standHeight, price }) => ({ label: `${standHeight} stand`, price }))
  if (isSepticPriceSlug(slug)) {
    return septicRows(slug).map(({ model, price }) => ({ label: model.slice(septicSeries[slug].length), price }))
  }
  return []
}

/** GEO-058: the lowest-priced size or model, used for the Offer in the product data. */
export function lowestProductPrice(slug: string): ProductPrice | undefined {
  return productPrices(slug).reduce<ProductPrice | undefined>((low, entry) => (!low || entry.price < low.price ? entry : low), undefined)
}

/** GEO-058: the price sentence on a product page, e.g. 'From ₹4,425 for 500 L to ₹39,500 for 5,000 L, including GST.' */
export function productPriceSentence(slug: string): string | undefined {
  const entries = productPrices(slug)
  if (!entries.length) return undefined
  if (own(otherTankNames, slug)) {
    return `${entries.map(({ label, price }) => `${rupees(price)} for ${label}`).join(' and ')}, including GST.`
  }
  const byPrice = [...entries].sort((a, b) => a.price - b.price)
  const low = byPrice[0]
  const high = byPrice[byPrice.length - 1]
  const describe = ({ label }: ProductPrice) => {
    if (slug === 'easy-clean-tank') return `with a ${label}`
    if (isSepticPriceSlug(slug)) {
      const row = septicRows(slug).find(({ model }) => model.endsWith(` ${label}`))
      return `for the ${label} (${row?.dailyFlushes} flushes a day)`
    }
    return `for ${label}`
  }
  return `From ${rupees(low.price)} ${describe(low)} to ${rupees(high.price)} ${describe(high)}, including GST.`
}

/** GEO-058: the notes under the price sentence, before the price list link. */
export const factoryPriceNote = 'These are DORIS factory prices; prices at shops can differ.'
export const septicExclusionNote = 'Installation and excavation are not included.'

/** GEO-058: the answer to "What is the price of the …?" on a product page. */
export function productPriceFaqAnswer(slug: string, phoneDisplay: string): string | undefined {
  const sentence = productPriceSentence(slug)
  if (!sentence) return undefined
  const exclusion = isSepticPriceSlug(slug) ? ` ${septicExclusionNote}` : ''
  return `${sentence} ${factoryPriceNote}${exclusion} Prices can change; call or WhatsApp DORIS on ${phoneDisplay} to confirm before ordering.`
}
