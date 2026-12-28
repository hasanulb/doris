/**
 * GEO-067: the /septic-tanks page. Wording approved for a branch and Preview by DORIS Management on
 * 21 December 2026 (ticket growth/GEO-067/GEO-067_codex_ticket.md). Do not change wording, numbers or
 * claims without the AI Digital Growth Manager's approval.
 *
 * Every price is read from septicPrices in lib/price-list.ts; no figure is typed here.
 * "Salt-resistant" and "saline areas" are UG Series only; "heavy-duty" and "uniform wall thickness" are
 * D Series only. No warranty, guarantee, lifespan, leak-proof, food-grade, bio septic or temperature wording.
 */

// Relative imports so tests/septic-tanks.test.mjs can compile this file without the @ alias.
import { districts } from './districts'
import { factoryPriceNote, rupees, septicExclusionNote, septicPrices } from './price-list'

const series = (prefix: 'D Series ' | 'UG Series ') => septicPrices.filter(({ model }) => model.startsWith(prefix))
const dSeries = series('D Series ')
const ugSeries = series('UG Series ')

const shortModel = (model: string) => model.replace(/^(D|UG) Series /, '')
const lowest = (rows: typeof septicPrices) => Math.min(...rows.map(({ price }) => price))
const highest = (rows: typeof septicPrices) => Math.max(...rows.map(({ price }) => price))

/** 'D3 for 15–20 flushes a day, D2 for 25–35, D1 for 35–45' */
function flushList(rows: typeof septicPrices) {
  const [first, ...rest] = rows
  const parts = [
    `${shortModel(first.model)} for ${first.dailyFlushes} flushes a day`,
    ...rest.map(({ model, dailyFlushes }) => `${shortModel(model)} for ${dailyFlushes}`),
  ]
  return parts.join(', ')
}

const districtBySlug = (slug: string) => {
  const district = districts.find((d) => d.slug === slug)
  if (!district) throw new Error(`Unknown district ${slug}`)
  return district
}
// The free-delivery sentences are the ones already live on the district pages.
export const malappuramFreeDelivery = districtBySlug('malappuram').deliveryNote ?? ''
export const kozhikodeFreeDelivery = (districtBySlug('kozhikode').dealerLed?.deliveryText ?? '').match(/Delivery is free[^.]*\./)?.[0] ?? ''
if (malappuramFreeDelivery !== 'Delivery is free anywhere in Malappuram district.') throw new Error('Malappuram delivery wording changed')
if (kozhikodeFreeDelivery !== 'Delivery is free anywhere in Kozhikode district.') throw new Error('Kozhikode delivery wording changed')

const installTeam = "DORIS's own installation team works in Manjeri, Malappuram, Nilambur and Kondotty."
const checkShop = 'Call the shop to check it has the septic tank you need.'
const directDelivery = (name: string) =>
  `DORIS also delivers septic tanks to ${name} district directly from its factory in Manjeri, free of charge, within a week of the order. Call DORIS on 095628 45000.`

