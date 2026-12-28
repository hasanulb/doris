/**
 * GEO-046 guide pages. The text is the version DORIS Management approved on 14 December 2026.
 * Do not change wording, numbers, claims or links without the AI Digital Growth Manager's approval.
 *
 * Inline markup in text fields: **bold**, *italic* and [link text](/path or https://url).
 */

// Relative imports so tests/price-list.test.mjs can compile this file without the @ alias.
import { districts } from './districts'
import {
  easyCleanPrices,
  litresLabel,
  otherTankPrices,
  premiumPrices,
  priceListEffectiveDate,
  rupees,
  septicPrices,
} from './price-list'

export type GuideBlock =
  | { type: 'p'; text: string }
  /** GEO-057: a sub-heading inside a section. */
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: { text: string; items?: string[] }[] }
  | { type: 'table'; caption: string; columns: string[]; rows: string[][] }
  /** GEO-049: photos shown side by side, each with a caption. GEO-054: wide shows one image at full column width. */
  | { type: 'img'; images: GuideImage[]; wide?: boolean }

export type GuideImage = { src: string; alt: string; caption: string; width: number; height: number }

export type GuideSection = { heading: string; blocks: GuideBlock[] }

export type Guide = {
  slug: string
  metaTitle: string
  metaDescription: string
  title: string
  /** GEO-072: overrides title as the page's H1 only; links, breadcrumbs and JSON-LD keep title. */
  h1?: string
  shortAnswer: string
  sections: GuideSection[]
  faqs: { question: string; answer: string }[]
  sources: string[]
  /** Overrides guidesReviewedDate for a guide released later (GEO-049). */
  reviewedDate?: string
  /** Optional Malayalam summary, shown in a lang="ml" block after the FAQs (GEO-049). */
  malayalamSummary?: string
}

/** Release date, shown as "Last reviewed" and used for datePublished and dateModified. */
export const guidesReviewedDate = '2026-12-14'

/** The IS 1172 source line, shared by the guides that use its planning figures. */
const is1172Source = '[IS 1172:1993, *Basic requirements for water supply, drainage and sanitation*](https://law.resource.org/pub/in/bis/S03/is.1172.1993.pdf): clause 4.1'

/** GEO-051 · 0.4: the 1,000 L prices on the which-tank guide, read from lib/price-list.ts. */
const premium1000 = premiumPrices.find(({ litres }) => litres === 1000)!

/** GEO-060: the Premium prices at one size, for the 500 L and 2,000 L guides. */
const premiumAt = (litres: number) => {
  const row = premiumPrices.find((price) => price.litres === litres)
  if (!row) throw new Error(`No price for ${litres} L`)
  return row
}
const p500 = premiumAt(500)
const p750 = premiumAt(750)
const p1500 = premiumAt(1500)
const p2000 = premiumAt(2000)
const p3000 = premiumAt(3000)
const otherTankPrice = (name: string) => {
  const row = otherTankPrices.find((tank) => tank.name.startsWith(name))
  if (!row) throw new Error(`No price for ${name}`)
  return row
}

/** GEO-051 · 0.4 sizing table: the smallest DORIS size (500 L to 5,000 L) that holds at least the given litres. */
const sizingPeople = [2, 3, 4, 5, 6, 8]
const smallestTankFor = (litres: number) => {
  const size = premiumPrices.map((row) => row.litres).find((capacity) => capacity >= litres)
  if (!size) throw new Error(`No DORIS size holds ${litres} L`)
  return size
}

/** The district pages, generated from lib/districts.ts so a new district page appears in every list. */
const districtPageList: GuideBlock = {
  type: 'ul',
  items: districts.map(({ name, slug }) => `[Water tanks in ${name}](/water-tanks/${slug})`),
}

// GEO-057 · Phase 1: prices on the 1,000 L and septic size guides (Management, 20 Dec 2026: "Approve both").
// Every figure is read from lib/price-list.ts.
const priceSheetSource = `DORIS price sheet, effective ${priceListEffectiveDate}`
const firstSeptic = septicPrices[0]
const lastSeptic = septicPrices[septicPrices.length - 1]

/** The septic price table, model names linked to their product pages (plastic-or-concrete and septic size guides). */
const septicPriceTable: GuideBlock = {
  type: 'table',
  caption: `DORIS septic tank prices, including GST, from ${priceListEffectiveDate}`,
  columns: ['Model', 'Daily flushes', 'Price'],
  rows: septicPrices.map(({ model, dailyFlushes, price }) => [
    `[${model}](/products/${model.startsWith('UG Series') ? 'septic-tank-ug-series' : 'septic-tank'})`,
    dailyFlushes,
    rupees(price),
  ]),
}

/** The septic price FAQ answer, shared by the price list, the septic size guide and the plastic-or-concrete guide. */
const septicPriceAnswer = `From ${rupees(firstSeptic.price)} for the ${firstSeptic.model} (${firstSeptic.dailyFlushes} flushes a day) to ${rupees(lastSeptic.price)} for the ${lastSeptic.model} (${lastSeptic.dailyFlushes} flushes a day), including GST. These are DORIS factory prices; prices at shops can differ. Installation and excavation are not included.`

/** 500 → '500', 1000 → '1,000'. */
const sizeLabel = (litres: number) => litresLabel(litres).replace(/ L$/, '')
const otherTankSlug = (name: string) =>
  name.startsWith('Premium Capsule') ? 'capsule-tank' : name.startsWith('Premium 4 Layer Foam') ? 'four-layer-foam-tank' : 'cool-tank'

/** GEO-057 · C1.3: the price list's "Water tank price by size" section, one sub-heading per Premium size. */
const waterTankPriceBySize: GuideSection = {
  heading: 'Water tank price by size',
  blocks: [
    {
      type: 'p',
      text: 'The same prices as the tables above, arranged by size. These are DORIS factory prices, including GST; prices at shops can differ.',
    },
    ...premiumPrices.flatMap((row): GuideBlock[] => {
      const premium = [row.threeLayerWhite, row.twoLayerBlack, row.twoLayerBlue, row.twoLayerBrown]
      const items = [
        `[3 Layer, White or Yellow](/products/overhead-water-tank): ${rupees(row.threeLayerWhite)}`,
        `[2 Layer, Black](/products/black-2-layer-tank): ${rupees(row.twoLayerBlack)}`,
        `[2 Layer, Blue](/products/blue-2-layer-tank): ${rupees(row.twoLayerBlue)}`,
        `2 Layer, Brown: ${rupees(row.twoLayerBrown)}`,
      ]
      if (row.litres === 1000 || row.litres === 1500) {
        items.push(
          ...otherTankPrices.map(
            ({ name, litres1000, litres1500 }) =>
              `[${name}](/products/${otherTankSlug(name)}): ${rupees(row.litres === 1000 ? litres1000 : litres1500)}`,
          ),
        )
      }
      if (row.litres === 1000) items.push(`[Easy Clean 5 Layer](/products/easy-clean-tank), with its stand: from ${rupees(easyCleanPrices[0].price)}`)
      // GEO-060: link sentences for the 500 L and 2,000 L guides.
      const afterText: Record<number, string> = {
        500: 'For size and weight, see the [500 litre guide](/guides/500-litre-water-tank).',
        1000: 'For size and weight, see the [1,000 litre guide](/guides/1000-litre-water-tank-size-guide).',
        2000: 'For size and weight, see the [2,000 litre guide](/guides/2000-litre-water-tank).',
        5000: 'The 5,000 L tank is made to order. For size and weight, see the [5,000 litre guide](/guides/5000-litre-water-tank).',
      }
      const after: GuideBlock[] = afterText[row.litres] ? [{ type: 'p', text: afterText[row.litres] }] : []
      return [
        { type: 'h3', text: `${sizeLabel(row.litres)} litre water tank price` },
        {
          type: 'p',
          text: `A DORIS Premium ${sizeLabel(row.litres)} L overhead water tank costs from ${rupees(Math.min(...premium))} to ${rupees(Math.max(...premium))}, including GST.`,
        },
        { type: 'ul', items },
        ...after,
      ]
    }),
  ],
}

/** GEO-057 · C1.5: the price FAQ for one Premium size. */
const premiumSizeFaq = (litres: number) => {
  const row = premiumPrices.find((price) => price.litres === litres)
  if (!row) throw new Error(`No price for ${litres} L`)
  return {
    question: `What is the price of a ${sizeLabel(litres)} litre water tank?`,
    answer: `A DORIS Premium ${sizeLabel(litres)} L overhead tank costs ${rupees(row.threeLayerWhite)} as a 3 Layer in white or yellow. As a 2 Layer it costs ${rupees(row.twoLayerBlack)} in black, ${rupees(row.twoLayerBlue)} in blue and ${rupees(row.twoLayerBrown)} in brown. All prices include GST. These are DORIS factory prices; prices at shops can differ.`,
  }
}

