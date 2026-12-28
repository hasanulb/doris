/**
 * GEO-072: the /water-tanks/kerala page. Wording approved for a branch and Preview by DORIS Management on
 * 28 and 29 December 2026 (ticket growth/GEO-072/GEO-072_codex_ticket.md). Do not change wording, numbers or
 * claims without the AI Digital Growth Manager's approval.
 *
 * Kerala is not a district: it is not in lib/districts.ts, the enquiry form's district list or districtSlugs.
 * Prices come from lib/price-list.ts, sizes from lib/products.ts and shop counts from the dealer lists.
 * No shop, dealer or delivery wording for any district outside the four. Food-grade wording belongs to the
 * Premium 3 Layer and 2 Layer answer only. No warranty, guarantee or superlative wording.
 *
 * Inline markup in text fields: [link text](/path).
 */

// Relative imports so tests/kerala-hub.test.mjs can compile this file without the @ alias.
import { districts } from './districts'
import {
  easyCleanPrices,
  factoryPriceNote,
  litresLabel,
  lowestProductPrice,
  premiumPrices,
  priceListEffectiveDate,
  rupees,
  septicPrices,
} from './price-list'
import { getProductBySlug, premiumClaims, products } from './products'
import { kozhikodeFreeDelivery, malappuramFreeDelivery } from './septic-tanks'

const phone = '095628 45000'
const confirmPrice = `Prices can change; call or WhatsApp DORIS on ${phone} to confirm before ordering.`

const allCapacities = products.flatMap(({ capacities }) => capacities ?? [])
const smallest = litresLabel(Math.min(...allCapacities))
const largest = litresLabel(Math.max(...allCapacities))

/** [500, 750, 1000] → '500, 750 and 1,000 L' */
function sizeList(slug: string) {
  const sizes = getProductBySlug(slug)?.capacities
  if (!sizes?.length) throw new Error(`No sizes for ${slug}`)
  const labels = sizes.map((litres) => litresLabel(litres).replace(' L', ''))
  const last = labels[labels.length - 1]
  return labels.length === 1 ? `${last} L` : `${labels.slice(0, -1).join(', ')} and ${last} L`
}

function priceFrom(slug: string) {
  const lowest = lowestProductPrice(slug)
  if (!lowest) throw new Error(`No price for ${slug}`)
  return `${rupees(lowest.price)} (${slug === 'easy-clean-tank' ? `with ${lowest.label}` : lowest.label})`
}

const tankNames = [
  ['overhead-water-tank', 'Premium 3 Layer, White'],
  ['black-2-layer-tank', 'Premium 2 Layer, Black'],
  ['blue-2-layer-tank', 'Premium 2 Layer, Blue'],
  ['capsule-tank', 'Premium Capsule 3 Layer (low height)'],
  ['four-layer-foam-tank', 'Premium 4 Layer Foam'],
  ['cool-tank', 'Cool Tank'],
  ['easy-clean-tank', 'Easy Clean 5 Layer, with stand'],
] as const

const premium1000 = premiumPrices.find(({ litres }) => litres === 1000)
if (!premium1000 || !easyCleanPrices.length) throw new Error('Missing prices')

const districtBySlug = (slug: string) => {
  const district = districts.find((d) => d.slug === slug)
  if (!district) throw new Error(`Unknown district ${slug}`)
  return district
}
const shopCount = (slug: string) => districtBySlug(slug).dealers.length
const totalShops = districts.reduce((sum, { dealers }) => sum + dealers.length, 0)

/** The live supply sentence of a district page, naming that page instead of "this page". */
function supplyCell(slug: string) {
  const { name, dealerLed } = districtBySlug(slug)
  if (dealerLed?.supplyText !== `In ${name} district, DORIS tanks are supplied through the shops listed on this page.`) {
    throw new Error(`${name} supply wording changed`)
  }
  return dealerLed.supplyText.replace(`In ${name} district, DORIS tanks are supplied`, 'Supplied').replace('this page', `the ${name} page`)
}

function septicFrom(prefix: string) {
  const rows = septicPrices.filter(({ model }) => model.startsWith(prefix))
  return rupees(Math.min(...rows.map(({ price }) => price)))
}

const material = premiumClaims.material.replace(/^Moulded/, 'moulded')