export const septicHub = {
  path: '/septic-tanks',
  // GEO-072: Kerala in the title, description and prices heading (Management, 28 Dec 2026). The H1 is unchanged.
  metaTitle: 'Septic Tanks in Kerala: Malappuram, Kozhikode, Kannur, Kasaragod',
  metaDescription:
    'Readymade plastic septic tanks made by DORIS in Manjeri, Kerala. D Series and three-chamber UG Series, for 15 to 80 flushes a day. Sizes, prices and where to buy in North Kerala.',
  title: 'Septic tanks in Malappuram, Kozhikode, Kannur and Kasaragod',
  intro: [
    'DORIS makes readymade plastic septic tanks at its factory in Manjeri, in Malappuram district. Each tank is moulded from polyethylene (LLDPE) at the factory and arrives ready to install in a prepared pit. A septic tank is what many people call a sewage tank.',
    'There are two series. Choose by the number of toilet flushes your building uses in a day.',
  ],
  seriesHeading: 'D Series or UG Series',
  series: [
    {
      name: 'D Series',
      slug: 'septic-tank',
      lines: [
        'Heavy-duty septic tank with uniform wall thickness.',
        `Three sizes: ${flushList(dSeries)}.`,
        'Two 400 mm manholes on every model.',
        `From ${rupees(lowest(dSeries))}.`,
      ],
      linkText: 'See the D Series',
    },
    {
      name: 'UG Series',
      slug: 'septic-tank-ug-series',
      lines: [
        'Single-moulded tank with a three-chamber design, for underground installation.',
        `Four models: ${flushList(ugSeries)}.`,
        'Salt-resistant, non-degradable plastic suitable for saline areas.',
        `From ${rupees(lowest(ugSeries))}.`,
      ],
      linkText: 'See the UG Series',
    },
  ],
  pricesHeading: 'Septic tank prices in Kerala',
  priceColumns: ['Model', 'Flushes a day', 'Price'],
  priceRows: septicPrices.map(({ model, dailyFlushes, price }) => [model, dailyFlushes, rupees(price)]),
  priceNotes: [
    `Prices include GST. ${septicExclusionNote}`,
    'Septic tanks come with their lids and inlet and outlet fittings.',
    factoryPriceNote,
    'Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering.',
  ],
  whereHeading: 'Where to buy a DORIS septic tank',
  where: [
    {
      district: 'malappuram',
      heading: 'Septic tanks in Malappuram',
      text: `DORIS delivers septic tanks directly from its factory in Manjeri. ${malappuramFreeDelivery} ${installTeam}`,
      linkText: 'DORIS in Malappuram',
    },
    {
      district: 'kozhikode',
      heading: 'Septic tanks in Kozhikode (Calicut)',
      text: `DORIS delivers directly from its factory in Manjeri to Kozhikode, Feroke, Ramanattukara, Vadakara and Narikkuni. ${kozhikodeFreeDelivery} You can also ask at a shop that sells DORIS; call first to check it has the septic tank you need.`,
      linkText: 'DORIS in Kozhikode',
    },
    {
      district: 'kannur',
      heading: 'Septic tanks in Kannur',
      text: `In Kannur district, DORIS tanks are supplied through shops. ${checkShop} ${directDelivery('Kannur')}`,
      linkText: 'DORIS in Kannur',
    },
    {
      district: 'kasaragod',
      heading: 'Septic tanks in Kasaragod',
      text: `In Kasaragod district, DORIS tanks are supplied through shops. ${checkShop} ${directDelivery('Kasaragod')}`,
      linkText: 'DORIS in Kasaragod',
    },
  ],
  guidesHeading: 'Before you buy',
  // GEO-068: the design guide follows the size guide.
  guideSlugs: ['septic-tank-size-guide', 'septic-tank-design', 'septic-tank-installation-guide', 'plastic-vs-concrete-septic-tank'],
  faqHeading: 'Common questions',
  faqs: [
    {
      question: 'Does DORIS make readymade septic tanks?',
      answer:
        'Yes. Both the D Series and the UG Series are readymade plastic septic tanks. DORIS moulds them from polyethylene at its factory in Manjeri, so the tank is not built on site. It is installed in a prepared pit.',
    },
    {
      question: 'Are DORIS septic tanks PVC?',
      answer: 'No. They are moulded from polyethylene (LLDPE), not PVC.',
    },
    {
      question: 'What is the price of a DORIS septic tank?',
      answer: `The D Series costs from ${rupees(lowest(dSeries))} to ${rupees(highest(dSeries))} and the UG Series from ${rupees(lowest(ugSeries))} to ${rupees(highest(ugSeries))}, including GST. ${septicExclusionNote} ${factoryPriceNote}`,
    },
    {
      question: 'Which size of septic tank do I need?',
      answer:
        'Count the toilet flushes your building uses in a day and pick the model whose range covers it. The septic tank size guide explains how. If you are between sizes, ask DORIS before you order.',
    },
    {
      question: 'Can a septic tank go under a driveway or car porch?',
      answer: 'No. Do not drive or park over the tank, and do not install it under a driveway or car porch.',
    },
    {
      question: 'Does DORIS install septic tanks?',
      answer: `${installTeam} The installation guide shows how the tank is fitted.`,
    },
  ],
  // Native check NOT done (ticket section 5): Management or Sales to read it before Production.
  malayalamSummary:
    'DORIS മഞ്ചേരിയിലെ ഫാക്ടറിയിൽ റെഡിമെയ്ഡ് പ്ലാസ്റ്റിക് സെപ്റ്റിക് ടാങ്കുകൾ നിർമ്മിക്കുന്നു. രണ്ട് സീരീസുകളുണ്ട്: ദിവസം 15 മുതൽ 45 ഫ്ലഷ് വരെയുള്ള D സീരീസ്, 25 മുതൽ 80 ഫ്ലഷ് വരെയുള്ള മൂന്ന് ചേമ്പർ UG സീരീസ്. മലപ്പുറം, കോഴിക്കോട്, കണ്ണൂർ, കാസർഗോഡ് ജില്ലകളിൽ ലഭിക്കും. വലുപ്പവും വിലയും അറിയാൻ വിളിക്കുക അല്ലെങ്കിൽ WhatsApp ചെയ്യുക: 095628 45000.',
} as const

/** GEO-067: the sentence under "Septic tanks in {district}" on the four district pages. */
export const districtSepticSentence =
  'DORIS makes readymade plastic septic tanks at its factory in Manjeri: the D Series for 15 to 45 flushes a day and the three-chamber UG Series for 25 to 80.'

/** GEO-067: the link to /septic-tanks on the septic product pages, the septic guides and /products. */
export const septicHubLinkText = 'All DORIS septic tanks and prices'