export const guides: Guide[] = [
  {
    slug: 'how-to-clean-water-tank',
    metaTitle: 'How to Clean a Water Tank at Home, Step by Step | DORIS',
    metaDescription:
      'A safe way to clean a plastic overhead water tank, based on WHO guidance: drain, scrub, rinse, disinfect and refill. Plus how often to do it.',
    title: 'How to clean a water tank at home',
    shortAnswer:
      'drain the tank, scrub the inside with mild detergent and warm water, rinse until no detergent is left, disinfect with a chlorine product, then drain and refill. Look inside the tank regularly, and clean it whenever you see sediment, slime or algae, or the water smells or tastes wrong. DORIS recommends a full clean at least twice a year: before the monsoon and after it.',
    sections: [
      {
        heading: 'How often should you clean a water tank?',
        blocks: [
          {
            type: 'p',
            text: 'We found no national Indian rule that sets a fixed cleaning interval for a home water tank. India’s manual for water supply operators (CPHEEO, 2005) says routine inspection is the best way to decide when a tank needs cleaning. It adds that how often depends on how much silt builds up, whether a slimy film (biofilm) forms, and what water-quality tests show. Some cities set their own rules: news reports say Mumbai’s municipal corporation asks housing societies to clean and disinfect their tanks at least twice a year.',
          },
          { type: 'p', text: 'DORIS recommends a full clean at least twice a year, before the monsoon and after it. Clean straight away if:' },
          {
            type: 'ul',
            items: [
              'the water looks cloudy, or smells or tastes odd;',
              'you see sediment, slime, algae, insects or a dead animal in the tank;',
              'there has been a flood, the lid was left open, or the plumbing was repaired.',
            ],
          },
        ],
      },
      {
        heading: 'What you need',
        blocks: [
          {
            type: 'ul',
            items: [
              'Rubber gloves, boots and eye protection.',
              'A nylon brush on a long handle, so you can scrub without climbing in.',
              'Mild detergent (household washing powder works) and warm water.',
              'Buckets, a hose and a clean cloth.',
              'A chlorine disinfectant for drinking water, such as bleaching powder.',
            ],
          },
          {
            type: 'p',
            text: 'Do not use wire brushes or metal scrapers, which can scratch the plastic. Avoid acids, kerosene and solvents. The [Easy Clean](/products/easy-clean-tank) warranty does not cover damage caused by chemicals.',
          },
        ],
      },
      {
        heading: 'Step by step',
        blocks: [
          {
            type: 'ol',
            items: [
              { text: '**Plan.** Store enough water for the day, then switch off the pump or close the inlet. Pick a time when the household uses little water.' },
              { text: '**Drain.** Empty the tank through its drain valve, or through the outlet and taps, and scoop out any sediment left at the bottom. Send the water to a drain, well away from your well, ponds and food plants.' },
              { text: '**Scrub.** Scrub the walls, the floor and the underside of the lid with detergent and warm water. Do not use boiling water: India’s standard for polyethylene water tanks (IS 12701) designs them for water between 1°C and 50°C.' },
              { text: '**Rinse.** Rinse with clean water until no trace of detergent is left, then drain again.' },
              {
                text: '**Disinfect.** Fill the tank about a quarter full with clean water and add the disinfectant. Then fill it completely, close the lid and leave it for 24 hours. This is the method in the WHO’s technical note on cleaning water tanks.',
                items: [
                  'The WHO note uses 80 g of high-strength calcium hypochlorite (60–80% chlorine) for every 1,000 L of tank capacity.',
                  'Household bleaching powder is much weaker, at about 25–34% chlorine (CPHEEO), so do not use the same weight.',
                  'Follow the dose on the product label, or ask your local health inspector or primary health centre.',
                ],
              },
              { text: '**Drain and refill.** Drain the chlorinated water away from plants, wells and ponds. Refill with drinking water, wait about 30 minutes and drain once more, then refill for use.' },
              { text: '**Close the lid tightly.** A tank’s light-blocking layers work only when the lid is closed, and the lid keeps out dust, insects and birds.' },
            ],
          },
        ],
      },
      {
        heading: 'Stay safe',
        blocks: [
          {
            type: 'ul',
            items: [
              'Do not work on a roof alone, and use a secure ladder.',
              'Do not climb into a small tank. For a large tank that someone must enter, the WHO note says to blow fresh air in first, wear gloves, boots, a hat and glasses, and keep a second person at the opening the whole time.',
              'Wear gloves and eye protection when you handle chlorine. Never mix chlorine products with acid cleaners or ammonia: the mixture releases a toxic gas.',
            ],
          },
        ],
      },
      {
        heading: 'Is there a self-cleaning water tank?',
        blocks: [
          // GEO-051 · 0.6: shortened to a pointer; the Easy Clean details and warranty sentence moved to the new guide.
          {
            type: 'p',
            text: 'No tank cleans itself. “Self-cleaning” usually means a tank with a drain at its lowest point, so settled sediment can be flushed out. See [self-cleaning water tanks: what they are and how they work](/guides/self-cleaning-water-tank).',
          },
        ],
      },
      {
        heading: 'Keep the tank cleaner between cleans',
        blocks: [
          {
            type: 'ul',
            items: [
              'Keep the lid closed.',
              'If your tank has a bottom drain, open it briefly during your regular checks.',
              'Fix leaks and keep the area around the tank clean.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I use bleaching powder to disinfect my water tank?',
        answer:
          'Yes. Bleaching powder is a chlorine disinfectant used in Indian water supply. It is weaker than the calcium hypochlorite in the WHO method, so follow the dose on the label, and drain and rinse the tank before you use the water. Bleaching powder loses strength in storage, and CPHEEO advises against keeping it for more than three months.',
      },
      {
        question: 'Can I clean a plastic water tank with hot water?',
        answer: 'Use warm water, not boiling. IS 12701 designs polyethylene water tanks for water up to 50°C.',
      },
      {
        question: 'How soon can I use the water after cleaning?',
        answer:
          'In the WHO method, the chlorine stays in the tank for 24 hours. Then you drain, refill, wait about 30 minutes, drain again and refill for use.',
      },
      {
        question: 'Do I need a professional?',
        answer: 'Hire one for underground sumps, large tanks, or any tank you cannot reach safely.',
      },
    ],
    sources: [
      '[WHO Technical Note for Emergencies No. 3, *Cleaning and disinfecting water storage tanks and tankers* (WEDC for WHO, 2011)](https://inspectapedia.com/plumbing/Water-Storage-Tank-Ganker-Cleaning-WHO.pdf)',
      '[CPHEEO, *Manual on Operation and Maintenance of Water Supply Systems*, Ministry of Urban Development, 2005](https://www.pseau.org/outils/ouvrages/moud_in_manual_on_operation_maintenance_of_water_supply_system_2005.pdf): sections 6.2.1 and 7.3',
      '[IS 12701:1996, *Rotational moulded polyethylene water storage tanks*](https://law.resource.org/pub/in/bis/S03/is.12701.1996.pdf): clause 1.1',
      '[Mumbai Live, report on the BMC’s guidelines for cleaning housing-society tanks](https://www.mumbailive.com/en/civic/now-water-tanks-societies-will-be-cleaned-twice-guiding-policy-bmc-61634)',
      '[DORIS Easy Clean product page and warranty terms](/products/easy-clean-tank)',
    ],
  },
  {
    // GEO-057 · C2: prices from lib/price-list.ts. Set reviewedDate to the Production release date.
    slug: '1000-litre-water-tank-size-guide',
    reviewedDate: '2026-12-20',
    metaTitle: '1,000 Litre Water Tank: Price, Size and Weight | DORIS',
    metaDescription:
      'What a 1,000 litre water tank costs, who it suits, and its size and weight. DORIS factory prices including GST; prices at shops can differ.',
    title: '1,000 litre water tank: price, size and who it suits',
    shortAnswer:
      `a DORIS Premium 1,000 L water tank costs from ${rupees(premium1000.twoLayerBlack)} for the 2 Layer Black to ${rupees(premium1000.threeLayerWhite)} for the 3 Layer White, including GST. These are DORIS factory prices; prices at shops can differ. ` +
      'A 1,000 L tank holds about one to one and a half days of water for a family of five. This uses the planning figures in Indian Standard IS 1172: 135 to 200 L per person per day for city homes with flush toilets. The round DORIS 1,000 L tank is 1,080 mm across and 1,180 mm high. When full it holds about a tonne of water, so check that your roof slab or stand can carry it.',
    sections: [
      {
        heading: 'How much water does a household use?',
        blocks: [
          { type: 'p', text: 'IS 1172:1993 gives these planning figures for water supply in India:' },
          {
            type: 'table',
            caption: 'Planning figures for water supply in India, IS 1172:1993',
            columns: ['Where', 'Litres per person per day'],
            rows: [
              ['Small towns, house connection, no flush toilets', '70–100'],
              ['Towns of 20,000 to 1 lakh, with flush toilets', '100–150'],
              ['Cities over 1 lakh, with flush toilets', '150–200, of which 45 L is for flushing. Can be reduced to 135 for EWS and LIG housing'],
            ],
          },
          {
            type: 'p',
            text: 'These are planning figures, and your household may use more or less. A water meter, or a note of how quickly the tank empties over a week, gives your real figure.',
          },
        ],
      },
      {
        heading: 'Work out the size you need',
        blocks: [
          { type: 'p', text: '**Tank size = people × litres per person per day × days of storage**' },
          {
            type: 'p',
            text: 'One day of storage is enough if your pump fills the tank every day. Plan for two days if mains water comes on alternate days, or if power cuts stop the pump.',
          },
          {
            type: 'p',
            text: 'For example, a family of four using 135 L each needs 540 L a day. One day of storage needs 540 L, so a 750 L tank is enough. Two days need 1,080 L, which is more than a 1,000 L tank holds: choose 1,500 L, or refill the 1,000 L tank every day.',
          },
          {
            type: 'table',
            caption: 'Daily use and how long a full 1,000 L tank lasts',
            columns: ['People', 'Daily use at 135 L each', 'Daily use at 200 L each', 'Days a full 1,000 L tank lasts at 135 L', 'Days at 200 L'],
            rows: [
              ['2', '270 L', '400 L', '3.7', '2.5'],
              ['3', '405 L', '600 L', '2.5', '1.7'],
              ['4', '540 L', '800 L', '1.9', '1.3'],
              ['5', '675 L', '1,000 L', '1.5', '1.0'],
              ['6', '810 L', '1,200 L', '1.2', '0.8'],
            ],
          },
        ],
      },
      {
        heading: 'Will it fit?',
        blocks: [
          {
            type: 'table',
            caption: 'Outside size of DORIS 1,000 L tanks',
            columns: ['DORIS 1,000 L tank', 'Outside size'],
            rows: [
              ['[Premium 3 Layer, White](/products/overhead-water-tank) (round)', '1,080 mm diameter × 1,180 mm high'],
              ['[Premium Capsule 3 Layer, White](/products/capsule-tank)', '1,500 mm long × 920 mm wide × 1,035 mm high'],
            ],
          },
          {
            type: 'p',
            text: 'The capsule is 145 mm lower than the round tank, so it suits lofts and stands with little headroom. For the 2 Layer, [Easy Clean](/products/easy-clean-tank) and [4 Layer Foam](/products/four-layer-foam-tank) tanks, ask DORIS for the outside size; the 50 mm foam layer makes the 4 Layer Foam tank’s wall thicker. Leave room above the tank to open the lid and connect the pipes.',
          },
        ],
      },
      {
        heading: 'Plan for the weight',
        blocks: [
          {
            type: 'p',
            text: 'A litre of water weighs about 1 kg, so a full 1,000 L tank holds about 1,000 kg of water, plus the tank itself (the Easy Clean lists 36 kg).',
          },
          {
            type: 'ul',
            items: [
              'Ask a structural engineer or an experienced mason to confirm that the slab or stand can carry the load.',
              'Place the tank on a firm, level base.',
              'Easy Clean comes with a support stand. Inspect it for rust, and repaint it with anti-corrosion paint at least every three years.',
            ],
          },
        ],
      },
      {
        heading: '500 L, 1,000 L or 1,500 L?',
        blocks: [
          { type: 'p', text: 'At 135 L per person per day:' },
          {
            type: 'ul',
            items: [
              '500 L lasts a couple about 1.9 days, or a family of four about 0.9 days.',
              '1,000 L lasts a family of four about 1.9 days.',
              '1,500 L lasts a family of four about 2.8 days, or a family of six about 1.9 days.',
            ],
          },
          // GEO-049: link to the 5,000 L guide. GEO-060: links to the 500 L and 2,000 L guides.
          {
            type: 'p',
            text: 'See also the [500 litre guide](/guides/500-litre-water-tank) and the [2,000 litre guide](/guides/2000-litre-water-tank). For flats and larger buildings, see the [5,000 litre guide](/guides/5000-litre-water-tank).',
          },
        ],
      },
      {
        heading: 'Which DORIS tanks come in 1,000 L?',
        blocks: [
          {
            type: 'table',
            caption: 'DORIS tanks available in 1,000 L',
            columns: ['Tank', 'What is different'],
            rows: [
              ['Premium 3 Layer, White', 'Three-layer wall with a UV-stabilised outer layer; published dimensions for every size'],
              [
                'Premium 2 Layer, [Black](/products/black-2-layer-tank) or [Blue](/products/blue-2-layer-tank)',
                'Two-layer wall with a UV-stabilised exterior',
              ],
              ['Easy Clean 5-Layer', 'Curved base and bottom drain for flushing out sediment; support stand supplied; 10-year limited warranty on the tank body'],
              ['Premium 4 Layer Foam', '50 mm PUF insulation that reduces heat transfer through the wall'],
              ['Premium Capsule 3 Layer', 'Low, horizontal shape for limited headroom'],
            ],
          },
          // GEO-051 · 0.4: Cool Tank sizes approved by Management, 18 December 2026 (gate C6).
          { type: 'p', text: 'The [Cool Tank](/products/cool-tank) comes in 1,000 L and 1,500 L.' },
        ],
      },
      {
        heading: '1,000 litre water tank price',
        blocks: [
          {
            type: 'table',
            caption: `DORIS 1,000 L water tank prices, including GST, from ${priceListEffectiveDate}`,
            columns: ['DORIS 1,000 L tank', 'Price'],
            rows: [
              ['[Premium 2 Layer, Black](/products/black-2-layer-tank)', rupees(premium1000.twoLayerBlack)],
              ['[Premium 2 Layer, Blue](/products/blue-2-layer-tank)', rupees(premium1000.twoLayerBlue)],
              ['Premium 2 Layer, Brown', rupees(premium1000.twoLayerBrown)],
              ['[Premium 3 Layer, White or Yellow](/products/overhead-water-tank)', rupees(premium1000.threeLayerWhite)],
              ['[Cool Tank, 4 layer](/products/cool-tank)', rupees(otherTankPrice('Cool Tank').litres1000)],
              ['[Premium 4 Layer Foam](/products/four-layer-foam-tank)', rupees(otherTankPrice('Premium 4 Layer Foam').litres1000)],
              ['[Premium Capsule 3 Layer](/products/capsule-tank)', rupees(otherTankPrice('Premium Capsule').litres1000)],
              [`[Easy Clean 5 Layer](/products/easy-clean-tank), with ${easyCleanPrices[0].standHeight} stand`, rupees(easyCleanPrices[0].price)],
            ],
          },
          {
            type: 'p',
            text: `The Easy Clean costs ${rupees(easyCleanPrices[1].price)} with a ${easyCleanPrices[1].standHeight} stand and ${rupees(easyCleanPrices[2].price)} with a ${easyCleanPrices[2].standHeight} stand.`,
          },
          {
            type: 'p',
            text: 'These are DORIS factory prices. Prices at shops can differ. Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering.',
          },
          { type: 'p', text: 'For other sizes, see the [DORIS water tank price list](/guides/water-tank-price-list).' },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the price of a 1,000 litre water tank?',
        answer: `A DORIS Premium 1,000 L tank costs from ${rupees(premium1000.twoLayerBlack)} for the 2 Layer Black to ${rupees(premium1000.threeLayerWhite)} for the 3 Layer White or Yellow, including GST. The 1,000 L 4 Layer Foam and Cool Tank cost ${rupees(otherTankPrice('Premium 4 Layer Foam').litres1000)}, the Capsule ${rupees(otherTankPrice('Premium Capsule').litres1000)}, and the Easy Clean 5 Layer from ${rupees(easyCleanPrices[0].price)} with its stand. These are DORIS factory prices; prices at shops can differ.`,
      },
      {
        question: 'Is a 1,000 litre tank enough for a family of four?',
        answer:
          'Yes, for a day with some to spare. At 135 L per person per day, a family of four uses 540 L, so a full 1,000 L tank lasts about 1.9 days.',
      },
      {
        question: 'How heavy is a full 1,000 litre tank?',
        answer: 'About a tonne of water plus the tank. Have the roof slab or stand checked before you install it.',
      },
      {
        question: 'What size is a 1,000 litre tank?',
        answer:
          'The round DORIS 3 Layer tank is 1,080 mm in diameter and 1,180 mm high. The DORIS capsule is 1,500 × 920 × 1,035 mm.',
      },
    ],
    sources: [
      is1172Source,
      'DORIS product pages: dimension tables, the Easy Clean listed weight and stand care, and the 4 Layer Foam insulation',
      priceSheetSource,
    ],
  },
  {
    // GEO-057 · C3: prices from lib/price-list.ts. Set reviewedDate to the Production release date.
    slug: 'septic-tank-size-guide',
    reviewedDate: '2026-12-20',
    metaTitle: 'Septic Tank Size for a House in Kerala: How to Choose | DORIS',
    metaDescription:
      'Size a septic tank by users or daily flushes, using IS 2470 and Kerala’s rules on distance from wells. Plus what can go in and when to empty it.',
    title: 'How to choose a septic tank size for your home',
    shortAnswer:
      'size a septic tank by how many people use it, or by how many times the toilets are flushed in a day. The Indian standard IS 2470 gives sizes by number of users, and DORIS rates its tanks by daily flushes. In Kerala’s municipalities, the tank must be at least 7.5 m from any well used for drinking or household water, and at least 1.2 m from the plot boundary.',
    sections: [
      {
        heading: 'What a septic tank is for',
        blocks: [
          {
            type: 'p',
            text: 'A septic tank treats toilet waste. IS 2470 says bath and kitchen water (sullage) normally goes to a separate soak pit or dispersion trench, not into the septic tank. The liquid that leaves the tank must not go into an open drain, a canal or a pond without further treatment. It normally goes to a soak pit.',
          },
        ],
      },
      {
        heading: 'Size by number of users (IS 2470)',
        blocks: [
          {
            type: 'p',
            text: 'IS 2470 (Part 1):1985 recommends these sizes for homes with up to 20 users. The sizes assume toilet waste only.',
          },
          {
            type: 'table',
            caption: 'Recommended septic tank sizes for up to 20 users, IS 2470 (Part 1):1985',
            columns: ['Users', 'Length × width (m)', 'Liquid depth, emptied every year (m)', 'Liquid depth, emptied every 2 years (m)'],
            rows: [
              ['5', '1.5 × 0.75', '1.0', '1.05'],
              ['10', '2.0 × 0.90', '1.0', '1.40'],
              ['15', '2.0 × 0.90', '1.3', '2.00'],
              ['20', '2.3 × 1.10', '1.3', '1.80'],
            ],
          },
          { type: 'p', text: 'The standard also sets these minimums:' },
          {
            type: 'ul',
            items: ['a width of 750 mm;', 'a liquid depth of 1 m;', 'a liquid capacity of 1,000 L;', '300 mm of free space above the liquid.'],
          },
          { type: 'p', text: 'For more than 20 users, or for a building other than a home, ask an engineer to calculate the size.' },
        ],
      },
      {
        heading: 'Size by daily flushes (how DORIS rates its tanks)',
        blocks: [
          {
            type: 'p',
            text: 'Count the flushes your household makes in a day. For example, a family of five who each use the toilet four times a day at home makes about 20 flushes. Pick the model whose range covers your count. If your count is below the smallest range, or falls between two sizes, ask DORIS before you order.',
          },
          {
            type: 'table',
            caption: 'DORIS septic tank models by daily flushes',
            columns: ['Model', 'Daily flushes', 'Liquid capacity (L)', 'Outside size (mm)', 'Manholes'],
            rows: [
              ['[D Series](/products/septic-tank) D2', '25–35', 'Ask DORIS', '2,400 long, 780 diameter', '2 × 400 mm'],
              ['D Series D1', '35–45', 'Ask DORIS', '2,500 long, 850 diameter', '2 × 400 mm'],
              ['[UG Series](/products/septic-tank-ug-series) UGS 1', '25–30', '1,200', '2,020 × 890 × 1,020 high', '2 × 400 mm'],
              ['UG Series UGS 2', '35–45', '1,500', '2,500 × 900 × 1,030 high', '2 × 400 mm'],
              ['UG Series UGS 3', '55–65', '1,750', '2,400 × 1,000 × 1,200 high', '2 × 400 mm'],
              ['UG Series UGS 4', '70–80', '2,000', '2,500 × 1,250 × 1,500 high', '2 × 600 mm'],
            ],
          },
        ],
      },
      {
        heading: 'Where the tank can go: Kerala rules',
        blocks: [
          {
            type: 'p',
            text: 'Rule 75(2)(iv) of the Kerala Municipality Building Rules, 2019 says no septic tank, soak pit, leach pit, refuse pit or earth closet may be built within 7.5 m of any existing well used for drinking or household water, or within 1.2 m of the plot boundaries. The 7.5 m rule therefore covers the soak pit as well as the tank.',
          },
          {
            type: 'p',
            text: 'Rule 79 requires a septic tank designed to IS 2470 for new buildings above 100 m² of built-up area, unless the building is connected to a sewer or a treatment plant.',
          },
          {
            type: 'p',
            text: 'If you live in a panchayat area, the Kerala Panchayat Building Rules apply. Confirm the distances with your panchayat before you dig.',
          },
          {
            type: 'p',
            text: 'To fit a D Series tank, follow the [septic tank installation guide](/guides/septic-tank-installation-guide).',
          },
          // GEO-051 · 0.5.
          {
            type: 'p',
            text: 'Deciding between plastic and concrete? See [plastic or concrete septic tank?](/guides/plastic-vs-concrete-septic-tank).',
          },
          // GEO-068.
          {
            type: 'p',
            text: 'For the layout, chambers, vent pipe and soak pit, see the [septic tank design guide](/guides/septic-tank-design).',
          },
        ],
      },
      {
        heading: 'What should not go into a septic tank',
        blocks: [
          {
            type: 'p',
            text: 'A septic tank works by natural (anaerobic) breakdown. IS 2470 warns that large amounts of detergent, grease or disinfectant upset that process. So avoid pouring floor cleaners, acids or cooking oil down the toilet in quantity.',
          },
        ],
      },
      {
        heading: 'When to empty it',
        blocks: [
          { type: 'p', text: 'According to IS 2470:' },
          {
            type: 'ul',
            items: [
              'Desludging every six months or every year is desirable.',
              'A small household tank that is not overloaded can be cleaned at least once every two years.',
              'Empty the tank when the scum and sludge together fill more than half its depth.',
              'Leave about 25 mm of sludge behind to restart the breakdown.',
              'Avoid handling sludge by hand. Use a desludging (suction) tanker.',
              'Do not spread the sludge on the ground nearby.',
            ],
          },
        ],
      },
      {
        heading: 'Septic tank price',
        blocks: [
          septicPriceTable,
          // The exclusion line goes wherever septic prices are shown (register A15a, 20 Dec 2026).
          { type: 'p', text: 'These are DORIS factory prices. Prices at shops can differ. They do not include installation or excavation.' },
          { type: 'p', text: 'For water tank prices, see the [DORIS water tank price list](/guides/water-tank-price-list).' },
        ],
      },
    ],
    faqs: [
      {
        question: 'What size septic tank does a family of five need?',
        answer:
          'IS 2470 gives 1.5 m × 0.75 m with 1.0 m of liquid depth if the tank is emptied every year, which is about 1,125 L of liquid. The DORIS UGS 1 holds 1,200 L of liquid and is rated for 25–30 flushes a day, more than the 20 or so a family of five makes.',
      },
      {
        question: 'How far must a septic tank be from a well in Kerala?',
        answer:
          'At least 7.5 m in municipal areas, under KMBR 2019 rule 75(2)(iv), and the same distance applies to the soak pit. In a panchayat, confirm with the panchayat office.',
      },
      {
        question: 'Can kitchen and bathroom water go into the septic tank?',
        answer: 'IS 2470 says no. That water normally goes to a separate soak pit.',
      },
      { question: 'What is the price of a septic tank?', answer: septicPriceAnswer },
      {
        // "Sewage tank" appears once on the site, in this question (register A18).
        question: 'Is a septic tank the same as a sewage tank?',
        answer:
          'Yes, in everyday use. Many people use that name for a household septic tank. A septic tank treats the toilet waste of a home or building without a sewer connection.',
      },
    ],
    sources: [
      '[IS 2470 (Part 1):1985, *Installation of septic tanks: design criteria and construction*](https://law.resource.org/pub/in/bis/S03/is.2470.1.1985.pdf): clauses 3.1.2–3.1.4, 3.4.5.1, Table 5 and 5.1–5.4',
      '[Kerala Municipality Building Rules, 2019](https://buildingpermit.lsgkerala.gov.in/Content/Rules/2019_kmbr.pdf): rules 75(2)(iv) and 79 (LSGD copy)',
      'DORIS D Series and UG Series product pages',
      priceSheetSource,
    ],
  },
  {
    // GEO-057 · C5. Set reviewedDate to the Production release date.
    slug: 'what-is-lldpe-water-tank',
    reviewedDate: '2026-12-20',
    metaTitle: 'What Is LLDPE? Why Water Tanks Are Made From It | DORIS',
    metaDescription:
      'What LLDPE is, how rotational moulding turns it into a water tank, what IS 10146 and IS 12701 cover, and how to check a tank maker’s material claims.',
    title: 'What is LLDPE, and why are water tanks made from it?',
    shortAnswer:
      'LLDPE (linear low-density polyethylene) is a tough, flexible plastic. Plastic water tanks are made by rotational moulding, which melts polyethylene powder inside a turning mould to form a one-piece tank. Two Indian standards are worth knowing: IS 10146 covers polyethylene material that is safe in contact with drinking water, and IS 12701 covers the finished tank. A resin that meets the first does not make a tank certified to the second.',
    sections: [
      {
        heading: 'What is LLDPE?',
        blocks: [
          {
            type: 'p',
            text: 'Polyethylene is made by joining ethylene molecules into long chains. In LLDPE, a small amount of a second ingredient, such as butene, adds short side branches along a straight (linear) chain. That structure makes the plastic tough and resistant to cracking.',
          },
          {
            type: 'p',
            text: 'DORIS tanks are made from OPaLene LLDPE T3804, a butene-based grade made by ONGC Petro additions Ltd (OPaL). Its typical density is 0.938 g/cm³, which the supplier describes as medium density. OPaL recommends this grade for overhead water tanks, loft tanks and sanitation products.',
          },
        ],
      },
      {
        heading: 'Why plastic water tanks are made from LLDPE',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Tough:** the supplier’s data sheet for T3804 lists more than 500% elongation at break and a notched Izod impact strength of 650 J/m. These are typical values measured on test pieces, not on a finished tank.',
              '**Rust-free:** polyethylene does not rust or corrode.',
              '**One piece:** rotational moulding forms the whole tank in a single piece, with no welded seams.',
              '**Light:** the DORIS [Easy Clean](/products/easy-clean-tank) 1,000 L tank, for example, lists 36 kg.',
            ],
          },
        ],
      },
      {
        heading: 'How rotational moulding works',
        blocks: [
          {
            type: 'ol',
            items: [
              { text: 'Polyethylene powder is weighed into a hollow mould.' },
              { text: 'The mould is heated while it turns slowly on two axes.' },
              { text: 'The powder melts and coats the inside of the mould evenly.' },
              { text: 'The mould is cooled and the tank is taken out.' },
            ],
          },
          { type: 'p', text: 'Multi-layer tanks are usually made by adding the powder for each layer in turn.' },
        ],
      },
      {
        heading: 'What the layers do',
        blocks: [
          {
            type: 'table',
            caption: 'Tank wall layers and their purpose',
            columns: ['Layer', 'Purpose, as DORIS describes its tanks'],
            rows: [
              ['UV-stabilised outer layer', 'Faces the sun on rooftops'],
              ['Black or light-blocking layer', 'Limits light reaching the water, which helps inhibit algae growth'],
              ['White inner layer', 'Makes it easier to see the water and inspect the tank'],
              ['Foam layer ([4 Layer Foam](/products/four-layer-foam-tank) only)', '50 mm PUF insulation reduces heat transfer through the wall'],
            ],
          },
          { type: 'p', text: 'The layers block light only when the lid is closed.' },
        ],
      },
      {
        heading: 'IS 10146 and IS 12701: material and tank',
        blocks: [
          {
            type: 'p',
            text: 'IS 10146:1982 is the Indian specification for polyethylene for safe use in contact with foodstuffs, pharmaceuticals and drinking water. It applies to the raw material. OPaL states that T3804 meets IS 10146:1982, the positive list of constituents in IS 10141, and US FDA 21 CFR 177.1520. These are the supplier’s statements about the resin, not certifications of a finished tank.',
          },
          {
            type: 'p',
            text: 'IS 12701:1996 is the Indian standard for rotationally moulded polyethylene water storage tanks. Among other things, it requires that:',
          },
          {
            type: 'ul',
            items: [
              'the material does not give the water any taste, colour or smell, and is not toxic;',
              'the plastic contains only approved antioxidants;',
              'recycled material is limited to 10% of the maker’s own clean rework, with no other recycled material or filler;',
              'outdoor tanks contain 2–3% carbon black;',
              'the compounded material passes migration tests under IS 10146.',
            ],
          },
          { type: 'p', text: 'The standard designs tanks for water between 1°C and 50°C and does not cover underground use.' },
          {
            type: 'p',
            text: 'A tank may carry the ISI mark for IS 12701 only if its maker holds a licence from the Bureau of Indian Standards (BIS). The DORIS website makes no ISI claim. ISO 9001 certifies a company’s quality management system; it is not a product standard like IS 12701.',
          },
        ],
      },
      {
        heading: 'How to check a tank maker’s material claims',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Resin:** ask for the resin grade, the supplier and the data sheet. A maker that knows its material can tell you.',
              '**“Food grade”:** treat the phrase on its own with care. Ask which standard it refers to, and whether it covers the resin or the finished tank.',
              '**“Virgin” material:** IS 12701 allows up to 10% of the maker’s own clean rework and no other recycled material.',
              '**ISI claims:** ask for the BIS licence number.',
              '**Warranty:** ask for the written warranty card and read what it excludes.',
            ],
          },
        ],
      },
      {
        heading: 'Caring for an LLDPE tank',
        blocks: [
          {
            type: 'ul',
            items: [
              'Keep the water below 50°C.',
              'Use a nylon brush, not a wire one, and avoid solvents, kerosene and acids.',
              'Keep the lid closed.',
              'Stand the tank on a firm, level base.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is an LLDPE tank a plastic water tank?',
        answer:
          'Yes. LLDPE (linear low-density polyethylene) is a plastic, so an LLDPE tank is a plastic water tank. DORIS water tanks are moulded from LLDPE.',
      },
      {
        question: 'Is LLDPE safe for drinking water?',
        answer:
          'IS 10146 is the Indian specification for polyethylene for safe contact with drinking water. Ask the tank maker which standard its resin meets and who states it. For DORIS, the resin supplier OPaL states that T3804 meets IS 10146:1982.',
      },
      {
        question: 'What is the difference between LLDPE and HDPE?',
        answer: 'Both are polyethylene. HDPE is denser and stiffer, while LLDPE is more flexible and tougher.',
      },
      {
        question: 'The data sheet says 117°C. Can the tank hold hot water?',
        answer:
          'No. The Vicat softening point of 117°C is a laboratory test of the resin, not a working temperature. IS 12701 designs polyethylene water tanks for water up to 50°C.',
      },
    ],
    sources: [
      'OPaL, OPaLene LLDPE T3804 product data sheet (PARC/2022/06-02), as published on the DORIS website',
      '[IS 12701:1996 with amendments](https://law.resource.org/pub/in/bis/S03/is.12701.1996.pdf): clauses 1.1, 1.1.1, 3.1, 4.1–4.3 and 7.6',
      'DORIS product pages: layer descriptions, the Easy Clean weight and the 4 Layer Foam insulation',
    ],
  },
  {
    // GEO-049, spec of 16 December 2026 (facts: GEO-049_sales_answers.md and lib/products.ts).
    // Prices approved by Management for this guide, including GST. Free delivery in Malappuram and Kozhikode districts only (Management, 18 Dec 2026).
    // GEO-053, 17 December 2026: gate G6 closed (owner): the 2-layer 5,000 L tank is 1,850 × 2,000 mm.
    // Set reviewedDate to the Production release date.
    slug: '5000-litre-water-tank',
    reviewedDate: '2026-12-18',
    metaTitle: '5,000 Litre Water Tank: Price, Size, Weight and Uses | DORIS',
    metaDescription:
      'DORIS 5,000 L water tank prices, size (1,850 × 2,000 mm), weight, and how many people or flats it serves. Made to order in Manjeri, Kerala.',
    title: '5,000 litre water tank: price, size and who it suits',
    shortAnswer:
      'a 5,000 L tank holds about one and a half days of water for 24 people, such as six flats of four, at the IS 1172 planning figure of 135 L per person per day. The round DORIS 3 Layer 5,000 L tank is 1,850 mm across and 2,000 mm high. When full it weighs over 5 tonnes, so it needs a firm, level base. DORIS makes it to order in Manjeri, Kerala, in 2-layer and 3-layer versions.',
    sections: [
      {
        heading: 'How many people does a 5,000 L tank serve?',
        blocks: [
          {
            type: 'p',
            text: 'IS 1172:1993 gives planning figures of 135 to 200 L per person per day for city homes with flush toilets. At those figures:',
          },
          {
            type: 'table',
            caption: 'How long a full 5,000 L tank lasts',
            columns: ['People', 'Daily use at 135 L each', 'Daily use at 200 L each', 'Days at 135 L', 'Days at 200 L'],
            rows: [
              ['10', '1,350 L', '2,000 L', '3.7', '2.5'],
              ['15', '2,025 L', '3,000 L', '2.5', '1.7'],
              ['20', '2,700 L', '4,000 L', '1.9', '1.3'],
              ['25', '3,375 L', '5,000 L', '1.5', '1.0'],
              ['30', '4,050 L', '6,000 L', '1.2', '0.8'],
              ['40', '5,400 L', '8,000 L', '0.9', '0.6'],
            ],
          },
          {
            type: 'p',
            text: '**Tank size = people × litres per person per day × days of storage.** For example, a building of six flats with four people each (24 people) uses about 3,240 L a day at 135 L each, so a 5,000 L tank lasts about 1.5 days. At 200 L each it uses 4,800 L, and the tank lasts about a day.',
          },
        ],
      },
      {
        heading: 'Size and weight',
        blocks: [
          {
            type: 'table',
            caption: 'DORIS 5,000 L tank',
            columns: ['', '3 layer', '2 layer'],
            rows: [
              ['Outside size', '1,850 mm diameter × 2,000 mm high', '1,850 mm diameter × 2,000 mm high'],
              ['Empty weight', '125 kg', '106 kg'],
              ['Full weight (approx.)', '5,125 kg', '5,106 kg'],
            ],
          },
          {
            type: 'ul',
            items: [
              'A litre of water weighs about 1 kg, so a full tank puts over 5 tonnes on its base.',
              'Place it on a firm, level base that supports the whole bottom of the tank.',
              'On a roof or a raised slab, ask a structural engineer to confirm the slab can carry the load before installing.',
              'Leave room above the tank to open the lid and connect the pipes.',
            ],
          },
          // GEO-053: AI-rendered size diagrams supplied by the Growth Manager. Caption them as illustrations, never as photos.
          {
            type: 'img',
            images: [
              {
                src: '/images/guides/5000-litre/size-diagram-5000l-white-3-layer.webp',
                alt: 'Size diagram of the white DORIS Premium 3 Layer 5,000 L tank: 1,850 mm across and 2,000 mm high',
                caption: 'Size diagram (illustration)',
                width: 1200,
                height: 1200,
              },
              {
                src: '/images/guides/5000-litre/size-diagram-5000l-black-2-layer.webp',
                alt: 'Size diagram of the black DORIS Premium 2 Layer 5,000 L tank: 1,850 mm across and 2,000 mm high',
                caption: 'Size diagram (illustration)',
                width: 1200,
                height: 1200,
              },
            ],
          },
        ],
      },
      {
        heading: 'One 5,000 L tank or two smaller ones?',
        blocks: [
          {
            type: 'table',
            caption: 'Footprint compared, using DORIS published sizes',
            columns: ['Option', 'Total storage', 'Tanks', 'Floor area of the tanks'],
            rows: [
              ['One 5,000 L (3 layer)', '5,000 L', '1 tank, 1,850 mm across, 2,000 mm high', 'about 2.7 m²'],
              ['Two 3,000 L', '6,000 L', '2 tanks, each 1,550 mm across, 1,692 mm high', 'about 3.8 m²'],
              ['Two 2,000 L', '4,000 L', '2 tanks, each 1,325 mm across, 1,564 mm high', 'about 2.8 m²'],
            ],
          },
          {
            type: 'p',
            text: 'One large tank needs less floor area for the storage it gives and fewer pipe connections. Two smaller tanks are lower and lighter one at a time, and one can be cleaned while the other stays in use.',
          },
        ],
      },
      {
        heading: 'What it is used for',
        blocks: [
          {
            type: 'ul',
            items: [
              'Water storage for flats, apartment buildings and large homes',
              'Irrigation and farm water',
              'Water for construction sites',
            ],
          },
          {
            type: 'p',
            text: 'For oil or chemicals, call DORIS first: whether a polyethylene tank is suitable depends on the exact substance. Never use a tank that has held oil or chemicals for drinking water.',
          },
        ],
      },
      {
        heading: 'Colours and layers',
        blocks: [
          {
            type: 'table',
            caption: 'DORIS 5,000 L versions',
            columns: ['Version', 'Colours'],
            rows: [
              ['3 layer', 'White, Yellow (see [Premium 3 Layer White](/products/overhead-water-tank))'],
              ['2 layer', 'Black, Blue, Brown (see [Black](/products/black-2-layer-tank) and [Blue](/products/blue-2-layer-tank))'],
            ],
          },
          {
            type: 'p',
            text: 'All DORIS Premium 2 and 3 layer tanks, in every colour, are moulded from 100% virgin, food-grade LLDPE and carry a 10-year replacement guarantee. Terms are on the DORIS guarantee card.',
          },
          { type: 'p', text: 'The 5,000 L tank is made to order. Call DORIS for the current lead time.' },
        ],
      },
      {
        heading: 'Price',
        blocks: [
          {
            type: 'table',
            caption: 'DORIS 5,000 L prices, including GST, December 2026',
            columns: ['Version', 'Price per litre', '5,000 L tank'],
            rows: [
              ['3 layer, White or Yellow', '₹7.90', '₹39,500'],
              ['2 layer, Black', '₹6.90', '₹34,500'],
              ['2 layer, Blue or Brown', '₹7.10', '₹35,500'],
            ],
          },
          {
            type: 'p',
            text: 'Prices include GST. Delivery is free in Malappuram and Kozhikode districts. Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering.',
          },
          { type: 'p', text: 'For every DORIS tank size and the septic tanks, see the [DORIS water tank price list](/guides/water-tank-price-list).' },
        ],
      },
      {
        heading: 'Delivery',
        blocks: [
          {
            type: 'p',
            text: 'DORIS delivers the 5,000 L tank free of charge in Malappuram and Kozhikode districts, directly from its factory in Manjeri. In other districts, order from a shop that sells DORIS; the district pages list them.',
          },
          // Gate G4 closed 16 December 2026 (Management): photo 1 Nilambur, photo 2 Manjeri; both customers agreed.
          {
            type: 'img',
            images: [
              {
                src: '/images/guides/5000-litre/delivery-5000l-black-1.jpg',
                alt: 'Two black DORIS water tanks standing under trees, with a DORIS pickup truck beside them',
                caption: 'Two DORIS 5,000 L tanks delivered, Nilambur',
                width: 960,
                height: 1280,
              },
              {
                src: '/images/guides/5000-litre/delivery-5000l-black-2.jpg',
                alt: 'A black DORIS water tank, still wrapped in plastic, under a shed roof',
                caption: 'DORIS 5,000 L tank delivered, Manjeri',
                width: 960,
                height: 1280,
              },
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'How many flats can a 5,000 litre tank serve?',
        answer:
          'At 135 L per person per day, a full 5,000 L tank gives about a day and a half of water to six flats of four people. At 200 L per person it lasts about a day.',
      },
      {
        question: 'How heavy is a full 5,000 litre tank?',
        answer:
          'Over 5 tonnes: about 5,000 kg of water plus the tank (125 kg for the 3 layer, 106 kg for the 2 layer). Have the base or slab checked before installing.',
      },
      {
        question: 'What size is a 5,000 litre tank?',
        answer: 'The round DORIS 5,000 L tank, 3 layer or 2 layer, is 1,850 mm in diameter and 2,000 mm high.',
      },
      {
        question: 'Can I use a 5,000 litre tank for irrigation?',
        answer: 'Yes. DORIS 5,000 L tanks are used for irrigation and farm water as well as for drinking-water storage.',
      },
      {
        question: 'How much does a DORIS 5,000 litre tank cost?',
        answer:
          'From ₹34,500 for the 2 layer black to ₹39,500 for the 3 layer white or yellow, including GST, with free delivery in Malappuram and Kozhikode districts. Call DORIS to confirm.',
      },
    ],
    // Gate G5 closed: approved by Management as written, 16 December 2026.
    malayalamSummary:
      'DORIS 5,000 ലിറ്റർ വാട്ടർ ടാങ്ക് മലപ്പുറം ജില്ലയിലെ മഞ്ചേരിയിൽ ഓർഡർ അനുസരിച്ച് നിർമ്മിക്കുന്നു. 2 ലെയർ, 3 ലെയർ ടാങ്കുകൾ ലഭ്യമാണ്. ആറ് ഫ്ലാറ്റുകളിലെ 24 പേർക്ക് ഏകദേശം ഒന്നര ദിവസത്തേക്കുള്ള വെള്ളം ഇതിൽ സൂക്ഷിക്കാം. വിലയും ഡെലിവറിയും അറിയാൻ WhatsApp-ൽ ഞങ്ങളെ ബന്ധപ്പെടുക.',
    sources: [
      is1172Source,
      'DORIS product pages: dimension tables',
      'DORIS Sales, 16 December 2026: weights, versions, colours, delivery and prices',
      'DORIS, 17 December 2026: 2-layer outside size, material and guarantee',
    ],
  },
  {
    // GEO-054, brief of 17 December 2026 (growth/GEO-054/GEO-054_septic_install_guide_brief.md).
    // Ported from the Management-requested draft D:/DORIS/website/septic-install-guide (build_install_guide.py).
    // Values confirmed by the technical team and Management, 17 December 2026 (brief Updates 2 to 4).
    // D2: 2,400 mm long and 790 mm to the lid top (lib/products.ts keeps the 780 mm diameter).
    // GEO-069 (22 Dec 2026): inlet and outlet pipe 4 inch (100 mm), Management: "100 mm pipe, correct it".
    // Set reviewedDate to the release date.
    slug: 'septic-tank-installation-guide',
    reviewedDate: '2026-12-22',
    metaTitle: 'How to Install a Septic Tank, Step by Step: D Series | DORIS',
    metaDescription:
      'Eight steps to install a DORIS D Series septic tank: choose the spot, dig, lay a level base, lower the tank, connect the pipes, then fill water and backfill in turns.',
    title: 'How to install a DORIS D Series septic tank',
    shortAnswer:
      'choose firm ground that does not flood, dig a pit wider than the tank on every side, lay a level concrete base, lower the tank slowly in soft slings, and connect the pipes. Then fill water and backfill in turns, never backfilling around an empty tank, and finish with the lids at ground level. In Kerala’s municipalities, the tank must be at least 7.5 m from any well used for drinking or household water, and at least 1.2 m from the plot boundary.',
    sections: [
      {
        heading: 'Before you start',
        blocks: [
          {
            type: 'img',
            images: [
              {
                src: '/images/guides/septic-installation/doris-d2-septic-tank.webp',
                alt: 'DORIS D2 septic tank with two round manhole lids, one marked DORIS and one marked D2, 2,400 mm long and 790 mm high to the lid top',
                caption: 'DORIS D2 septic tank, 2,400 mm long and 790 mm high to the lid top',
                width: 1200,
                height: 1200,
              },
            ],
          },
          {
            type: 'p',
            text: 'This guide is for home owners, plumbers and site engineers fitting a DORIS [D Series](/products/septic-tank) heavy-duty septic tank. The drawings are not to scale, and dimensions are in mm.',
          },
          {
            type: 'p',
            text: '**The one rule: never backfill around an empty tank.** Fill water and backfill in turns, so the pressure inside and outside stays balanced.',
          },
          { type: 'p', text: 'D Series sizes:' },
          {
            type: 'ul',
            items: [
              'D3, 15–20 flushes: 2,150 mm long, 700 mm diameter',
              'D2, 25–35 flushes: 2,400 mm long, 780 mm diameter',
              'D1, 35–45 flushes: 2,500 mm long, 850 mm diameter',
            ],
          },
          { type: 'p', text: '**You will need:**' },
          {
            type: 'ul',
            items: [
              'DORIS D Series septic tank',
              'Concrete for the PCC base',
              'Clean sand, M-sand, soft stone-free soil, or washed 6–12 mm aggregate for backfill',
              '4 inch (100 mm) PVC pipe and fittings for the inlet and outlet',
              'Crane or chain block, with soft lifting slings',
              'Spirit level and measuring tape',
              'Water supply with a hose',
              'Hand rammer for tamping',
            ],
          },
          { type: 'p', text: '**Check first:**' },
          {
            type: 'ul',
            items: [
              'The right tank model for your household: see the [septic tank size guide](/guides/septic-tank-size-guide) or ask DORIS',
              'The distance rules: in Kerala’s municipalities, at least 7.5 m from any well used for drinking or household water, and at least 1.2 m from the plot boundary. In a panchayat, confirm with the panchayat office.',
              'How high the ground water rises at your site (see “Wet or coastal sites” below)',
              // GEO-068.
              'The layout and the soak pit: see the [septic tank design guide](/guides/septic-tank-design)',
            ],
          },
        ],
      },
      {
        heading: 'Step 1: Choose the spot',
        blocks: [
          {
            type: 'p',
            text: 'Pick firm ground that does not flood, away from the well and as far as possible from the house. The cleaning truck must be able to reach the lids, the inlet run from the house should be short, and there must be room for the outlet to the soak pit. Mark the pit outline on the ground.',
          },
          {
            type: 'p',
            text: 'Rule 75(2)(iv) of the Kerala Municipality Building Rules, 2019 says no septic tank, soak pit, leach pit, refuse pit or earth closet may be built within 7.5 m of any existing well used for drinking or household water, or within 1.2 m of the plot boundaries. The 7.5 m rule therefore covers the soak pit as well as the tank.',
          },
          {
            type: 'p',
            text: 'Neither rule sets a distance from the house. IS 2470 (Part 1):1985, clause 3.3.1, says the tank should be open to the sky, placed as far as possible from the outside wall of the building, kept out of swampy or flood-prone ground, and easy to reach for cleaning.',
          },
          {
            type: 'img',
            wide: true,
            images: [
              {
                src: '/images/guides/septic-installation/step-1-site-plan.svg',
                alt: 'Site plan: tank pit away from the well and as far as possible from the house, inlet from the house, outlet to the soak pit, road access for the cleaning truck.',
                caption: 'Fig. 1 · Site plan',
                width: 760,
                height: 470,
              },
            ],
          },
        ],
      },
      {
        heading: 'Step 2: Dig the pit',
        blocks: [
          {
            type: 'p',
            text: 'Dig at least 300 mm (1 ft) wider than the tank on every side. The depth D is the tank height to the top of the lid (H) plus the base, so the lids finish at ground level. For the D2, H is 790 mm (the tank is 2,400 mm long); for the D3 and D1, ask DORIS. Do not dig deeper than D: there are no riser extensions, so a deeper pit leaves the lids buried. Keep the walls straight. In loose or sandy soil, support the sides so they cannot cave in onto the tank.',
          },
          {
            type: 'img',
            wide: true,
            images: [
              {
                src: '/images/guides/septic-installation/step-2-pit-section.svg',
                alt: 'Cross-section of the pit before the tank goes in: 300 mm clearance each side of the tank width W, depth D equal to tank height H plus a 100 mm PCC base.',
                caption: 'Fig. 2 · Section B–B across the pit',
                width: 640,
                height: 400,
              },
            ],
          },
        ],
      },
      {
        heading: 'Step 3: Make a level base',
        blocks: [
          {
            type: 'p',
            text: 'Lay a PCC (plain cement concrete) bed, 100 mm thick, over the whole pit floor, on firm, compacted ground. Check it with a spirit level in both directions. It must be flat and free of stones, roots and sharp objects, so the tank bears evenly along its full length.',
          },
          {
            type: 'img',
            wide: true,
            images: [
              {
                src: '/images/guides/septic-installation/step-3-base-detail.svg',
                alt: 'Base detail: a level 100 mm PCC bed over the whole compacted pit floor, checked with a spirit level both ways, with no stones or sharp objects.',
                caption: 'Fig. 3 · Base detail',
                width: 660,
                height: 300,
              },
            ],
          },
        ],
      },
      {
        heading: 'Step 4: Lower the tank',
        blocks: [
          {
            type: 'p',
            text: 'Lift with a crane or chain block, with soft slings round the tank body. Lower it slowly and level onto the base. Nobody stands in the pit while the tank is moving. Never drop, roll or drag the tank. Once it is down, check that it is level and set temporary wedges to hold it level while you fill.',
          },
          {
            type: 'img',
            wide: true,
            images: [
              {
                src: '/images/guides/septic-installation/step-4-lowering.svg',
                alt: 'Lowering: the tank hangs level in two soft slings from a chain block on a tripod and is lowered slowly onto the base; the pit is a no-entry zone while lifting.',
                caption: 'Fig. 4 · Lowering, elevation',
                width: 640,
                height: 440,
              },
            ],
          },
        ],
      },
      {
        heading: 'Step 5: Connect the pipes',
        blocks: [
          {
            type: 'p',
            text: 'Use 4 inch (100 mm) pipe for the inlet and outlet. Run the inlet from the house with a steady fall to the tank, and the outlet from the tank to the soak pit. Seal every joint. Lay the pipe runs now, but make the final connection to the tank only when the backfill reaches pipe level (step 7).',
          },
          {
            type: 'img',
            wide: true,
            images: [
              {
                src: '/images/guides/septic-installation/step-5-pipes-section.svg',
                alt: 'Section along the tank in the open pit: the 4 inch inlet run from the house falling to the tank, and the outlet run to the soak pit.',
                caption: 'Fig. 5 · Section A–A along the tank',
                width: 800,
                height: 400,
              },
            ],
          },
        ],
      },
      {
        heading: 'Step 6: Water first',
        blocks: [
          {
            type: 'p',
            text: 'Before any backfill, fill the tank with clean water to about 25%, in every chamber. Then check the level again. The weight of the water seats the tank and stops it moving when the backfill goes in.',
          },
          {
            type: 'img',
            wide: true,
            images: [
              {
                src: '/images/guides/septic-installation/step-6-water-25.svg',
                alt: 'Cross-section with the tank on its base, water filled to 25% and no backfill yet; a spirit level on the lid checks it is level.',
                caption: 'Fig. 6 · Section B–B, water to 25%',
                width: 640,
                height: 400,
              },
            ],
          },
        ],
      },
      {
        heading: 'Step 7: Water and backfill in turns',
        blocks: [
          {
            type: 'p',
            text: 'Raise the backfill and the water together, a stage at a time, in every chamber. Use clean sand, M-sand, soft stone-free soil, or washed 6–12 mm aggregate. Place it evenly all round in layers and tamp each layer by hand, leaving no voids. The backfill outside must never get ahead of the water inside. When the backfill reaches pipe level, connect the inlet and outlet, then carry on.',
          },
          {
            type: 'ol',
            items: [
              { text: 'Water 25%, then backfill to 25%.' },
              { text: 'Water 50%, then backfill to 50%.' },
              { text: 'Water 75%, then backfill to 75%.' },
              { text: 'Tank full, then backfill to the top.' },
            ],
          },
          {
            type: 'p',
            text: 'Why: the water inside pushes out and the soil outside pushes in. Rising together, they balance, and the tank keeps its shape.',
          },
          {
            type: 'img',
            wide: true,
            images: [
              {
                src: '/images/guides/septic-installation/step-7-water-backfill-balance.svg',
                alt: 'Cross-section at the half-way stage: water inside and backfill outside both at 50%; water pushes out and soil pushes in, so the pressures balance.',
                caption: 'Fig. 7 · Why it works: the pressures balance',
                width: 640,
                height: 400,
              },
            ],
          },
        ],
      },
      {
        heading: 'Step 8: Cover, settle and level',
        blocks: [
          {
            type: 'p',
            text: 'Cover the top with sand or soft soil, sprinkle water to settle it, top up where it sinks, and level the surface. The lids finish at ground level and must stay easy to open for cleaning: never bury them. Keep vehicles and heavy loads off the tank area.',
          },
          {
            type: 'img',
            wide: true,
            images: [
              {
                src: '/images/guides/septic-installation/step-8-finished-section.svg',
                alt: 'Cross-section of the finished tank: full of water, backfilled to ground level, top settled with water and levelled, lid at ground level, no vehicles over it.',
                caption: 'Fig. 8 · Section B–B, finished',
                width: 640,
                height: 400,
              },
            ],
          },
        ],
      },
      {
        heading: 'Never',
        blocks: [
          {
            type: 'ul',
            items: [
              'Backfill around an empty tank',
              'Use large stones, rubble or debris in the backfill',
              'Drop, roll or drag the tank',
              'Stand in the pit while the tank is lowered',
              'Bury the lids',
              'Drive or park over the tank',
            ],
          },
        ],
      },
      {
        heading: 'Wet or coastal sites',
        blocks: [
          {
            type: 'p',
            text: 'This is general practice for any buried septic tank. IS 2470 says surface and ground water must not get into a septic tank, and the tank should not go in swampy or flood-prone ground (clauses 3.1.1 and 3.3.1).',
          },
          { type: 'p', text: 'Where ground water rises close to the surface (coastal belts, paddy land, low-lying plots):' },
          {
            type: 'ul',
            items: [
              'Install in the dry season, when the water table is lowest.',
              'Keep the pit pumped dry while you lay the base and set the tank.',
              'Fill water and backfill in turns (steps 6 and 7): an empty tank in wet ground can float.',
              'Where ground water can rise above the base, anchor the tank, for example with straps to a concrete slab. Ask DORIS before you dig.',
              'Do not pump the tank out completely while the ground is waterlogged. Plan desludging for the dry season.',
              'Seal every pipe joint.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I backfill around an empty septic tank?',
        answer:
          'No. Fill the tank with water and backfill in turns, so the water inside and the soil outside rise together and the pressures balance.',
      },
      {
        question: 'How far must a septic tank be from a well in Kerala?',
        answer:
          'At least 7.5 m in municipal areas, under KMBR 2019 rule 75(2)(iv), and the same distance applies to the soak pit. In a panchayat, confirm with the panchayat office.',
      },
      {
        question: 'Should the septic tank lids be buried?',
        answer: 'No. The lids finish at ground level and must stay easy to open for cleaning.',
      },
    ],
    // Built from the draft's own Malayalam; reviewed, as Management confirmed on 17 December 2026.
    malayalamSummary:
      'DORIS D സീരീസ് സെപ്റ്റിക് ടാങ്ക് എങ്ങനെ ഫിറ്റ് ചെയ്യാം. പ്രധാന നിയമം: കാലി ടാങ്കിന് ചുറ്റും ഒരിക്കലും മണ്ണിടരുത്. വെള്ളവും മണ്ണും മാറി മാറി നിറയ്ക്കുക; അകത്തും പുറത്തുമുള്ള മർദ്ദം ഒരുപോലെ നിൽക്കും. D-യേക്കാൾ ആഴത്തിൽ കുഴിക്കരുത്: റൈസർ എക്സ്റ്റൻഷൻ ഇല്ല, ആഴം കൂടിയാൽ ലിഡ് മണ്ണിനടിയിലാവും. ഇൻലെറ്റിനും ഔട്ട്‌ലെറ്റിനും 4 ഇഞ്ച് പൈപ്പ് ഉപയോഗിക്കുക; ടാങ്കുമായുള്ള അവസാന കണക്ഷൻ ബാക്ക്ഫിൽ പൈപ്പിന്റെ ലെവലിൽ എത്തുമ്പോൾ മാത്രം. ലിഡ് തറനിരപ്പിൽ വരണം, ക്ലീനിംഗിന് എപ്പോഴും തുറക്കാൻ പറ്റണം. ഫിറ്റിംഗ് സംശയങ്ങൾക്ക് DORIS-നെ WhatsApp ചെയ്യൂ.',
    sources: [
      '[Kerala Municipality Building Rules, 2019](https://buildingpermit.lsgkerala.gov.in/Content/Rules/2019_kmbr.pdf): rule 75(2)(iv) (LSGD copy)',
      '[IS 2470 (Part 1):1985, *Installation of septic tanks: design criteria and construction*](https://law.resource.org/pub/in/bis/S03/is.2470.1.1985.pdf): clauses 3.1.1 and 3.3.1',
      'DORIS D Series product page: model sizes',
    ],
  },
  {
    // GEO-051 · 0.3, ticket and price table approved by Management on 18 December 2026 for a branch and
    // Preview. Every price comes from lib/price-list.ts. No guarantee, warranty, food-grade, ISO, rating,
    // "lowest", "cheapest" or "best price" wording on this page, and no free or direct delivery outside
    // Malappuram and Kozhikode districts. Set reviewedDate to the Production release date.
    // GEO-057 · C1, 20 December 2026: septic tanks in the title, a section by size and three FAQs.
    slug: 'water-tank-price-list',
    reviewedDate: '2026-12-20',
    // GEO-072: Kerala in the meta title, description and H1 (Management, 28 Dec 2026).
    metaTitle: 'Water Tank Price in Kerala: 500 L to 5,000 L Price List | DORIS',
    metaDescription: `Water tank prices in Kerala from DORIS, including GST: 500 L from ${rupees(p500.twoLayerBlack)}, 1,000 L from ${rupees(premium1000.twoLayerBlack)}, 5,000 L from ${rupees(premiumAt(5000).twoLayerBlack)}. DORIS factory prices from ${priceListEffectiveDate}; prices at shops can differ.`,
    title: 'DORIS water tank and septic tank price list',
    h1: 'DORIS water tank and septic tank price list, Kerala',
    shortAnswer: `a DORIS Premium 1,000 L overhead tank costs from ${rupees(premiumPrices[2].twoLayerBlack)} for the 2 Layer Black to ${rupees(premiumPrices[2].threeLayerWhite)} for the 3 Layer White, including GST. These are DORIS factory prices from ${priceListEffectiveDate}; prices at shops can differ. The tables below give the price of every DORIS tank from 500 L to 5,000 L, and of the septic tanks.`,
    sections: [
      {
        heading: 'Premium overhead water tank prices',
        blocks: [
          {
            type: 'table',
            caption: `DORIS Premium tank prices, including GST, from ${priceListEffectiveDate}`,
            columns: [
              'Size',
              '[3 Layer, White or Yellow](/products/overhead-water-tank)',
              '[2 Layer, Black](/products/black-2-layer-tank)',
              '[2 Layer, Blue](/products/blue-2-layer-tank)',
              '2 Layer, Brown',
            ],
            rows: premiumPrices.map((row) => [
              litresLabel(row.litres),
              rupees(row.threeLayerWhite),
              rupees(row.twoLayerBlack),
              rupees(row.twoLayerBlue),
              rupees(row.twoLayerBrown),
            ]),
          },
          {
            type: 'p',
            text: 'The 5,000 L tank is made to order. Other sizes are kept in stock. For the size and weight of the 5,000 L tank, see the [5,000 litre guide](/guides/5000-litre-water-tank). Not sure which tank you need? See [which water tank should I buy?](/guides/which-water-tank-to-buy).',
          },
        ],
      },
      {
        heading: 'Capsule, 4 Layer Foam and Cool Tank',
        blocks: [
          {
            type: 'table',
            caption: `Prices including GST, from ${priceListEffectiveDate}`,
            columns: ['Tank', '1,000 L', '1,500 L'],
            rows: otherTankPrices.map(({ name, litres1000, litres1500 }) => [name, rupees(litres1000), rupees(litres1500)]),
          },
        ],
      },
      {
        heading: 'Easy Clean 5 Layer',
        blocks: [
          {
            type: 'table',
            caption: `DORIS Easy Clean 1,000 L prices, including GST and stand, from ${priceListEffectiveDate}`,
            columns: ['Stand height', 'Price'],
            rows: easyCleanPrices.map(({ standHeight, price }) => [standHeight, rupees(price)]),
          },
        ],
      },
      waterTankPriceBySize,
      {
        heading: 'Septic tank price',
        blocks: [
          {
            type: 'p',
            text: `A DORIS septic tank costs from ${rupees(firstSeptic.price)} for the ${firstSeptic.model} to ${rupees(lastSeptic.price)} for the ${lastSeptic.model}, including GST.`,
          },
          {
            type: 'table',
            caption: `DORIS septic tank prices, including GST, from ${priceListEffectiveDate}`,
            columns: ['Model', 'Daily flushes', 'Price'],
            rows: septicPrices.map(({ model, dailyFlushes, price }) => [model, dailyFlushes, rupees(price)]),
          },
          { type: 'p', text: 'Septic tank prices do not include installation or excavation.' },
        ],
      },
      {
        heading: 'What the price includes',
        blocks: [
          {
            type: 'ul',
            items: [
              'All prices include GST.',
              'Every water tank comes with its lid and its inlet, outlet and valve fittings. The Easy Clean also comes with its stand.',
              'Septic tanks come with their lids and inlet and outlet fittings.',
              'These are DORIS factory prices. Prices at shops can differ.',
              'Prices can change. Call or WhatsApp DORIS on 095628 45000 to confirm before ordering.',
            ],
          },
        ],
      },
      {
        heading: 'Delivery',
        blocks: [
          {
            type: 'p',
            text: 'Delivery is free in [Malappuram](/water-tanks/malappuram) and [Kozhikode](/water-tanks/kozhikode) districts, directly from the DORIS factory in Manjeri. In other districts, buy from a shop that sells DORIS; the district pages list them:',
          },
          // The same district pages the footer links to, generated so a new district page appears here too.
          districtPageList,
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the price of a DORIS 1,000 litre water tank?',
        answer: `A Premium 1,000 L overhead tank costs from ${rupees(premiumPrices[2].twoLayerBlack)} for the 2 Layer Black to ${rupees(premiumPrices[2].threeLayerWhite)} for the 3 Layer White or Yellow, including GST. The 1,000 L 4 Layer Foam and Cool Tank cost ${rupees(otherTankPrices[1].litres1000)}, the Capsule ${rupees(otherTankPrices[0].litres1000)}, and the Easy Clean 5 Layer from ${rupees(easyCleanPrices[0].price)} with its stand.`,
      },
      { question: 'Do these prices include GST?', answer: 'Yes. Every price on this page includes GST.' },
      {
        question: 'Is delivery free?',
        answer:
          'Delivery is free in Malappuram and Kozhikode districts. In other districts, buy from a shop that sells DORIS; the district pages list them.',
      },
      {
        question: 'Will a shop charge the same price?',
        answer: 'Not always. These are DORIS factory prices, and prices at shops can differ.',
      },
      {
        question: 'Does the septic tank price include installation?',
        answer: 'No. Septic tank prices do not include installation or excavation.',
      },
      premiumSizeFaq(500),
      premiumSizeFaq(2000),
      { question: 'What is the price of a DORIS septic tank?', answer: septicPriceAnswer },
    ],
    // Approved by Management as written, 18 December 2026 (ticket section 5).
    malayalamSummary:
      'DORIS വാട്ടർ ടാങ്കുകളുടെയും സെപ്റ്റിക് ടാങ്കുകളുടെയും GST ഉൾപ്പെടെയുള്ള വില ഈ പേജിൽ കാണാം. 1,000 ലിറ്റർ പ്രീമിയം ടാങ്കിന് 2 ലെയർ ബ്ലാക്കിന് ₹6,962 മുതൽ 3 ലെയർ വൈറ്റിന് ₹8,850 വരെയാണ് വില. മലപ്പുറം, കോഴിക്കോട് ജില്ലകളിൽ ഡെലിവറി സൗജന്യമാണ്. മറ്റ് ജില്ലകളിൽ DORIS വിൽക്കുന്ന കടകളിൽ നിന്ന് വാങ്ങാം. ഇവ ഫാക്ടറി വിലകളാണ്; കടകളിലെ വില വ്യത്യാസപ്പെടാം. വില ഉറപ്പാക്കാൻ 095628 45000 എന്ന നമ്പറിൽ വിളിക്കുക.',
    sources: ['DORIS price sheet, effective 1 December 2026; DORIS product pages for sizes and flush ratings.'],
  },
  {
    // GEO-051 · 0.4. Ticket growth/GEO-051/GEO-051_comparison_guide_codex_ticket.md, approved by Management
    // for a branch and Preview on 18 December 2026. Every rupee figure comes from lib/price-list.ts and the
    // sizing table is calculated below. No delivery, stock or "what comes with a tank" wording of its own:
    // the page links to the price list for those. Set reviewedDate to the Production release date.
    slug: 'which-water-tank-to-buy',
    reviewedDate: '2026-12-19',
    metaTitle: 'Which Water Tank Should I Buy? Sizes, Layers and Prices, Kerala | DORIS',
    metaDescription:
      'How to choose a water tank for a Kerala home: what size for your family, how many layers, round or capsule, and DORIS prices for 1,000 L. Made in Manjeri.',
    title: 'Which water tank should I buy?',
    shortAnswer:
      'choose the size first, then the wall, then the shape. At 135 L per person per day, a full 1,000 L tank lasts a family of four about 1.9 days and a family of five about 1.5 days; it depends on how much water you use. Among DORIS tanks, the Premium 3 Layer has a UV-stabilised outer layer, the Premium 2 Layer in black or blue costs less, the Capsule suits spaces with limited height, and the 4 Layer Foam has 50 mm of PUF insulation.',
    sections: [
      {
        heading: 'What size water tank do I need?',
        blocks: [
          {
            type: 'p',
            text: 'Multiply the number of people by the litres each uses in a day, then by the days of storage you want. Indian Standard IS 1172:1993 gives planning figures of 135 to 200 L per person per day for city homes with flush toilets, depending on the type of housing.',
          },
          { type: 'p', text: '**Tank size = people × litres per person per day × days of storage**' },
          {
            type: 'table',
            caption: 'Daily water use and the DORIS tank size that covers it, at 135 L per person per day',
            columns: ['People', 'Daily use at 135 L each', 'Daily use at 200 L each', 'Smallest size for one day', 'Smallest size for two days'],
            rows: sizingPeople.map((people) => [
              String(people),
              litresLabel(people * 135),
              litresLabel(people * 200),
              litresLabel(smallestTankFor(people * 135)),
              litresLabel(smallestTankFor(people * 135 * 2)),
            ]),
          },
          {
            type: 'p',
            text: 'These are planning figures. If you use closer to 200 L each, or your supply is irregular, go one size up. For more on the 1,000 L size, see the [1,000 litre guide](/guides/1000-litre-water-tank-size-guide). For flats and larger buildings, see the [5,000 litre guide](/guides/5000-litre-water-tank).',
          },
        ],
      },
      {
        heading: 'How many layers does a water tank need?',
        blocks: [
          { type: 'p', text: 'The layers are the layers of the tank wall. DORIS makes tanks with two, three, four and five layers.' },
          {
            type: 'ul',
            items: [
              '[Premium 2 Layer](/products/black-2-layer-tank): two layers, in black or [blue](/products/blue-2-layer-tank), also made in brown. UV-stabilised for outdoor use.',
              '[Premium 3 Layer](/products/overhead-water-tank): three layers, white, also made in yellow, with a UV-stabilised outer layer.',
              '[Premium 4 Layer Foam](/products/four-layer-foam-tank): four layers with 50 mm of PUF insulation that reduces heat transfer through the wall.',
              '[Cool Tank](/products/cool-tank): four layers, with a cooling layer designed to limit changes in water temperature in hot conditions.',
              '[Easy Clean](/products/easy-clean-tank): five layers, with two light-blocking layers designed to limit sunlight entering the tank, a curved base and a bottom drain.',
            ],
          },
          {
            type: 'p',
            text: 'Whatever the number of layers, keep the lid closed and inspect and clean the tank regularly. See [how to clean a water tank at home](/guides/how-to-clean-water-tank).',
          },
        ],
      },
      {
        heading: 'Round tank or capsule tank?',
        blocks: [
          {
            type: 'p',
            text: 'Measure the space before you choose. A round DORIS Premium 3 Layer 1,000 L tank is 1,080 mm across and 1,180 mm high. The [Premium Capsule](/products/capsule-tank) lies on its side: the 1,000 L capsule is 1,500 mm long, 920 mm wide and 1,035 mm high, so it suits spaces with limited height. Leave room above the tank to open the lid and connect the pipes.',
          },
        ],
      },
      {
        heading: 'Which DORIS water tanks can I choose from?',
        blocks: [
          {
            type: 'table',
            caption: `DORIS water tanks: layers, colours, sizes and the price of the 1,000 L size, including GST, from ${priceListEffectiveDate}`,
            columns: ['Tank', 'Layers', 'Colours', 'Sizes', '1,000 L price'],
            rows: [
              [
                '[Premium 2 Layer](/products/black-2-layer-tank)',
                '2',
                'Black, blue, brown',
                '500 L to 5,000 L, seven sizes',
                `Black ${rupees(premium1000.twoLayerBlack)}, blue ${rupees(premium1000.twoLayerBlue)}, brown ${rupees(premium1000.twoLayerBrown)}`,
              ],
              ['[Premium 3 Layer](/products/overhead-water-tank)', '3', 'White, yellow', '500 L to 5,000 L, seven sizes', rupees(premium1000.threeLayerWhite)],
              ['[Premium Capsule](/products/capsule-tank)', '3', 'White', '1,000 L and 1,500 L', rupees(otherTankPrice('Premium Capsule').litres1000)],
              ['[Premium 4 Layer Foam](/products/four-layer-foam-tank)', '4', 'White', '1,000 L and 1,500 L', rupees(otherTankPrice('Premium 4 Layer Foam').litres1000)],
              ['[Cool Tank](/products/cool-tank)', '4', 'White', '1,000 L and 1,500 L', rupees(otherTankPrice('Cool Tank').litres1000)],
              [
                '[Easy Clean](/products/easy-clean-tank)',
                '5',
                'White',
                '1,000 L',
                `${rupees(Math.min(...easyCleanPrices.map(({ price }) => price)))} to ${rupees(Math.max(...easyCleanPrices.map(({ price }) => price)))} with its stand, by stand height`,
              ],
            ],
          },
          {
            type: 'p',
            text: 'These are DORIS factory prices, including GST. Prices at shops can differ. For every size, see the [DORIS water tank price list](/guides/water-tank-price-list).',
          },
        ],
      },
      {
        heading: 'Where can I buy a DORIS water tank?',
        blocks: [
          {
            type: 'p',
            text: 'DORIS tanks are made in Manjeri, Malappuram. For delivery terms and what comes with each tank, see the [price list](/guides/water-tank-price-list). To find a shop, see the district pages:',
          },
          // The same generated list as the price list's Delivery section.
          districtPageList,
        ],
      },
    ],
    faqs: [
      {
        question: 'What size water tank does a family of four need?',
        answer:
          'At 135 L per person per day, a family of four uses 540 L a day. A 750 L tank covers one day and a 1,500 L tank covers two. A full 1,000 L tank lasts about 1.9 days.',
      },
      {
        question: 'Should I buy a 2 layer or a 3 layer water tank?',
        answer: `Both DORIS tanks are UV-stabilised for outdoor use. The 3 Layer adds a third layer to the wall. The 2 Layer in black or blue costs less: a 1,000 L tank is ${rupees(premium1000.twoLayerBlack)} in black and ${rupees(premium1000.threeLayerWhite)} as a 3 Layer in white, including GST. These are DORIS factory prices; prices at shops can differ.`,
      },
      {
        question: 'Which water tank fits a low loft or a space with limited height?',
        answer: 'The DORIS Premium Capsule lies on its side. The 1,000 L capsule is 1,035 mm high, against 1,180 mm for the round 1,000 L tank.',
      },
      {
        question: 'What colours do DORIS water tanks come in?',
        answer:
          'The Premium 2 Layer comes in black, blue and brown. The Premium 3 Layer comes in white and yellow. The Capsule, 4 Layer Foam, Cool Tank and Easy Clean are white.',
      },
    ],
    // Approved by Management as written, 18 December 2026 (ticket section 5).
    malayalamSummary:
      'വീടിന് ഏത് വാട്ടർ ടാങ്ക് വേണമെന്ന് തീരുമാനിക്കാൻ ആദ്യം വലുപ്പം, പിന്നെ ലെയറുകൾ, പിന്നെ ആകൃതി നോക്കുക. ഒരാൾക്ക് ദിവസം 135 ലിറ്റർ എന്ന കണക്കിൽ നാലുപേരുള്ള കുടുംബത്തിന് 1,000 ലിറ്റർ ടാങ്ക് ഏകദേശം 1.9 ദിവസത്തേക്ക് മതിയാകും. DORIS 2, 3, 4, 5 ലെയർ ടാങ്കുകൾ നിർമ്മിക്കുന്നു. ഉയരം കുറഞ്ഞ സ്ഥലങ്ങൾക്ക് ക്യാപ്സ്യൂൾ ടാങ്ക് അനുയോജ്യമാണ്. എല്ലാ വലുപ്പങ്ങളുടെയും വില പ്രൈസ് ലിസ്റ്റിൽ കാണാം.',
    sources: [
      is1172Source,
      'DORIS product pages for sizes, layers and dimensions',
      'DORIS price sheet, effective 1 December 2026',
    ],
  },
  {
    // GEO-051 · 0.5. Ticket growth/GEO-051/GEO-051_septic_guide_codex_ticket.md, approved by Management for a
    // branch and Preview on 18 December 2026 ("Approve both"). Prices come from septicPrices in lib/price-list.ts.
    // No warranty line (Management: "build the septic guide without the warranty line"), and nothing about how
    // long either type lasts or about concrete tanks leaking. Set reviewedDate to the Production release date.
    // GEO-057 · C4, 20 December 2026: the readymade section and the PVC FAQ.
    slug: 'plastic-vs-concrete-septic-tank',
    reviewedDate: '2026-12-20',
    metaTitle: 'Plastic or Concrete Septic Tank? A Guide for Kerala Homes | DORIS',
    metaDescription:
      'How a moulded plastic septic tank differs from one built on site in concrete: sizing, price, wet ground, coastal areas and where each fits. With DORIS septic tank prices.',
    title: 'Plastic or concrete septic tank?',
    shortAnswer:
      'both work when they are sized and installed correctly. DORIS plastic septic tanks are moulded in a factory, come in set sizes and have a published price. A concrete tank is usually built on site, so its size and cost depend on the site. Choose a plastic tank if one of the set sizes covers your daily flushes and no vehicle will pass over it. In ground where water can rise, follow the wet-ground rules in the DORIS D Series installation guide, because an empty tank in wet ground can float; ask DORIS before you install a UG Series tank there.',
    sections: [
      {
        heading: 'What is the difference between a plastic and a concrete septic tank?',
        blocks: [
          {
            type: 'p',
            text: 'A DORIS plastic septic tank is moulded from polyethylene in the factory in Manjeri. You dig the pit, set the tank in and connect the pipes.',
          },
          { type: 'p', text: 'A concrete septic tank is usually built on site. Its size and its cost depend on the site and the builder.' },
          {
            type: 'p',
            text: 'Both do the same job: they hold the waste while it breaks down naturally, and both need emptying from time to time. See [how to choose a septic tank size](/guides/septic-tank-size-guide) for when to empty a tank and what should not go into it.',
          },
        ],
      },
      {
        heading: 'What is a readymade septic tank?',
        blocks: [
          {
            type: 'p',
            text: 'A readymade septic tank is made in a factory and arrives as a finished tank, instead of being built on site. The DORIS [D Series](/products/septic-tank) and [UG Series](/products/septic-tank-ug-series) are readymade plastic septic tanks, moulded from polyethylene in Manjeri.',
          },
        ],
      },
      {
        heading: 'What does a plastic septic tank cost?',
        blocks: [
          septicPriceTable,
          { type: 'p', text: 'These are DORIS factory prices. Prices at shops can differ. They do not include installation or excavation.' },
          {
            type: 'p',
            text: 'A concrete tank built on site is usually priced by the builder. To compare, ask for a written quote for a tank sized for the same number of users, and ask what the quote includes.',
          },
        ],
      },
      {
        heading: 'Which size do I need?',
        blocks: [
          {
            type: 'p',
            text: 'DORIS rates its septic tanks by the number of toilet flushes in a day. Count the flushes your building uses in a day and pick the model whose range covers it. If you are between sizes, ask DORIS before you order. The [septic tank size guide](/guides/septic-tank-size-guide) shows how to work it out.',
          },
        ],
      },
      {
        heading: 'Can a plastic septic tank be used in wet ground?',
        blocks: [
          { type: 'p', text: 'A DORIS D Series tank can, with care. The DORIS guide to installing a D Series tank gives these rules for wet ground:' },
          {
            type: 'ul',
            items: [
              'Install in the dry season, when the water table is lowest.',
              'Fill water and backfill in turns: an empty tank in wet ground can float.',
              'Where ground water can rise above the base, anchor the tank, for example with straps to a concrete slab. Ask DORIS before you dig.',
              'Do not pump the tank out completely while the ground is waterlogged. Plan desludging for the dry season.',
            ],
          },
          {
            type: 'p',
            text: 'See the full [septic tank installation guide](/guides/septic-tank-installation-guide). For a UG Series tank in wet ground, ask DORIS before you dig.',
          },
        ],
      },
      {
        heading: 'Which septic tank suits coastal areas?',
        blocks: [
          {
            type: 'p',
            text: 'The [DORIS UG Series](/products/septic-tank-ug-series) is a single-moulded, three-chamber polyethylene tank made from salt-resistant, non-degradable plastic suitable for saline areas.',
          },
        ],
      },
      {
        heading: 'Where should a plastic septic tank not be used?',
        blocks: [
          {
            type: 'ul',
            items: [
              'Under a driveway or car porch. Do not drive or park over the tank.',
              `Where the building uses more flushes in a day than the largest tank is rated for. The largest DORIS septic tank, the UGS 4, is rated for 70 to 80 flushes a day.`,
              'Closer to a well or a boundary than the building rules allow. See [where the tank can go](/guides/septic-tank-size-guide).',
            ],
          },
          { type: 'p', text: 'Before you choose either type, ask your municipality or panchayat what it requires for your building.' },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a plastic septic tank better than a concrete one?',
        answer:
          'Both work when they are sized and installed correctly. DORIS plastic septic tanks are factory-moulded, come in set sizes and have a published price. A concrete tank is usually built on site, so its size and cost depend on the site.',
      },
      { question: 'What is the price of a DORIS septic tank?', answer: septicPriceAnswer },
      {
        question: 'Can a plastic septic tank float?',
        answer:
          'An empty tank in wet ground can float. Fill water and backfill in turns, and where ground water can rise above the base, anchor the tank. Do not pump it out completely while the ground is waterlogged.',
      },
      {
        question: 'Can I park a car over a plastic septic tank?',
        answer: 'No. Do not drive or park over the tank, and do not install it under a driveway or car porch.',
      },
      {
        question: 'Which DORIS septic tank is for coastal areas?',
        answer: 'The UG Series is made from salt-resistant, non-degradable plastic suitable for saline areas.',
      },
      {
        question: 'Is a plastic septic tank made of PVC?',
        answer: 'Not a DORIS one. DORIS septic tanks are moulded from polyethylene (LLDPE), not PVC.',
      },
    ],
    // Approved by Management, 18 December 2026 (ticket section 5, gate S2).
    malayalamSummary:
      'ശരിയായ വലുപ്പത്തിൽ, ശരിയായ രീതിയിൽ സ്ഥാപിച്ചാൽ പ്ലാസ്റ്റിക് സെപ്റ്റിക് ടാങ്കും കോൺക്രീറ്റ് സെപ്റ്റിക് ടാങ്കും രണ്ടും പ്രവർത്തിക്കും. DORIS പ്ലാസ്റ്റിക് ടാങ്കുകൾ ഫാക്ടറിയിൽ നിർമ്മിച്ച് നിശ്ചിത വലുപ്പങ്ങളിൽ ലഭിക്കും. കോൺക്രീറ്റ് ടാങ്ക് സാധാരണയായി സ്ഥലത്തുതന്നെ നിർമ്മിക്കുന്നതിനാൽ വലുപ്പവും ചെലവും സ്ഥലത്തെ ആശ്രയിച്ചിരിക്കും. DORIS സെപ്റ്റിക് ടാങ്കുകളുടെ വില GST ഉൾപ്പെടെ ₹15,800 മുതൽ ₹36,500 വരെയാണ്; ഇൻസ്റ്റലേഷനും കുഴിയെടുക്കലും ഇതിൽ ഉൾപ്പെടുന്നില്ല. ഇവ ഫാക്ടറി വിലകളാണ്; കടകളിലെ വില വ്യത്യാസപ്പെടാം. ടാങ്കിന് മുകളിലൂടെ വാഹനം ഓടിക്കുകയോ പാർക്ക് ചെയ്യുകയോ അരുത്.',
    sources: [
      'DORIS septic tank product pages for sizes and flush ratings',
      'DORIS D Series installation guide',
      'DORIS price sheet, effective 1 December 2026',
    ],
  },
  {
    // GEO-051 · 0.6. Ticket growth/GEO-051/GEO-051_self_cleaning_guide_codex_ticket.md, approved by Management for
    // a branch and Preview on 18 December 2026 ("Approve both"). The search terms in the title and headings are
    // Management's ruling; the page must still say that no tank cleans itself. "Auto Clean" and "Self Cleaning"
    // are not DORIS product names. Prices come from easyCleanPrices in lib/price-list.ts.
    // Set reviewedDate to the Production release date.
    slug: 'self-cleaning-water-tank',
    reviewedDate: '2026-12-19',
    metaTitle: 'Self-Cleaning, Easy-Clean and Auto-Clean Water Tanks: How They Work | DORIS',
    metaDescription:
      'What a self-cleaning, easy-clean or auto-clean water tank is, how the bottom drain works, how often to flush it, and what it does not do. With the DORIS Easy Clean 1,000 L tank.',
    title: 'Self-cleaning water tanks: what they are and how they work',
    shortAnswer:
      'no water tank cleans itself. Tanks sold as self-cleaning, self clean, easy-clean or auto-clean usually have a drain at the lowest point, so settled sediment can be flushed out. The DORIS tank of this type is the Easy Clean, also sold as the DORIS Self Clean tank. Its curved base and bottom drain reduce cleaning effort but do not replace periodic inspection and maintenance.',
    sections: [
      {
        heading: 'Is there a self-cleaning water tank?',
        blocks: [
          {
            type: 'p',
            text: 'No tank cleans itself. “Self-cleaning” usually means a tank with a drain at its lowest point, so settled sediment can be flushed out.',
          },
          {
            type: 'p',
            text: 'You may see such a tank called self-cleaning, self clean, easy-clean or auto-clean. These names are often used for tanks with a bottom drain. Check what a particular tank actually has before you buy.',
          },
        ],
      },
      {
        heading: 'How does an easy-clean or auto-clean tank work?',
        blocks: [
          {
            type: 'ol',
            items: [
              { text: 'Sediment settles. Heavier particles such as sand settle toward the bottom under gravity.' },
              { text: 'The curved base guides sediment. The base helps guide settled particles toward the drain at its lowest point.' },
              { text: 'The bottom drain supports flushing. Water flowing out through the dedicated drain carries loose sediment with it.' },
            ],
          },
          // The schematic from the Easy Clean product page, with its alt text and caption.
          {
            type: 'img',
            images: [
              {
                src: '/products/easy-clean-flushing.svg',
                alt: 'Tank cross-section with arrows showing sediment settling through the water and moving along the curved base toward the bottom drain.',
                caption: 'Illustration of gravity-assisted flushing. Schematic only.',
                width: 480,
                height: 348,
              },
            ],
          },
        ],
      },
      {
        heading: 'How often should I flush a self-clean tank?',
        blocks: [
          {
            type: 'p',
            text: 'For the DORIS Easy Clean, flush through the bottom drain twice a month. Open the bottom drain so loose sediment flows out before it builds up.',
          },
        ],
      },
      {
        heading: 'Does a self-cleaning tank still need cleaning?',
        blocks: [
          {
            type: 'p',
            text: 'Yes. Water flowing out through the drain carries loose sediment with it. On the DORIS Easy Clean this reduces cleaning effort but does not replace periodic inspection and maintenance.',
          },
          {
            type: 'ul',
            items: [
              'Look inside the tank regularly.',
              'Keep the lid closed. A tank’s light-blocking layers work only when the lid is closed, and the lid keeps out dust, insects and birds.',
              'DORIS recommends a full clean at least twice a year, before the monsoon and after it. See [how to clean a water tank at home](/guides/how-to-clean-water-tank).',
            ],
          },
        ],
      },
      {
        heading: 'The DORIS Easy Clean (Self Clean) tank',
        blocks: [
          {
            type: 'p',
            text: 'The [DORIS Easy Clean 5-Layer Water Tank](/products/easy-clean-tank), also sold as the DORIS Self Clean tank, is a white 1,000 L tank with five layers, a curved base and a dedicated bottom drain. Two light-blocking layers are designed to limit sunlight entering the tank. It is supplied with a support stand in 2.5 ft, 4 ft or 6 ft heights.',
          },
          {
            type: 'table',
            caption: `DORIS Easy Clean 1,000 L prices, including GST and stand, from ${priceListEffectiveDate}`,
            columns: ['Stand height', 'Price'],
            rows: easyCleanPrices.map(({ standHeight, price }) => [standHeight, rupees(price)]),
          },
          { type: 'p', text: 'These are DORIS factory prices. Prices at shops can differ.' },
          {
            type: 'p',
            text: 'The tank body has a 10-year limited warranty against manufacturing defects, subject to the warranty card terms, and the warranty depends on following the recommended maintenance.',
          },
          { type: 'p', text: 'To find a shop, see the district pages:' },
          // The same generated list as the price list's Delivery section.
          districtPageList,
        ],
      },
    ],
    faqs: [
      {
        question: 'Is there a self-cleaning water tank in Kerala?',
        answer:
          'No tank cleans itself. Tanks sold as self-cleaning, easy-clean or auto-clean usually have a drain at the lowest point so settled sediment can be flushed out. The DORIS tank of this type is the Easy Clean, also sold as the DORIS Self Clean tank. It is made by DORIS in Manjeri, Kerala.',
      },
      {
        question: 'What is the difference between self-clean, easy-clean and auto-clean tanks?',
        answer:
          'The names are often used for tanks with a bottom drain for flushing out sediment. Check what a particular tank actually has. No tank cleans itself, so every tank still needs inspection and cleaning.',
      },
      { question: 'How often should I flush the DORIS Easy Clean tank?', answer: 'Twice a month, through the bottom drain.' },
      {
        question: 'Does the DORIS Easy Clean tank come with a stand?',
        answer: 'Yes. The DORIS Easy Clean is supplied with a dedicated support stand, in 2.5 ft, 4 ft or 6 ft heights.',
      },
      {
        question: 'What is the price of the DORIS Easy Clean tank?',
        answer: `From ${rupees(easyCleanPrices[0].price)} with the ${easyCleanPrices[0].standHeight} stand to ${rupees(easyCleanPrices[easyCleanPrices.length - 1].price)} with the ${easyCleanPrices[easyCleanPrices.length - 1].standHeight} stand, for the 1,000 L tank, including GST. These are DORIS factory prices; prices at shops can differ.`,
      },
    ],
    // Approved by Management, 18 December 2026 (ticket section 5, gate SC2). Its two prices are typed;
    // tests/self-cleaning-guide.test.mjs checks them against lib/price-list.ts.
    malayalamSummary:
      'ഒരു വാട്ടർ ടാങ്കും സ്വയം വൃത്തിയാകില്ല. സെൽഫ് ക്ലീനിംഗ്, ഈസി ക്ലീൻ, ഓട്ടോ ക്ലീൻ എന്നീ പേരുകളിൽ വിൽക്കുന്ന ടാങ്കുകൾക്ക് അടിഭാഗത്ത് ഒരു ഡ്രെയിൻ ഉണ്ട്; അടിയിൽ അടിഞ്ഞ ചെളി അതിലൂടെ ഒഴുക്കിക്കളയാം. ഇത് വൃത്തിയാക്കാനുള്ള അധ്വാനം കുറയ്ക്കും, എന്നാൽ പതിവ് പരിശോധനയ്ക്കും പരിപാലനത്തിനും പകരമാവില്ല. DORIS Easy Clean (Self Clean) 1,000 ലിറ്റർ ടാങ്ക് മാസത്തിൽ രണ്ടുതവണ ഡ്രെയിൻ വഴി ഫ്ലഷ് ചെയ്യുക. സ്റ്റാൻഡ് ഉൾപ്പെടെ GST സഹിതം വില ₹18,700 മുതൽ ₹23,000 വരെ; ഇവ ഫാക്ടറി വിലകളാണ്, കടകളിലെ വില വ്യത്യാസപ്പെടാം.',
    sources: ['DORIS Easy Clean product page and warranty terms', 'DORIS price sheet, effective 1 December 2026'],
  },
  // GEO-060: the 500 litre guide. Wording approved by Management on 20 December 2026 ("Approve both").
  // Every rupee figure comes from lib/price-list.ts. No delivery, stock, "what comes with a tank", tank-weight
  // or warranty wording. The material and guarantee lines apply to the Premium 3 Layer and 2 Layer only.
  // If a price changes, the Growth Manager must review the sentences that name the cheapest and dearest colour
  // and the "same price as two 1,000 L tanks" sentences. Set reviewedDate to the Production release date.
  {
    slug: '500-litre-water-tank',
    reviewedDate: '2026-12-20',
    metaTitle: '500 Litre Water Tank: Price, Size and Weight | DORIS',
    metaDescription: 'What a 500 litre water tank costs, who it suits, and its size and weight. DORIS factory prices including GST; prices at shops can differ.',
    title: '500 litre water tank: price, size and who it suits',
    shortAnswer: `a DORIS Premium 500 L water tank costs from ${rupees(p500.twoLayerBlack)} for the 2 Layer Black to ${rupees(p500.twoLayerBrown)} for the 2 Layer Brown, including GST. These are DORIS factory prices; prices at shops can differ. A 500 L tank suits one or two people, or up to three people at 135 L each if it is refilled every day. This uses the planning figures in Indian Standard IS 1172: 135 to 200 L per person per day for city homes with flush toilets. At 135 L each, a full tank lasts a couple about 1.9 days. The round DORIS 3 Layer 500 L tank is 820 mm across and 850 mm high. When full it holds about 500 kg of water, plus the tank.`,
    sections: [
      {
        heading: 'How much water does a household use?',
        blocks: [
          {
            type: 'p',
            text: 'IS 1172:1993 gives these planning figures for water supply in India:',
          },
          {
            type: 'table',
            caption: 'Planning figures for water supply in India, IS 1172:1993',
            columns: ['Where', 'Litres per person per day'],
            rows: [
              ['Small towns, house connection, no flush toilets', '70–100'],
              ['Towns of 20,000 to 1 lakh, with flush toilets', '100–150'],
              [
                'Cities over 1 lakh, with flush toilets',
                '150–200, of which 45 L is for flushing. Can be reduced to 135 for EWS and LIG housing',
              ],
            ],
          },
          {
            type: 'p',
            text: 'These are planning figures, and your household may use more or less. A water meter, or a note of how quickly the tank empties over a week, gives your real figure.',
          },
        ],
      },
      {
        heading: 'Who is a 500 L tank enough for?',
        blocks: [
          {
            type: 'p',
            text: '**Tank size = people × litres per person per day × days of storage**',
          },
          {
            type: 'p',
            text: 'One day of storage is enough if your pump fills the tank every day. A 500 L tank has little room for a day when the pump does not run, so it suits a household that can refill it daily.',
          },
          {
            type: 'p',
            text: 'For example, a couple using 135 L each needs 270 L a day. A full 500 L tank covers one day with some to spare, and lasts about 1.9 days if you do not refill it. A family of four using 135 L each needs 540 L a day, which is more than a 500 L tank holds: choose 750 L or 1,000 L, or refill the 500 L tank more than once a day.',
          },
          {
            type: 'table',
            caption: 'Daily use and how long a full 500 L tank lasts',
            columns: [
              'People',
              'Daily use at 135 L each',
              'Daily use at 200 L each',
              'Days a full 500 L tank lasts at 135 L',
              'Days at 200 L',
            ],
            rows: [
              ['1', '135 L', '200 L', '3.7', '2.5'],
              ['2', '270 L', '400 L', '1.9', '1.3'],
              ['3', '405 L', '600 L', '1.2', '0.8'],
              ['4', '540 L', '800 L', '0.9', '0.6'],
            ],
          },
        ],
      },
      {
        heading: 'Will it fit?',
        blocks: [
          {
            type: 'table',
            caption: 'Outside size of the DORIS 500 L tank',
            columns: ['DORIS 500 L tank', 'Outside size'],
            rows: [
              [
                '[Premium 3 Layer, White](/products/overhead-water-tank) (round)',
                '820 mm diameter × 850 mm high',
              ],
            ],
          },
          {
            type: 'p',
            text: 'It covers a floor area of about 0.5 m² (worked out from the diameter). For the 2 Layer tanks, ask DORIS for the outside size. Leave room above the tank to open the lid and connect the pipes.',
          },
        ],
      },
      {
        heading: 'Plan for the weight',
        blocks: [
          {
            type: 'p',
            text: 'A litre of water weighs about 1 kg, so a full 500 L tank holds about 500 kg of water, plus the tank itself.',
          },
          {
            type: 'ul',
            items: [
              'Ask a structural engineer or an experienced mason to confirm that the slab or stand can carry the load.',
              'Place the tank on a firm, level base.',
            ],
          },
        ],
      },
      {
        heading: '500 L, 750 L or 1,000 L?',
        blocks: [
          {
            type: 'p',
            text: 'At 135 L per person per day, with the 3 Layer White or Yellow prices (DORIS factory prices, including GST; prices at shops can differ):',
          },
          {
            type: 'table',
            caption: 'DORIS 500 L, 750 L and 1,000 L compared',
            columns: [
              'Size',
              'Outside size (3 Layer)',
              'Days for 2 people',
              'Days for 4 people',
              'Premium 3 Layer, White or Yellow',
            ],
            rows: [
              ['500 L', '820 mm × 850 mm', '1.9', '0.9', rupees(p500.threeLayerWhite)],
              ['750 L', '980 mm × 1,067 mm', '2.8', '1.4', rupees(p750.threeLayerWhite)],
              ['1,000 L', '1,080 mm × 1,180 mm', '3.7', '1.9', rupees(premium1000.threeLayerWhite)],
            ],
          },
          {
            type: 'p',
            text: 'For a family of four, see the [1,000 litre guide](/guides/1000-litre-water-tank-size-guide). For a larger household or a building with several flats, see the [2,000 litre guide](/guides/2000-litre-water-tank) and the [5,000 litre guide](/guides/5000-litre-water-tank).',
          },
        ],
      },
      {
        heading: 'Which DORIS tanks come in 500 L?',
        blocks: [
          {
            type: 'p',
            text: 'The 500 L size is made as the Premium 3 Layer and the Premium 2 Layer. The Easy Clean comes in 1,000 L. The Cool Tank, 4 Layer Foam and Capsule come in 1,000 L and 1,500 L. None of them comes in 500 L.',
          },
          {
            type: 'table',
            caption: 'DORIS tanks available in 500 L',
            columns: ['Tank', 'Colours'],
            rows: [
              ['[Premium 3 Layer](/products/overhead-water-tank)', 'White or Yellow'],
              [
                'Premium 2 Layer',
                '[Black](/products/black-2-layer-tank), [Blue](/products/blue-2-layer-tank) or Brown',
              ],
            ],
          },
          {
            type: 'p',
            text: 'Every tank in this table:',
          },
          {
            type: 'ul',
            items: [
              'Moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer.',
              '10-year replacement guarantee. Terms are on the DORIS guarantee card.',
              'Made by DORIS in Manjeri, Kerala.',
            ],
          },
        ],
      },
      {
        heading: '500 litre water tank price',
        blocks: [
          {
            type: 'table',
            caption: `DORIS 500 L water tank prices, including GST, from ${priceListEffectiveDate}`,
            columns: ['DORIS 500 L tank', 'Price'],
            rows: [
              ['[Premium 2 Layer, Black](/products/black-2-layer-tank)', rupees(p500.twoLayerBlack)],
              ['[Premium 2 Layer, Blue](/products/blue-2-layer-tank)', rupees(p500.twoLayerBlue)],
              ['[Premium 3 Layer, White or Yellow](/products/overhead-water-tank)', rupees(p500.threeLayerWhite)],
              ['Premium 2 Layer, Brown', rupees(p500.twoLayerBrown)],
            ],
          },
          {
            type: 'p',
            text: 'These are DORIS factory prices. Prices at shops can differ. Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering.',
          },
          {
            type: 'p',
            text: 'For other sizes, see the [DORIS water tank price list](/guides/water-tank-price-list). To choose between tank types, see [Which water tank should I buy?](/guides/which-water-tank-to-buy).',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the price of a 500 litre water tank?',
        answer: `A DORIS Premium 500 L tank costs from ${rupees(p500.twoLayerBlack)} for the 2 Layer Black to ${rupees(p500.twoLayerBrown)} for the 2 Layer Brown, including GST. The 2 Layer Blue is ${rupees(p500.twoLayerBlue)} and the 3 Layer White or Yellow is ${rupees(p500.threeLayerWhite)}. These are DORIS factory prices; prices at shops can differ.`,
      },
      {
        question: 'Is a 500 litre tank enough for a family of four?',
        answer: 'Not for a full day. At 135 L per person per day, a family of four uses 540 L, so a full 500 L tank lasts about 0.9 days. A 750 L or 1,000 L tank suits four people better.',
      },
      {
        question: 'How long does a 500 litre tank last for two people?',
        answer: 'About 1.9 days at 135 L per person per day, or about 1.3 days at 200 L each.',
      },
      {
        question: 'How heavy is a full 500 litre tank?',
        answer: 'About 500 kg of water plus the tank. Have the roof slab or stand checked before you install it.',
      },
      {
        question: 'What size is a 500 litre tank?',
        answer: 'The round DORIS 3 Layer tank is 820 mm in diameter and 850 mm high. For the 2 Layer tanks, ask DORIS for the outside size.',
      },
    ],
    sources: [
      is1172Source,
      'DORIS product pages: dimension tables',
      priceSheetSource,
    ],
  },
  // GEO-060: the 2,000 litre guide. Wording approved by Management on 20 December 2026 ("Approve both").
  // Every rupee figure comes from lib/price-list.ts. No delivery, stock, "what comes with a tank", tank-weight
  // or warranty wording. The material and guarantee lines apply to the Premium 3 Layer and 2 Layer only.
  // If a price changes, the Growth Manager must review the sentences that name the cheapest and dearest colour
  // and the "same price as two 1,000 L tanks" sentences. Set reviewedDate to the Production release date.
  {
    slug: '2000-litre-water-tank',
    reviewedDate: '2026-12-20',
    metaTitle: '2,000 Litre Water Tank: Price, Size and Weight | DORIS',
    metaDescription: 'What a 2,000 litre water tank costs, who it suits, and its size and weight. DORIS factory prices including GST; prices at shops can differ.',
    title: '2,000 litre water tank: price, size and who it suits',
    shortAnswer: `a DORIS Premium 2,000 L water tank costs from ${rupees(p2000.twoLayerBlack)} for the 2 Layer Black to ${rupees(p2000.threeLayerWhite)} for the 3 Layer White or Yellow, including GST. These are DORIS factory prices; prices at shops can differ. A 2,000 L tank gives two days of water to up to seven people at 135 L each, or five people at 200 L each. This uses the planning figures in Indian Standard IS 1172: 135 to 200 L per person per day for city homes with flush toilets. At 135 L each, a full tank lasts a family of six about 2.5 days. The round DORIS 3 Layer 2,000 L tank is 1,325 mm across and 1,564 mm high. When full it holds about two tonnes of water, so check that your roof slab or stand can carry it.`,
    sections: [
      {
        heading: 'How much water does a household use?',
        blocks: [
          {
            type: 'p',
            text: 'IS 1172:1993 gives these planning figures for water supply in India:',
          },
          {
            type: 'table',
            caption: 'Planning figures for water supply in India, IS 1172:1993',
            columns: ['Where', 'Litres per person per day'],
            rows: [
              ['Small towns, house connection, no flush toilets', '70–100'],
              ['Towns of 20,000 to 1 lakh, with flush toilets', '100–150'],
              [
                'Cities over 1 lakh, with flush toilets',
                '150–200, of which 45 L is for flushing. Can be reduced to 135 for EWS and LIG housing',
              ],
            ],
          },
          {
            type: 'p',
            text: 'These are planning figures, and your household may use more or less. A water meter, or a note of how quickly the tank empties over a week, gives your real figure.',
          },
        ],
      },
      {
        heading: 'Who is a 2,000 L tank enough for?',
        blocks: [
          {
            type: 'p',
            text: '**Tank size = people × litres per person per day × days of storage**',
          },
          {
            type: 'p',
            text: 'One day of storage is enough if your pump fills the tank every day. Plan for two days if mains water comes on alternate days, or if power cuts stop the pump.',
          },
          {
            type: 'p',
            text: 'For example, a family of six using 135 L each needs 810 L a day. One day of storage needs 810 L, so a 1,000 L tank is enough. Two days need 1,620 L, so a 2,000 L tank covers it. Two days of storage from 2,000 L means 1,000 L a day: up to 7 people at 135 L each, or 5 people at 200 L each.',
          },
          {
            type: 'table',
            caption: 'Daily use and how long a full 2,000 L tank lasts',
            columns: [
              'People',
              'Daily use at 135 L each',
              'Daily use at 200 L each',
              'Days a full 2,000 L tank lasts at 135 L',
              'Days at 200 L',
            ],
            rows: [
              ['4', '540 L', '800 L', '3.7', '2.5'],
              ['5', '675 L', '1,000 L', '3.0', '2.0'],
              ['6', '810 L', '1,200 L', '2.5', '1.7'],
              ['8', '1,080 L', '1,600 L', '1.9', '1.3'],
              ['10', '1,350 L', '2,000 L', '1.5', '1.0'],
            ],
          },
        ],
      },
      {
        heading: 'Will it fit?',
        blocks: [
          {
            type: 'table',
            caption: 'Outside size of the DORIS 2,000 L tank',
            columns: ['DORIS 2,000 L tank', 'Outside size'],
            rows: [
              [
                '[Premium 3 Layer, White](/products/overhead-water-tank) (round)',
                '1,325 mm diameter × 1,564 mm high',
              ],
            ],
          },
          {
            type: 'p',
            text: 'It covers a floor area of about 1.4 m² (worked out from the diameter). For the 2 Layer tanks, ask DORIS for the outside size. Leave room above the tank to open the lid and connect the pipes.',
          },
        ],
      },
      {
        heading: 'Plan for the weight',
        blocks: [
          {
            type: 'p',
            text: 'A litre of water weighs about 1 kg, so a full 2,000 L tank holds about 2,000 kg (two tonnes) of water, plus the tank itself.',
          },
          {
            type: 'ul',
            items: [
              'Ask a structural engineer or an experienced mason to confirm that the slab or stand can carry the load.',
              'Place the tank on a firm, level base.',
            ],
          },
        ],
      },
      {
        heading: 'One 2,000 L tank or two 1,000 L tanks?',
        blocks: [
          {
            type: 'table',
            caption: 'Footprint compared, using DORIS published sizes',
            columns: ['Option', 'Total storage', 'Tanks', 'Floor area of the tanks'],
            rows: [
              ['One 2,000 L (3 layer)', '2,000 L', '1 tank, 1,325 mm across, 1,564 mm high', 'about 1.4 m²'],
              [
                'Two 1,000 L (3 layer)',
                '2,000 L',
                '2 tanks, each 1,080 mm across, 1,180 mm high',
                'about 1.8 m²',
              ],
            ],
          },
          {
            type: 'p',
            text: 'One large tank needs less floor area for the storage it gives and fewer pipe connections. Two smaller tanks are lower and lighter one at a time, and one can be cleaned while the other stays in use.',
          },
          {
            type: 'p',
            text: `The price is the same in White or Yellow, Black and Blue: one 2,000 L tank costs what two 1,000 L tanks cost (White or Yellow ${rupees(p2000.threeLayerWhite)} against 2 × ${rupees(premium1000.threeLayerWhite)}). In Brown, one 2,000 L tank is ${rupees(p2000.twoLayerBrown)} against ${rupees(2 * premium1000.twoLayerBrown)} for two 1,000 L tanks. These are DORIS factory prices; prices at shops can differ. See the [1,000 litre guide](/guides/1000-litre-water-tank-size-guide).`,
          },
        ],
      },
      {
        heading: '1,500 L, 2,000 L or 3,000 L?',
        blocks: [
          {
            type: 'p',
            text: 'At 135 L per person per day:',
          },
          {
            type: 'ul',
            items: [
              '1,500 L lasts a family of six about 1.9 days, or a family of eight about 1.4 days.',
              '2,000 L lasts a family of six about 2.5 days, or a family of eight about 1.9 days.',
              '3,000 L lasts a family of six about 3.7 days, or a family of eight about 2.8 days.',
            ],
          },
          {
            type: 'p',
            text: `With the 3 Layer White or Yellow prices: 1,500 L is ${rupees(p1500.threeLayerWhite)}, 2,000 L is ${rupees(p2000.threeLayerWhite)} and 3,000 L is ${rupees(p3000.threeLayerWhite)}. These are DORIS factory prices; prices at shops can differ. For flats and larger buildings, see the [5,000 litre guide](/guides/5000-litre-water-tank). For a smaller household, see the [500 litre guide](/guides/500-litre-water-tank).`,
          },
        ],
      },
      {
        heading: 'Which DORIS tanks come in 2,000 L?',
        blocks: [
          {
            type: 'p',
            text: 'The 2,000 L size is made as the Premium 3 Layer and the Premium 2 Layer. The Easy Clean comes in 1,000 L. The Cool Tank, 4 Layer Foam and Capsule come in 1,000 L and 1,500 L. None of them comes in 2,000 L.',
          },
          {
            type: 'table',
            caption: 'DORIS tanks available in 2,000 L',
            columns: ['Tank', 'Colours'],
            rows: [
              ['[Premium 3 Layer](/products/overhead-water-tank)', 'White or Yellow'],
              [
                'Premium 2 Layer',
                '[Black](/products/black-2-layer-tank), [Blue](/products/blue-2-layer-tank) or Brown',
              ],
            ],
          },
          {
            type: 'p',
            text: 'Every tank in this table:',
          },
          {
            type: 'ul',
            items: [
              'Moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer.',
              '10-year replacement guarantee. Terms are on the DORIS guarantee card.',
              'Made by DORIS in Manjeri, Kerala.',
            ],
          },
        ],
      },
      {
        heading: '2,000 litre water tank price',
        blocks: [
          {
            type: 'table',
            caption: `DORIS 2,000 L water tank prices, including GST, from ${priceListEffectiveDate}`,
            columns: ['DORIS 2,000 L tank', 'Price'],
            rows: [
              ['[Premium 2 Layer, Black](/products/black-2-layer-tank)', rupees(p2000.twoLayerBlack)],
              ['[Premium 2 Layer, Blue](/products/blue-2-layer-tank)', rupees(p2000.twoLayerBlue)],
              ['Premium 2 Layer, Brown', rupees(p2000.twoLayerBrown)],
              ['[Premium 3 Layer, White or Yellow](/products/overhead-water-tank)', rupees(p2000.threeLayerWhite)],
            ],
          },
          {
            type: 'p',
            text: 'These are DORIS factory prices. Prices at shops can differ. Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering.',
          },
          {
            type: 'p',
            text: 'For other sizes, see the [DORIS water tank price list](/guides/water-tank-price-list). To choose between tank types, see [Which water tank should I buy?](/guides/which-water-tank-to-buy).',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the price of a 2,000 litre water tank?',
        answer: `A DORIS Premium 2,000 L tank costs from ${rupees(p2000.twoLayerBlack)} for the 2 Layer Black to ${rupees(p2000.threeLayerWhite)} for the 3 Layer White or Yellow, including GST. The 2 Layer Blue is ${rupees(p2000.twoLayerBlue)} and the 2 Layer Brown is ${rupees(p2000.twoLayerBrown)}. These are DORIS factory prices; prices at shops can differ.`,
      },
      {
        question: 'Is a 2,000 litre tank enough for a family of six?',
        answer: 'Yes, for two days. At 135 L per person per day, a family of six uses 810 L, so a full 2,000 L tank lasts about 2.5 days.',
      },
      {
        question: 'Is one 2,000 litre tank cheaper than two 1,000 litre tanks?',
        answer: `It costs the same in White or Yellow, Black and Blue: one 2,000 L tank is the price of two 1,000 L tanks. In Brown, one 2,000 L tank is ${rupees(p2000.twoLayerBrown)} against ${rupees(2 * premium1000.twoLayerBrown)} for two 1,000 L tanks. These are DORIS factory prices; prices at shops can differ.`,
      },
      {
        question: 'How heavy is a full 2,000 litre tank?',
        answer: 'About two tonnes of water plus the tank. Have the roof slab or stand checked before you install it.',
      },
      {
        question: 'What size is a 2,000 litre tank?',
        answer: 'The round DORIS 3 Layer tank is 1,325 mm in diameter and 1,564 mm high. For the 2 Layer tanks, ask DORIS for the outside size.',
      },
    ],
    sources: [
      is1172Source,
      'DORIS product pages: dimension tables',
      priceSheetSource,
    ],
  },
  // GEO-061: plastic or steel water tank. Wording, DORIS prices and the steel asking-price section approved by
  // Management on 20 December 2026 ("Approve as drafted"). The four DORIS prices come from lib/price-list.ts (1,000 L row);
  // the steel asking prices are fixed text read on 20 December 2026 and are not DORIS prices. "steel" may appear only in
  // this guide (register A18). Set reviewedDate to the Production release date.
  {
    slug: 'plastic-vs-steel-water-tank',
    reviewedDate: '2026-12-20',
    metaTitle: 'Plastic or Steel Water Tank: Which to Choose | DORIS',
    metaDescription: 'Plastic or stainless steel water tank? A fair comparison for Kerala homes. DORIS factory prices; prices at shops can differ.',
    title: 'Plastic or steel water tank: which to choose',
    shortAnswer: 'DORIS makes polyethylene tanks and does not make steel tanks. Both materials are used for household water tanks. Polyethylene does not rust or corrode, and a DORIS tank is moulded in one piece, with no welded seams. Stainless steel is recyclable without loss of quality and is often designed to remain in service for decades, but the grade, the weld quality and your water matter. Near the coast, grade 316 is preferred over 304. If your borewell water is salty, get it tested before you choose steel. Always check what you are buying: grade, sheet thickness, GST and stand.',
    sections: [
      {
        heading: 'What the two tanks are made of',
        blocks: [
          {
            type: 'p',
            text: 'A polyethylene tank is moulded plastic. A stainless steel tank is made from steel sheet. Steel is sold in grades, and the grade decides how well the tank resists the chlorides in water.',
          },
          {
            type: 'p',
            text: 'The British Stainless Steel Association (BSSA) says grades 304 and 316 are generally suitable for storing cold drinking water. The difference between them is how much chloride they tolerate. Chlorides are the salts that can break down the thin protective layer on stainless steel and cause pitting.',
          },
          {
            type: 'table',
            caption: 'Chloride level below which crevice corrosion is rare (BSSA)',
            columns: ['Steel grade', 'Chloride level in the water'],
            rows: [
              ['304', 'below 200 ppm'],
              ['316', 'below 1,000 ppm'],
            ],
          },
          {
            type: 'p',
            text: 'These are a British industry body\'s figures. Kerala water was not tested for this guide, so do not assume they describe your water. A lab test of your own water is the only way to know.',
          },
          {
            type: 'p',
            text: 'Polyethylene does not rust or corrode. For how DORIS tanks are made, see [what LLDPE is](/guides/what-is-lldpe-water-tank).',
          },
        ],
      },
      {
        heading: 'Coastal air and salty borewell water',
        blocks: [
          {
            type: 'p',
            text: 'Chlorides come from sea spray as well as from salty water. BSSA defines a marine site as an area where wind-borne sea spray or mist may be present. Chlorides can also build up at the water line and in splash zones as water evaporates.',
          },
          {
            type: 'p',
            text: 'For most marine sites, grade 304 is not suited and grade 316 is preferred. Even 316 cannot be called corrosion proof in all situations. No grade is.',
          },
          {
            type: 'ul',
            items: [
              'If your home is close to the sea, ask the seller which grade the tank is and why it suits your site.',
              'If your borewell water tastes salty, ask for a water test before you choose steel.',
              'Do not accept "stainless steel" alone as an answer. Ask for the grade in writing.',
            ],
          },
        ],
      },
      {
        heading: 'Cleaning, chlorine and welds',
        blocks: [
          {
            type: 'p',
            text: '**Chlorine and bleach.** BSSA says grade 304 may become vulnerable to free chlorine above 2 ppm, and grade 316 above 5 ppm. Household bleach (sodium hypochlorite) is aggressive to stainless steel, and pitting or crevice corrosion can occur on most grades.',
          },
          {
            type: 'p',
            text: 'So do not copy the bleaching-powder method used for plastic tanks on a steel tank. For a steel tank, follow the maker\'s cleaning instructions, because bleach is aggressive to stainless steel. For a polyethylene tank, DORIS\'s guide uses bleaching powder (chlorine) to disinfect it: see [how to clean a water tank](/guides/how-to-clean-water-tank).',
          },
          {
            type: 'p',
            text: '**Welds.** For stainless steel tanks, BSSA prefers fully filled welded joints to seams with laps or mechanical fastening, and says crevices should be avoided, because crevice corrosion tends to occur at sharp changes in section and in shielded areas. Welding also leaves tensile stress around the weld. Weld quality is therefore worth asking about.',
          },
          {
            type: 'p',
            text: 'A DORIS polyethylene tank is moulded in one piece, with no welded seams.',
          },
        ],
      },
      {
        heading: 'Where steel is better',
        blocks: [
          {
            type: 'ul',
            items: [
              'Recyclable: stainless steel can be recycled into the same product with no loss of quality (SSINA).',
              'Long life: stainless steel products are often designed to remain in service for decades (International Stainless Steel Forum).',
              'Clean-water corrosion: BSSA says localised corrosion is not usually a hazard in properly designed, fabricated and finished tanks handling clean water of drinking quality.',
            ],
          },
          {
            type: 'p',
            text: 'These points depend on the right grade, good fabrication and suitable water.',
          },
        ],
      },
      {
        heading: 'DORIS polyethylene tanks and prices',
        blocks: [
          {
            type: 'p',
            text: 'DORIS makes polyethylene tanks. For the Premium 3 Layer and Premium 2 Layer:',
          },
          {
            type: 'ul',
            items: [
              'Moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer.',
              '10-year replacement guarantee. Terms are on the DORIS guarantee card.',
              'Made by DORIS in Manjeri, Kerala.',
            ],
          },
          {
            type: 'table',
            caption: `DORIS 1,000 L Premium tank prices, including GST, from ${priceListEffectiveDate}`,
            columns: ['DORIS 1,000 L tank', 'Price'],
            rows: [
              ['Premium 2 Layer, Black', rupees(premium1000.twoLayerBlack)],
              ['Premium 2 Layer, Blue', rupees(premium1000.twoLayerBlue)],
              ['Premium 2 Layer, Brown', rupees(premium1000.twoLayerBrown)],
              ['Premium 3 Layer, White or Yellow', rupees(premium1000.threeLayerWhite)],
            ],
          },
          {
            type: 'p',
            text: 'These are DORIS factory prices; prices at shops can differ. Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering. See the [DORIS price list](/guides/water-tank-price-list) for other sizes, and the [1,000 litre guide](/guides/1000-litre-water-tank-size-guide) for choosing a size.',
          },
        ],
      },
      {
        heading: 'What steel tanks cost: asking prices',
        blocks: [
          {
            type: 'p',
            text: 'Asking prices DORIS read on sellers\' websites on 20 December 2026 for a 1,000 L tank in grade 304 stainless steel: 28 listings from 21 sellers, from ₹11,000 to ₹56,501, with a middle value of ₹30,900. Only 5 of the 28 said GST was included. Sheet thickness in the listings ranged from 0.4 mm upward. Grade 316: 7 listings from 5 sellers, ₹25,500 to ₹60,000, middle value ₹52,000.',
          },
          {
            type: 'table',
            caption: 'Asking prices for a 1,000 L stainless steel tank, sellers\' websites, 20 December 2026',
            columns: ['Grade', 'Listings', 'Sellers', 'Lowest', 'Highest', 'Middle value'],
            rows: [
              ['304', '28', '21', '₹11,000', '₹56,501', '₹30,900'],
              ['316', '7', '5', '₹25,500', '₹60,000', '₹52,000'],
            ],
          },
          {
            type: 'p',
            text: 'These are asking prices, not selling prices. Ask a steel seller for the grade, the sheet thickness, and whether GST and the stand are included. Without those four answers, two steel prices cannot be compared.',
          },
        ],
      },
      {
        heading: 'How to choose',
        blocks: [
          {
            type: 'ul',
            items: [
              'Choose polyethylene if you want a tank that does not rust. A DORIS tank is moulded in one piece, with no welded seams.',
              'Choose stainless steel if recyclability and a long design life matter most to you, and you will pay for a proper grade and good welds.',
              'With salty borewell water, get your water tested first. Near the sea, grade 316 is preferred over 304, so ask for the grade in writing.',
              'Check the cleaning method for the material. The bleaching-powder method in the DORIS cleaning guide is for polyethylene tanks. For steel, follow the maker\'s instructions.',
              'Compare like with like: size, grade or layers, sheet thickness, GST and stand.',
            ],
          },
          {
            type: 'p',
            text: 'For more on choosing, see [which water tank to buy](/guides/which-water-tank-to-buy).',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Does DORIS make steel water tanks?',
        answer: 'No. DORIS makes polyethylene tanks and does not make steel tanks.',
      },
      {
        question: 'What is the difference between grade 304 and grade 316 steel?',
        answer: 'The difference is chloride tolerance. The British Stainless Steel Association says crevice corrosion is rare below 200 ppm chloride for 304 and below 1,000 ppm for 316. Kerala water was not tested, so ask for a water test.',
      },
      {
        question: 'Is a stainless steel tank suitable near the coast?',
        answer: 'For most marine sites, grade 304 is not suited and grade 316 is preferred. No grade is corrosion proof in all situations, so ask the seller why the grade suits your site.',
      },
      {
        question: 'Can I clean a steel tank with bleach?',
        answer: 'Follow the maker\'s cleaning instructions, because bleach is aggressive to stainless steel. The DORIS cleaning guide, which uses bleaching powder, is for polyethylene tanks: [how to clean a water tank](/guides/how-to-clean-water-tank).',
      },
      {
        question: 'What should I ask a steel tank seller?',
        answer: 'Ask for the grade (304 or 316), the sheet thickness, whether the welds are fully filled, and whether GST and the stand are included in the price.',
      },
    ],
    sources: [
      '[British Stainless Steel Association: Selection of stainless steels for water tank applications](https://bssa.org.uk/bssa_articles/selection-of-stainless-steels-for-water-tank-applications/)',
      '[British Stainless Steel Association Info Sheet: Corrosion of stainless steels in supply and waste water](https://bssa.org.uk/wp-content/uploads/2021/04/SSAS4.92-Stainless-Steels-in-Supply-Waste-Waters.pdf)',
      '[British Stainless Steel Association: Selection of stainless steels for building external applications](https://bssa.org.uk/bssa_articles/selection-of-stainless-steels-for-building-external-applications/)',
      '[British Stainless Steel Association: Technical library, corrosion and oxidation, page 4](https://bssa.org.uk/bssa_articles/technical-library-corrosion-oxidation-page-4/)',
      '[Specialty Steel Industry of North America (SSINA): Sustainability](https://www.ssina.com/value-propositions/sustainability/)',
      '[International Stainless Steel Forum (worldstainless): Environment](https://worldstainless.org/sustainability/environment/)',
      'Asking prices from sellers\' websites, read by DORIS on 20 December 2026',
      `DORIS price list, effective ${priceListEffectiveDate}`,
    ],
  },
  // GEO-068: septic tank design guide. English wording and Malayalam summary approved by Management on
  // 22 December 2026 ("approved the other guide too, send it together to developer"); pipe size 4 inch (100 mm)
  // per "100 mm pipe, correct it". Rules from IS 2470 (Parts 1 and 2):1985 and KMBR 2019 rule 75(2)(iv).
  // No price, no other brand, no warranty, guarantee, lifespan, leak-proof, food-grade, bio septic, salt-resistant,
  // saline or heavy-duty wording, no manhole size from the standard and no D Series chamber count.
  // Set reviewedDate to the Production release date.
  {
    slug: 'septic-tank-design',
    reviewedDate: '2026-12-22',
    metaTitle: 'Septic Tank Design for a House: Chambers, Layout and Soak Pit | DORIS',
    metaDescription:
      'How a household septic system is laid out: the tank, its chambers, the vent pipe and the soak pit, with the IS 2470 rules and Kerala’s distances from wells.',
    title: 'Septic tank design: chambers, layout and soak pit',
    shortAnswer:
      'a household septic system has three parts: the pipe from the toilets, a watertight tank where solids settle and break down, and a soak pit that takes the liquid leaving the tank. The Indian standard IS 2470 sets the design rules. In Kerala’s municipalities the tank and the soak pit must both be at least 7.5 m from any well used for drinking or household water, and at least 1.2 m from the plot boundary.',
    sections: [
      {
        heading: 'The layout, from the toilet to the soil',
        blocks: [
          {
            type: 'ul',
            items: [
              'Toilet waste runs through a pipe to the septic tank.',
              'The liquid that leaves the tank runs through the outlet pipe to a soak pit, where it soaks into the soil.',
              'IS 2470 says the layout should be as simple and direct as practicable, with pipes laid in straight lines as far as possible.',
              'Use 4 inch (100 mm) pipe for the inlet and outlet. IS 2470 recommends 100 mm as the minimum.',
              'Bath and kitchen water (sullage) normally goes to its own soak pit or dispersion trench, not into the septic tank.',
              'Surface water and ground water must not get into the tank.',
              'The liquid leaving the tank must never go into an open drain, a canal or a pond without further treatment.',
            ],
          },
        ],
      },
      {
        heading: 'What happens inside the tank',
        blocks: [
          {
            type: 'p',
            text: 'A septic tank is a watertight tank in which sewage is held long enough for the solids to settle. The settled solids (sludge) and the liquid above them break down without air. IS 2470 says a correctly sized tank holds the sewage for 24 to 48 hours.',
          },
          {
            type: 'p',
            text: 'The inlet is arranged so that incoming sewage disturbs the settled sludge and the floating scum as little as possible. The outlet sits lower than the inlet: IS 2470 gives 50 mm.',
          },
        ],
      },
      {
        heading: 'How many chambers?',
        blocks: [
          {
            type: 'p',
            text: 'IS 2470 says a tank of more than 2,000 litres may be divided into two chambers, with the first chamber twice the size of the second.',
          },
          {
            type: 'p',
            text: 'The DORIS [UG Series](/products/septic-tank-ug-series) has a three-chamber design, moulded in a single piece.',
          },
        ],
      },
      {
        heading: 'The minimum size',
        blocks: [
          { type: 'p', text: 'IS 2470 sets these minimums for any septic tank:' },
          {
            type: 'ul',
            items: ['a width of 750 mm;', 'a liquid depth of 1 m;', 'a liquid capacity of 1,000 litres;', '300 mm of free space above the liquid.'],
          },
          {
            type: 'p',
            text: 'To pick the size for your household, see the [septic tank size guide](/guides/septic-tank-size-guide).',
          },
        ],
      },
      {
        heading: 'The vent pipe',
        blocks: [
          {
            type: 'p',
            text: 'IS 2470 says every septic tank must have a ventilating pipe at least 50 mm in diameter, with mosquito-proof mesh over the top. It should rise high enough that the smell is not a nuisance to any building:',
          },
          {
            type: 'ul',
            items: [
              'about 2 m high, when the tank is at least 20 m from the nearest building;',
              '2 m above the top of the building, when the tank is closer than 20 m.',
            ],
          },
          { type: 'p', text: 'The vent may also be connected to the building’s own soil vent pipe.' },
        ],
      },
      {
        heading: 'Access for cleaning',
        blocks: [
          {
            type: 'p',
            text: 'The tank has to be emptied from time to time, so the lids must stay at ground level and easy to open. Never bury them. The cleaning truck must be able to reach them.',
          },
          { type: 'p', text: 'Do not drive or park over the tank, and do not install it under a driveway or car porch.' },
        ],
      },
      {
        heading: 'The soak pit',
        blocks: [
          {
            type: 'p',
            text: 'The soak pit takes the liquid from the tank and lets it soak into the soil. IS 2470 calls it a seepage pit. Kerala’s building rules apply the same distances to a soak pit and a leach pit as to the septic tank.',
          },
          { type: 'p', text: 'IS 2470 (Part 2) describes it like this:' },
          {
            type: 'ul',
            items: [
              'any suitable shape, at least 0.9 m across;',
              'lined with stone, brick or concrete blocks laid with dry, open joints, with at least 75 mm of clean coarse aggregate behind the lining;',
              'the lining above the inlet pipe finished with mortar;',
              'a masonry ring at the top, so rainwater running over the ground cannot flood the pit.',
            ],
          },
          { type: 'p', text: '**A soak pit does not suit every plot.** IS 2470 says:' },
          {
            type: 'ul',
            items: [
              'where ground water is within 1.8 m of the surface, use a dispersion trench in a raised mound in place of a soak pit;',
              'where the soil is dense clay that drains very slowly, no soak pit or trench is suitable, and the liquid goes through a biological filter or an upflow anaerobic filter instead.',
            ],
          },
          {
            type: 'p',
            text: 'On a coastal or low-lying plot, find out how high the ground water rises and ask an engineer before you dig. For fitting the tank itself in wet ground, see “Wet or coastal sites” in the [installation guide](/guides/septic-tank-installation-guide).',
          },
        ],
      },
      {
        heading: 'Distances from the well, the boundary and the house',
        blocks: [
          {
            type: 'table',
            caption: 'Distances for the septic tank and the soak pit',
            columns: ['Rule', 'Distance', 'Applies to'],
            rows: [
              [
                'Kerala Municipality Building Rules, 2019, rule 75(2)(iv)',
                'At least 7.5 m from any existing well used for drinking or household water',
                'Septic tank, soak pit, leach pit',
              ],
              ['Same rule', 'At least 1.2 m from the plot boundaries', 'Septic tank, soak pit, leach pit'],
              ['IS 2470 (Part 2), recommendation', 'Not closer than 18 m to any source of drinking water', 'Soak pit or dispersion trench'],
              ['IS 2470 (Part 2), recommendation', 'Not closer than 6 m to the nearest building people live in', 'Soak pit or dispersion trench'],
            ],
          },
          {
            type: 'p',
            text: 'The 7.5 m figure is the legal minimum in municipal areas. The standard recommends much more, so put the soak pit as far from the well as your plot allows. In a panchayat area, confirm the distances with the panchayat office before you dig.',
          },
          {
            type: 'p',
            text: 'IS 2470 also says the tank should be open to the sky, as far as possible from the outside wall of the building, and out of swampy or flood-prone ground.',
          },
        ],
      },
      {
        heading: 'Before first use',
        blocks: [
          {
            type: 'p',
            text: 'IS 2470 says the tank should be filled with water to its outlet level before sewage is let in. A DORIS D Series tank is already full of water at the end of installation, because water and backfill go in together.',
          },
        ],
      },
      {
        heading: 'Built on site or readymade',
        blocks: [
          {
            type: 'p',
            text: 'A septic tank can be built on site in brick or concrete, or bought readymade. DORIS makes readymade plastic septic tanks at its factory in Manjeri: the [D Series](/products/septic-tank) for 15 to 45 flushes a day and the three-chamber UG Series for 25 to 80. See [all DORIS septic tanks and prices](/septic-tanks), or compare [plastic and concrete septic tanks](/guides/plastic-vs-concrete-septic-tank).',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'How many chambers should a septic tank have?',
        answer:
          'IS 2470 allows a single chamber for small tanks and says a tank of more than 2,000 litres may be divided into two, with the first chamber twice the size of the second. The DORIS UG Series has three chambers.',
      },
      {
        question: 'Does a septic tank need a vent pipe?',
        answer: 'Yes. IS 2470 requires a ventilating pipe at least 50 mm in diameter with mosquito-proof mesh on top.',
      },
      {
        question: 'What is a soak pit?',
        answer: 'A pit that takes the liquid leaving the septic tank and lets it soak into the soil. IS 2470 calls it a seepage pit.',
      },
      {
        question: 'How far must a soak pit be from a well in Kerala?',
        answer:
          'At least 7.5 m in municipal areas, under KMBR 2019 rule 75(2)(iv). IS 2470 recommends 18 m from any source of drinking water. In a panchayat, confirm with the panchayat office.',
      },
      {
        question: 'Can a soak pit be used where ground water is high?',
        answer:
          'IS 2470 says no: where ground water is within 1.8 m of the surface, a dispersion trench in a raised mound is used in its place. Ask an engineer.',
      },
      {
        question: 'Can kitchen and bathroom water go into the septic tank?',
        answer: 'IS 2470 says no. That water normally goes to a separate soak pit.',
      },
    ],
    malayalamSummary:
      'ഒരു വീടിന്റെ സെപ്റ്റിക് സംവിധാനത്തിന് മൂന്ന് ഭാഗങ്ങളുണ്ട്: ടോയ്‌ലറ്റിൽ നിന്നുള്ള പൈപ്പ്, മാലിന്യം അടിഞ്ഞ് വിഘടിക്കുന്ന സെപ്റ്റിക് ടാങ്ക്, ടാങ്കിൽ നിന്ന് വരുന്ന വെള്ളം മണ്ണിലേക്ക് ഇറങ്ങുന്ന സോക്ക് പിറ്റ്. ടാങ്കിന് കുറഞ്ഞത് 50 mm വെന്റ് പൈപ്പ് വേണം. മുനിസിപ്പാലിറ്റികളിൽ ടാങ്കും സോക്ക് പിറ്റും കിണറിൽ നിന്ന് കുറഞ്ഞത് 7.5 മീറ്ററും അതിരിൽ നിന്ന് 1.2 മീറ്ററും അകലെയായിരിക്കണം. അടുക്കളയിലെയും കുളിമുറിയിലെയും വെള്ളം സെപ്റ്റിക് ടാങ്കിലേക്ക് വിടരുത്. ലിഡ് തറനിരപ്പിൽ വയ്ക്കുക; ടാങ്കിന് മുകളിൽ വണ്ടി കയറ്റരുത്. സംശയങ്ങൾക്ക് DORIS-നെ വിളിക്കുക അല്ലെങ്കിൽ WhatsApp ചെയ്യുക: 095628 45000.',
    sources: [
      '[IS 2470 (Part 1):1985, *Installation of septic tanks: design criteria and construction*](https://law.resource.org/pub/in/bis/S03/is.2470.1.1985.pdf): clauses 2.4, 3.1.1 to 3.1.4, 3.1.7, 3.2.1, 3.2.2, 3.3.1, 3.4.4.1, 3.4.5.1, 3.4.5.4, 3.4.5.5, 3.4.6, 3.4.8, 3.4.10 and 6.2',
      '[IS 2470 (Part 2):1985, *Secondary treatment and disposal of septic tank effluent*](https://law.resource.org/pub/in/bis/S03/is.2470.2.1985.pdf): clause 4.2 with Table 1, Table 2 note 3, and clauses 5.2.1 and 5.3',
      '[Kerala Municipality Building Rules, 2019](https://buildingpermit.lsgkerala.gov.in/Content/Rules/2019_kmbr.pdf): rule 75(2)(iv) (LSGD copy)',
      'DORIS D Series and UG Series product pages',
    ],
  },
]

export const getGuideBySlug = (slug: string) => guides.find((guide) => guide.slug === slug)