export const keralaHub = {
  path: '/water-tanks/kerala',
  metaTitle: 'Water Tanks in Kerala: Sizes, Prices and Where to Buy | DORIS',
  metaDescription: `DORIS makes water tanks from ${smallest} to ${largest} in Manjeri, Kerala. See the range, DORIS factory prices, and ${totalShops} shops across four North Kerala districts.`,
  breadcrumb: 'Water tanks in Kerala',
  title: 'Water tanks in Kerala, made by DORIS in Manjeri',
  intro: [
    `DORIS is a water tank manufacturer in Kerala. It makes polyethylene (LLDPE) water tanks from ${smallest} to ${largest}, and septic tanks, at its factory in Manjeri, in Malappuram district. A polyethylene tank is what most people call a plastic water tank.`,
    `${premiumClaims.iso} Its legal name is Bmart Buildco LLP, established in 2021.`,
  ],
  pricesHeading: 'DORIS water tanks and their prices',
  priceColumns: ['Tank', 'Sizes', 'DORIS factory price from'],
  tanks: tankNames.map(([slug, name]) => ({ slug, name, sizes: sizeList(slug), price: priceFrom(slug) })),
  priceNotes: [
    `All prices include GST and apply from ${priceListEffectiveDate}. ${factoryPriceNote} ${confirmPrice}`,
    `Every water tank comes with its lid and its inlet, outlet and valve fittings. The Easy Clean also comes with its stand. The ${largest} tank is made to order. Other sizes are kept in stock.`,
    'See every size and price in the [DORIS price list](/guides/water-tank-price-list).',
  ],
  sizeHeading: 'Which size do you need?',
  sizeIntro: 'These guides cover the 500 L, 1,000 L, 2,000 L and 5,000 L sizes, with dimensions and prices, and help you choose between tanks:',
  guideLinks: [
    { href: '/guides/500-litre-water-tank', label: '500 litre water tank' },
    { href: '/guides/1000-litre-water-tank-size-guide', label: '1,000 litre water tank size guide' },
    { href: '/guides/2000-litre-water-tank', label: '2,000 litre water tank' },
    { href: '/guides/5000-litre-water-tank', label: '5,000 litre water tank' },
    { href: '/guides/which-water-tank-to-buy', label: 'Which water tank should I buy?' },
  ],
  whereHeading: 'Where to buy DORIS tanks in Kerala',
  whereColumns: ['District', 'Where to buy', 'Delivery'],
  where: [
    { slug: 'malappuram', name: 'Malappuram', shops: `${shopCount('malappuram')} DORIS dealers, and the factory in Manjeri`, delivery: malappuramFreeDelivery },
    { slug: 'kozhikode', name: 'Kozhikode', shops: `${shopCount('kozhikode')} shops`, delivery: kozhikodeFreeDelivery },
    { slug: 'kannur', name: 'Kannur', shops: `${shopCount('kannur')} shops`, delivery: supplyCell('kannur') },
    { slug: 'kasaragod', name: 'Kasaragod', shops: `${shopCount('kasaragod')} shops`, delivery: supplyCell('kasaragod') },
  ],
  otherDistricts: {
    lead: 'Other districts of Kerala.',
    text: `DORIS does not list shops in other districts yet. Call or WhatsApp DORIS on ${phone} and the sales team will tell you how to get a tank where you are.`,
  },
  septicHeading: 'Septic tanks in Kerala',
  septic: [
    // "Septic tank prices do not include…" is the approved wording here, not septicExclusionNote.
    `DORIS also makes readymade plastic septic tanks in Manjeri: the D Series, for 15 to 45 flushes a day, from ${septicFrom('D Series ')}, and the three-chamber UG Series, for 25 to 80 flushes a day, from ${septicFrom('UG Series ')}. Prices include GST. ${factoryPriceNote} Septic tank prices do not include installation or excavation. ${confirmPrice} Septic tanks come with their lids and inlet and outlet fittings.`,
    'See sizes, prices and where to buy on the [septic tanks page](/septic-tanks).',
  ],
  faqHeading: 'Questions people ask',
  faqs: [
    {
      question: 'What is the price of a 1,000 litre water tank in Kerala?',
      answer: `A DORIS Premium 1,000 L tank costs ${rupees(premium1000.twoLayerBlack)} for the 2 Layer Black, ${rupees(premium1000.twoLayerBlue)} for the 2 Layer Blue and ${rupees(premium1000.threeLayerWhite)} for the 3 Layer White, including GST. ${factoryPriceNote}`,
    },
    {
      question: 'Where are DORIS water tanks made?',
      answer: 'Made by DORIS in Manjeri, Kerala. The factory is in Malappuram district.',
    },
    {
      question: 'What are DORIS water tanks made of?',
      answer: `The Premium 3 Layer and Premium 2 Layer tanks are ${material}`,
    },
    {
      question: 'Does DORIS deliver water tanks anywhere in Kerala?',
      answer: `Delivery is free in Malappuram and Kozhikode districts. In Kannur and Kasaragod districts, DORIS tanks are supplied through the shops listed on those pages. For other districts, call or WhatsApp DORIS on ${phone}.`,
    },
    {
      question: 'Which water tank should I buy for a house in Kerala?',
      answer:
        'It depends on the number of people, the roof space and how much sun the tank gets. The guide [Which water tank should I buy?](/guides/which-water-tank-to-buy) compares the DORIS water tanks.',
    },
  ],
  // Native check NOT done (ticket section 5): needed before Production.
  malayalamSummary:
    'DORIS കേരളത്തിലെ ഒരു വാട്ടർ ടാങ്ക് നിർമ്മാതാവാണ്. മലപ്പുറം ജില്ലയിലെ മഞ്ചേരിയിലുള്ള ഫാക്ടറിയിൽ 500 ലിറ്റർ മുതൽ 5,000 ലിറ്റർ വരെയുള്ള വാട്ടർ ടാങ്കുകളും സെപ്റ്റിക് ടാങ്കുകളും നിർമ്മിക്കുന്നു. മലപ്പുറം, കോഴിക്കോട് ജില്ലകളിൽ ഡെലിവറി സൗജന്യമാണ്. കണ്ണൂർ, കാസർഗോഡ് ജില്ലകളിൽ DORIS വിൽക്കുന്ന ഷോപ്പുകൾ വഴി ലഭിക്കും; ഷോപ്പുകളുടെ പട്ടിക ആ ജില്ലകളുടെ പേജുകളിൽ ഉണ്ട്. വില അറിയാൻ 095628 45000 എന്ന നമ്പറിൽ വിളിക്കുകയോ WhatsApp ചെയ്യുകയോ ചെയ്യാം.',
} as const

/** The text of the links to this page from the home page, /products, the district pages and the footer. */
export const keralaHubLinkText = 'Water tanks in Kerala'
/** Goes before the link on the four district pages. */
export const keralaHubDistrictLead = 'See all DORIS districts:'
