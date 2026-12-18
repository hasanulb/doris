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
