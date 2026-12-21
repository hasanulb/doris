export type ProductSpecTable = {
  title: string
  columns: string[]
  rows: Array<(string | number)[]>
}

export type HoppyPose = 'hoppy-measuring' | 'hoppy-pointing' | 'hoppy-thumbs-up' | 'hoppy-with-hose' | 'hoppy-seated'

/**
 * GEO-053 (17 December 2026): claims the owner confirmed for the Premium 2 and 3 Layer tanks only.
 * Evidence: REPORTED (owner confirmation). Gate C4 (certificates and the guarantee card on file) is open until recorded in the tracker.
 * Do not add these to Easy Clean, Cool Tank, 4 Layer Foam, Capsule or the septic tanks.
 */
export const premiumClaimSlugs = ['overhead-water-tank', 'black-2-layer-tank', 'blue-2-layer-tank'] as const

export const premiumClaims = {
  material: 'Moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer.',
  guarantee: '10-year replacement guarantee. Terms are on the DORIS guarantee card.',
  iso: 'DORIS is an ISO 9001:2015 certified company.',
} as const

export const hasPremiumClaims = (slug: string) => (premiumClaimSlugs as readonly string[]).includes(slug)

export type ProductFaq = { question: string; answer: string }

export type ProductCategory = 'water-tank' | 'septic-tank'

export type Product = {
  slug: string
  name: string
  /** GEO-057: the page <h1>, when it should differ from name. Everything else keeps name. */
  heading?: string
  category: ProductCategory
  /** Plain product type, used in eyebrows, comparison tables and structured data. */
  typeLabel: string
  layers?: number
  colour?: string
  shortDescription: string
  /** Answer-first summary: what it is, who makes it, sizes and the main construction facts. */
  description: string
  pageMetadata: { title: string; description: string }
  highlights?: string[]
  bestFor: string[]
  hoppyTip: { pose: HoppyPose; title: string; text: string }
  faqs?: ProductFaq[]
  /** Also known as, e.g. the name used on posters. Used in copy and structured data. */
  alternateName?: string
  warranty?: {
    summary: string
    sections: Array<{ title: string; text: string }>
    card: { src: string; alt: string; width: number; height: number }
  }
  feature?: {
    title: string
    description: string
    steps: Array<{ name: string; purpose: string }>
    illustration: { src: string; alt: string; width: number; height: number; caption: string }
  }
  brochureSource: string
  heroImage: string
  heroImageAlt: string
  heroImageCaption?: string
  heroImageDimensions: { width: number; height: number }
  capacities?: number[]
  variants?: string[]
  optionTitle?: string
  optionDescription?: string
  merits: string[]
  specs: Array<
    | { type: 'bullets'; title: string; items: string[]; footnote?: SpecFootnote }
    | { type: 'ordered'; title: string; note?: string; items: Array<{ name: string; purpose: string }> }
    | { type: 'table'; table: ProductSpecTable; footnote?: SpecFootnote }
  >
}

/** A one-line note with a link, shown under a spec block (GEO-049). */
export type SpecFootnote = { text: string; linkText: string; href: string }

const fiveThousandGuideNote: SpecFootnote = {
  text: 'Need a 5,000 L tank? See the ',
  linkText: '5,000 litre guide',
  href: '/guides/5000-litre-water-tank',
}

const brochureSource = 'DORIS_Broucher-1.pdf (extracted text)'
const fourLayerTankImage = '/products/DORIS 4 layer.png'

const standardCapacities = [500, 750, 1000, 1500, 2000, 3000, 5000]

export const products: Product[] = [
  {
    slug: 'overhead-water-tank',
    name: 'Doris Premium 3 Layer - White',
    heading: 'DORIS Premium 3 Layer Overhead Water Tank, White',
    category: 'water-tank',
    typeLabel: 'Overhead water tank',
    layers: 3,
    colour: 'White',
    shortDescription:
      'White three-layer overhead water tank in seven capacities from 500 L to 5,000 L, with published diameter and height for every size.',
    description:
      'The DORIS Premium 3 Layer is a white, three-layer overhead water tank made by DORIS in Manjeri, Kerala. It comes in seven capacities from 500 L (820 mm diameter, 850 mm high) to 5,000 L (1,850 mm diameter, 2,000 mm high). It is moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer. The same tank is also made in yellow, in all seven sizes.',
    pageMetadata: {
      title: 'DORIS Premium 3 Layer White Water Tank | 500 L to 5,000 L',
      description:
        'White three-layer overhead water tank from DORIS, Kerala. Compare diameter and height for all seven capacities from 500 L to 5,000 L, plus the LLDPE material details.',
    },
    highlights: ['3 layers', '500 L to 5,000 L', 'White'],
    bestFor: [
      'Rooftop and overhead water storage for homes',
      'Apartments and commercial buildings that need larger capacities',
    ],
    hoppyTip: {
      pose: 'hoppy-measuring',
      title: 'Measure before you order',
      text: 'Check the diameter and height in the table against your roof or stand, and leave room above the tank to open the lid and connect the pipes.',
    },
    brochureSource,
    heroImage: '/products/White_3_layer.jpg',
    heroImageAlt: 'White DORIS Premium 3 Layer overhead water tank',
    heroImageDimensions: { width: 5000, height: 4000 },
    capacities: standardCapacities,
    merits: [
      'Three-layer wall with a UV-stabilised outer layer for outdoor use.',
      premiumClaims.material,
      premiumClaims.guarantee,
      'Seven capacities with published dimensions, so you can check the fit before ordering.',
    ],
    specs: [
      {
        type: 'table',
        table: {
          title: 'Dimension Details',
          columns: ['Capacity (ltr)', 'Diameter (mm)', 'Height (mm)'],
          rows: [
            [500, 820, 850],
            [750, 980, 1067],
            [1000, 1080, 1180],
            [1500, 1200, 1434],
            [2000, 1325, 1564],
            [3000, 1550, 1692],
            [5000, 1850, 2000],
          ],
        },
        footnote: fiveThousandGuideNote,
      },
      {
        type: 'table',
        table: {
          title: 'Capsule Tank Dimensions',
          columns: ['Capacity', 'Width', 'Length', 'Height'],
          rows: [
            ['1000 (Capsule)', 'W-920', 'L-1500', 1035],
            ['1500 (Capsule)', 'W-1000', 'L-1720', 1160],
          ],
        },
      },
    ],
  },
  {
    slug: 'black-2-layer-tank',
    name: 'Doris Premium 2 Layer - Black',
    heading: 'DORIS Premium 2 Layer Water Tank, Black',
    category: 'water-tank',
    typeLabel: 'Overhead water tank',
    layers: 2,
    colour: 'Black',
    shortDescription:
      'Black two-layer overhead water tank in seven capacities from 500 L to 5,000 L.',
    description:
      'The DORIS Premium 2 Layer Black is a two-layer overhead water tank made by DORIS in Manjeri, Kerala. It is available in seven capacities from 500 L to 5,000 L. It is moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer.',
    pageMetadata: {
      title: 'DORIS Premium 2 Layer Black Water Tank | 500 L to 5,000 L',
      description:
        'Black two-layer overhead water tank from DORIS, Kerala, in seven capacities from 500 L to 5,000 L. See the construction and the LLDPE material details.',
    },
    highlights: ['2 layers', '500 L to 5,000 L', 'Black'],
    bestFor: [
      'Everyday overhead water storage for homes',
      'Buyers who prefer a black tank',
    ],
    hoppyTip: {
      pose: 'hoppy-pointing',
      title: '2 layers or 3?',
      text: 'Both are UV-stabilised for outdoor use. The 3 Layer adds a third layer to the wall and lists exact dimensions for each size. Compare them in the product range.',
    },
    brochureSource,
    heroImage: '/products/Black_2_layer.jpg',
    heroImageAlt: 'Black DORIS Premium 2 Layer overhead water tank',
    heroImageDimensions: { width: 5000, height: 4000 },
    capacities: standardCapacities,
    merits: [
      'Two-layer construction for reliable everyday water storage.',
      premiumClaims.material,
      premiumClaims.guarantee,
      'Strong, durable, and easy to maintain.',
    ],
    specs: [
      {
        type: 'bullets',
        title: 'Available Capacities',
        items: ['500L', '750L', '1000L', '1500L', '2000L', '3000L', '5000L'],
        footnote: fiveThousandGuideNote,
      },
      {
        type: 'table',
        table: {
          title: '5,000 L outside size',
          columns: ['Capacity (ltr)', 'Diameter (mm)', 'Height (mm)'],
          rows: [[5000, 1850, 2000]],
        },
      },
    ],
  },
  {
    slug: 'blue-2-layer-tank',
    name: 'Doris Premium 2 Layer - Blue',
    heading: 'DORIS Premium 2 Layer Water Tank, Blue',
    category: 'water-tank',
    typeLabel: 'Overhead water tank',
    layers: 2,
    colour: 'Blue',
    shortDescription:
      'Blue two-layer overhead water tank in seven capacities from 500 L to 5,000 L.',
    description:
      'The DORIS Premium 2 Layer Blue is a two-layer overhead water tank made by DORIS in Manjeri, Kerala. It is available in seven capacities from 500 L to 5,000 L. It is moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer. The Premium 2 Layer is also made in brown, in all seven sizes.',
    pageMetadata: {
      title: 'DORIS Premium 2 Layer Blue Water Tank | 500 L to 5,000 L',
      description:
        'Blue two-layer overhead water tank from DORIS, Kerala, in seven capacities from 500 L to 5,000 L. See the construction and the LLDPE material details.',
    },
    highlights: ['2 layers', '500 L to 5,000 L', 'Blue'],
    bestFor: [
      'Everyday overhead water storage for homes',
      'Buyers who prefer a blue tank',
    ],
    hoppyTip: {
      pose: 'hoppy-pointing',
      title: '2 layers or 3?',
      text: 'Both are UV-stabilised for outdoor use. The 3 Layer adds a third layer to the wall and lists exact dimensions for each size. Compare them in the product range.',
    },
    brochureSource,
    heroImage: '/products/Blue_2_layer.jpg',
    heroImageAlt: 'Blue DORIS Premium 2 Layer overhead water tank',
    heroImageDimensions: { width: 5000, height: 4000 },
    capacities: standardCapacities,
    merits: [
      'Two-layer construction for reliable everyday water storage.',
      premiumClaims.material,
      premiumClaims.guarantee,
      'Strong, durable, and easy to maintain.',
    ],
    specs: [
      {
        type: 'bullets',
        title: 'Available Capacities',
        items: ['500L', '750L', '1000L', '1500L', '2000L', '3000L', '5000L'],
        footnote: fiveThousandGuideNote,
      },
      {
        type: 'table',
        table: {
          title: '5,000 L outside size',
          columns: ['Capacity (ltr)', 'Diameter (mm)', 'Height (mm)'],
          rows: [[5000, 1850, 2000]],
        },
      },
    ],
  },
  {
    slug: 'cool-tank',
    name: 'Cool Tank',
    heading: 'DORIS Cool Tank: 4 Layer Water Tank',
    category: 'water-tank',
    typeLabel: 'Overhead water tank',
    layers: 4,
    colour: 'White',
    shortDescription:
      'Four-layer white water tank with a cooling layer and a black light-blocking layer, designed for hot climates.',
    description:
      'The DORIS Cool Tank is a white, four-layer overhead water tank designed for hot conditions. A dedicated cooling layer is designed to limit changes in water temperature. A black layer blocks light, which helps inhibit algae growth, and a UV-stabilised white outer layer faces the sun. DORIS makes it in Manjeri, Kerala.',
    pageMetadata: {
      title: 'DORIS Cool Tank | 4-Layer Water Tank for Hot Climates',
      description:
        'The DORIS Cool Tank is a white four-layer overhead water tank with a cooling layer, a black light-blocking layer and a UV-stabilised outer layer. See what each layer does.',
    },
    highlights: ['4 layers', 'Cooling layer', 'White'],
    bestFor: [
      'Rooftops in direct sun, where stored water heats up',
      'Homes that want a tank that limits light and algae',
    ],
    hoppyTip: {
      pose: 'hoppy-thumbs-up',
      title: 'Keep the lid closed',
      text: 'The layers block light only when the tank is sealed. Keep the lid closed and place the tank where you can still reach it for inspection.',
    },
    brochureSource,
    heroImage: '/products/doris-cool-tank.webp',
    heroImageAlt: 'White DORIS Cool Tank with green DORIS branding and the Cool Tank label',
    heroImageDimensions: { width: 1402, height: 1122 },
    // GEO-059: sizes approved by Management (GEO-051 gate C6, 18 December 2026). Prices are in lib/price-list.ts.
    capacities: [1000, 1500],
    merits: [
      'Cooling layer designed to limit changes in water temperature in hot conditions.',
      'Black middle layer blocks light, which helps inhibit algae growth.',
      'UV-stabilised outer layer made from 100% virgin material.',
      'White inner layer makes it easier to see the water and inspect the tank.',
    ],
    specs: [
      {
        type: 'ordered',
        title: 'What each of the four layers does',
        note: 'From the inside out',
        items: [
          {
            name: 'White inner layer',
            purpose: 'Gives a light-coloured interior, so you can see the water clearly.',
          },
          {
            name: 'Cooling layer',
            purpose: 'A transparent layer designed to help maintain the water temperature.',
          },
          {
            name: 'Black layer',
            purpose: 'Blocks light and protects against UV radiation.',
          },
          {
            name: 'Virgin white UV layer',
            purpose: 'Outer layer that protects the tank from direct sunlight.',
          },
        ],
      },
    ],
  },
  {
    slug: 'easy-clean-tank',
    name: 'DORIS Easy Clean 5-Layer Water Tank',
    category: 'water-tank',
    typeLabel: 'Overhead water tank',
    layers: 5,
    colour: 'White',
    shortDescription:
      'Five-layer water tank with a curved base and a dedicated bottom drain for routine flushing.',
    description:
      'The DORIS Easy Clean combines five-layer construction with a curved base and a dedicated bottom drain. The two light-blocking layers are designed to limit sunlight entering the tank, while the curved base guides settled sediment toward the drain for routine flushing. It is supplied with a dedicated support stand and carries a 10-year limited warranty on the tank body.',
    pageMetadata: {
      title: 'DORIS Easy Clean 5-Layer Water Tank | 1,000 L',
      description:
        'Explore the white DORIS Easy Clean 1,000 L water tank. See the purpose of each of its five layers, the 36 kg listed weight, and how the bottom drain supports routine flushing.',
    },
    highlights: ['1,000 L capacity', '36 kg listed weight', 'White'],
    bestFor: [
      'Areas where sand or sediment collects in stored water',
      'Owners who want routine flushing through a dedicated bottom drain',
    ],
    alternateName: 'DORIS Self Clean 5 Layer Water Tank',
    hoppyTip: {
      pose: 'hoppy-with-hose',
      title: 'Flush little and often',
      text: 'Open the bottom drain during routine maintenance so loose sediment flows out before it builds up.',
    },
    faqs: [
      {
        question: 'Does the Easy Clean tank come with a stand?',
        answer:
          'Yes. The Easy Clean, also sold as the DORIS Self Clean tank, is supplied with a dedicated support stand. The stand comes in three heights: 2.5 ft, 4 ft and 6 ft. Inspect the stand regularly for rust, and repaint it with an anti-corrosion paint at least once every three years.',
      },
      {
        question: 'What does the Easy Clean warranty cover?',
        answer:
          'The tank body has a 10-year limited warranty against manufacturing defects from the date of purchase, subject to the terms on the warranty card. Damage from stand failure, misuse, accidental impact, chemicals, fire, unauthorised modifications, natural disasters or lack of maintenance is not covered.',
      },
      {
        question: 'How does the Easy Clean bottom drain work?',
        answer:
          'Heavier particles such as sand settle to the bottom. The curved base guides them toward the drain at its lowest point, and water flowing out through the drain carries loose sediment with it.',
      },
      // GEO-051 · 0.6: flushing interval reported by Management, 18 December 2026. FAQ answers are plain text, so no link.
      { question: 'How often should I flush the Easy Clean tank?', answer: 'Twice a month, through the bottom drain.' },
    ],
    feature: {
      title: 'How Easy Clean works',
      description:
        'The curved base and dedicated bottom drain make it easier to flush out loose sediment during routine maintenance.',
      steps: [
        {
          name: 'Sediment settles',
          purpose: 'Heavier particles such as sand settle toward the bottom under gravity.',
        },
        {
          name: 'The curved base guides sediment',
          purpose: 'The base helps guide settled particles toward the drain at its lowest point.',
        },
        {
          name: 'The bottom drain supports flushing',
          purpose: 'Water flowing out through the dedicated drain carries loose sediment with it.',
        },
      ],
      illustration: {
        src: '/products/easy-clean-flushing.svg',
        alt: 'Tank cross-section with arrows showing sediment settling through the water and moving along the curved base toward the bottom drain.',
        width: 480,
        height: 348,
        caption: 'Illustration of gravity-assisted flushing. Schematic only.',
      },
    },
    brochureSource,
    heroImage: '/products/doris-easy-clean-5-layer.webp',
    heroImageAlt: 'White DORIS Easy Clean 5 Layer tank with a curved base and bottom drain, on its support stand',
    heroImageDimensions: { width: 1086, height: 1448 },
    capacities: [1000],
    merits: [
      'Curved base and dedicated bottom drain for routine sediment flushing.',
      'Two light-blocking layers within a five-layer wall.',
      'Supplied with a dedicated support stand, in 2.5 ft, 4 ft or 6 ft heights.',
      '10-year limited warranty on the tank body against manufacturing defects.',
    ],
    warranty: {
      summary:
        'The DORIS Easy Clean (Self Clean) LLDPE water tank is covered by a limited warranty for 10 years from the date of purchase against manufacturing defects in the tank body, subject to the terms on the warranty card.',
      sections: [
        {
          title: 'Stand care',
          text: 'Inspect the support stand regularly for rust or damage and treat any rust promptly. Repaint it with a suitable anti-corrosion paint at least once every three years, and keep it on a firm, level surface.',
        },
        {
          title: 'Use and maintenance',
          text: 'Use the tank only for water storage and keep the lid closed. Clean and inspect it periodically, connect plumbing without excessive force, and do not drill or modify the tank without authorisation.',
        },
        {
          title: 'Not covered',
          text: 'Damage caused by improper use, stand failure, misuse, accidental impact, chemicals, fire, unauthorised modifications, natural disasters or lack of maintenance.',
        },
        {
          title: 'Making a claim',
          text: 'Contact an authorised DORIS dealer or DORIS customer support with the original purchase invoice, the warranty card, the product details and clear photos of the issue. DORIS may inspect the tank before approving a claim.',
        },
        {
          title: 'Good to know',
          text: 'The Easy Clean design reduces cleaning effort but does not replace periodic inspection and maintenance. The warranty depends on following the recommended use and maintenance.',
        },
      ],
      card: {
        src: '/products/doris-self-clean-warranty-card.webp',
        alt: 'DORIS Self Clean LLDPE water tank 10-year warranty and guarantee card, front and back',
        width: 1200,
        height: 890,
      },
    },
    specs: [
      {
        type: 'ordered',
        title: 'What each of the five layers does',
        note: 'From the outside in',
        items: [
          {
            name: 'UV-stabilized white polyethylene',
            purpose: 'Forms the outer surface and is designed to resist UV exposure outdoors.',
          },
          {
            name: 'First light-blocking layer',
            purpose: 'Helps limit sunlight passing through the tank wall.',
          },
          {
            name: 'White polyethylene middle layer',
            purpose: 'Separates the two light-blocking layers.',
          },
          {
            name: 'Second light-blocking layer',
            purpose: 'Adds another barrier to sunlight reaching the stored water.',
          },
          {
            name: 'White inner layer',
            purpose: 'Provides a light-coloured interior for easier visual inspection.',
          },
        ],
      },
    ],
  },
  {
    slug: 'four-layer-foam-tank',
    name: 'Doris Premium 4 Layer Foam tank - White',
    heading: 'DORIS Premium 4 Layer Foam Water Tank, White',
    category: 'water-tank',
    typeLabel: 'Insulated water tank',
    layers: 4,
    colour: 'White',
    shortDescription:
      'White four-layer water tank with 50 mm PUF insulation, in 1,000 L and 1,500 L capacities.',
    description:
      'The DORIS Premium 4 Layer Foam tank is a white, insulated water tank with 50 mm of PUF (polyurethane foam) insulation that reduces heat transfer through the wall. DORIS lists an operating range of –40°C to +80°C, so stored water stays cooler in summer and is protected from freezing in winter. It is available in 1,000 L and 1,500 L.',
    pageMetadata: {
      title: 'DORIS 4 Layer Foam Insulated Water Tank | 50 mm PUF',
      description:
        'White DORIS water tank with 50 mm PUF insulation and a listed –40°C to +80°C operating range, in 1,000 L and 1,500 L. See the construction and material details.',
    },
    highlights: ['4 layers', '50 mm PUF insulation', '1,000 L and 1,500 L'],
    bestFor: [
      'Very hot rooftops where water heats up during the day',
      'Locations that need protection from temperature extremes',
    ],
    hoppyTip: {
      pose: 'hoppy-measuring',
      title: 'Insulation adds thickness',
      text: 'The 50 mm foam layer makes the wall thicker, so confirm the outside dimensions with DORIS before you plan the space.',
    },
    brochureSource,
    heroImage: fourLayerTankImage,
    heroImageAlt: 'White DORIS 4 Layer water tank',
    heroImageDimensions: { width: 860, height: 504 },
    capacities: [1000, 1500],
    merits: [
      '50 mm PUF insulation reduces heat transfer through the tank wall.',
      'Listed operating range of –40°C to +80°C.',
      'Corrosion-resistant materials for long-lasting performance.',
      'High-strength UV protection on the outer surface.',
    ],
    specs: [
      {
        type: 'bullets',
        title: 'Construction and Capacities',
        items: [
          'White foam layer',
          'High-strength UV protection',
          'Available in 1000L and 1500L capacities',
        ],
      },
    ],
  },
  {
    slug: 'septic-tank',
    name: 'Doris Premium Heavy Duty Septic Tanks - D Series',
    category: 'septic-tank',
    typeLabel: 'Septic tank',
    shortDescription:
      'Heavy-duty septic tanks in three sizes, from 15–20 to 35–45 flushes, with uniform wall thickness and two 400 mm manholes.',
    description:
      'The DORIS D Series is a heavy-duty polyethylene septic tank made by DORIS in Manjeri, Kerala. It comes in three sizes rated by daily flushes: D3 (15–20 flushes, 2,150 mm long, 700 mm diameter), D2 (25–35 flushes) and D1 (35–45 flushes, 2,500 mm long, 850 mm diameter). Every model has two 400 mm manholes.',
    pageMetadata: {
      // GEO-067 (Management, 21 Dec 2026).
      title: 'Plastic Septic Tank, D Series: 15 to 45 Flushes | DORIS',
      description:
        'Readymade plastic septic tank made by DORIS in Manjeri, Kerala. Heavy-duty D Series in three sizes, from 15–20 to 35–45 flushes a day. Sizes and prices.',
    },
    highlights: ['3 sizes', '15 to 45 flushes', '2 manholes'],
    bestFor: [
      'Homes and buildings without a sewer connection',
      'Sites that need a compact cylindrical tank with two manholes',
    ],
    hoppyTip: {
      pose: 'hoppy-pointing',
      title: 'Size it by flushes',
      text: 'Count the toilet flushes your building uses in a day and pick the model whose range covers it. If you are between sizes, ask DORIS before you order.',
    },
    // GEO-057 · C9 (Management, 20 Dec 2026, register A18).
    faqs: [
      {
        question: 'Is the DORIS D Series a readymade septic tank?',
        answer:
          'Yes. The D Series is a readymade plastic septic tank. DORIS moulds it from polyethylene at its factory in Manjeri, so the tank is not built on site. It is installed in a prepared pit.',
      },
      { question: 'Is the D Series a PVC septic tank?', answer: 'No. It is moulded from polyethylene (LLDPE), not PVC.' },
    ],
    brochureSource,
    heroImage: '/products/Septic_D_Series.jpg',
    heroImageAlt: 'DORIS D Series heavy-duty septic tank',
    heroImageDimensions: { width: 6000, height: 4000 },
    variants: ['15–20 flushes (D3)', '25–35 flushes (D2)', '35–45 flushes (D1)'],
    optionTitle: 'Available models',
    optionDescription: 'Available in the following flush capacities',
    merits: [
      'Cost-effective alternative for septic installations.',
      'Heavy-duty, durable construction.',
      'Uniform wall thickness.',
      'Two 400 mm manholes on every model.',
    ],
    specs: [
      {
        type: 'table',
        table: {
          title: 'Dimension Details',
          columns: ['Capacity', 'Length (mm)', 'Diameter (mm)', 'Manhole (mm)'],
          rows: [
            ['15–20 flushes (D3)', 2150, 700, '400 x 2'],
            ['25–35 flushes (D2)', 2400, 780, '400 x 2'],
            ['35–45 flushes (D1)', 2500, 850, '400 x 2'],
          ],
        },
        footnote: { text: 'Fitting a D Series tank? See the ', linkText: 'installation guide', href: '/guides/septic-tank-installation-guide' },
      },
    ],
  },
  {
    slug: 'septic-tank-ug-series',
    name: 'Doris Premium Septic Tank - UG Series',
    category: 'septic-tank',
    typeLabel: 'Underground septic tank',
    shortDescription:
      'Single-moulded polyethylene septic tank with a three-chamber design for reliable underground waste processing.',
    description:
      'As the name suggests, DORIS Polyethylene Septic Tanks are made of polyethylene in a single moulding. The unique size and 3 chamber design of DORIS Polyethylene Septic Tanks play a very important role in processing waste. There are two manholes provided for convenience. The high wall thickness withstands the load and pressure of the earth to a great extent. Being lightweight, it is very easy to transport and install. These septic tanks are made from salt-resistant, non-degradable plastic. Hence, they are more suitable in saline areas. All that has to be done when fitting the tank is to connect the drain line to the inlet and the outlet to the soak pit. Cover the manholes with the lids provided and the tank is ready to use.',
    pageMetadata: {
      // GEO-067 (Management, 21 Dec 2026).
      title: 'Underground Plastic Septic Tank, 3-Chamber UG Series | DORIS',
      description:
        'Readymade three-chamber plastic septic tank made by DORIS in Manjeri, Kerala. Single-moulded UG Series, salt-resistant for saline areas, for 25 to 80 flushes a day.',
    },
    highlights: ['3 chambers', 'Single moulding', 'Salt-resistant'],
    bestFor: [
      'Underground installation at homes and buildings without a sewer connection',
      'Coastal and saline areas',
    ],
    hoppyTip: {
      pose: 'hoppy-pointing',
      title: 'Installation in two connections',
      text: 'Connect the drain line to the inlet and the outlet to the soak pit, then cover both manholes with the lids provided.',
    },
    // GEO-057 · C9 (Management, 20 Dec 2026, register A18).
    faqs: [
      {
        question: 'Is the DORIS UG Series a readymade septic tank?',
        answer:
          'Yes. The UG Series is a readymade plastic septic tank. DORIS moulds it from polyethylene in a single moulding at its factory in Manjeri, so the tank is not built on site.',
      },
      { question: 'Is the UG Series a PVC septic tank?', answer: 'No. It is moulded from polyethylene (LLDPE), not PVC.' },
    ],
    brochureSource,
    heroImage: '/products/Septc tank UGS.png',
    heroImageAlt: 'DORIS UG Series three-chamber underground septic tank',
    heroImageDimensions: { width: 382, height: 224 },
    variants: [
      '25–30 flushes (UGS 1)',
      '35–45 flushes (UGS 2)',
      '55–65 flushes (UGS 3)',
      '70–80 flushes (UGS 4)',
    ],
    optionTitle: 'Available models',
    optionDescription: 'Available in the following flush capacities',
    merits: [
      'Single-moulded polyethylene construction.',
      'Three-chamber design for processing waste.',
      'High wall thickness helps withstand earth load and pressure.',
      'Lightweight construction makes transportation and installation easier.',
      'Salt-resistant, non-degradable plastic suitable for saline areas.',
    ],
    specs: [
      {
        type: 'table',
        table: {
          title: 'UG-Series Dimensions',
          columns: ['Model', 'Length (mm)', 'Width (mm)', 'Height (mm)', 'Manhole (mm)'],
          rows: [
            ['UGS 1', 2020, 890, 1020, '400 × 2'],
            ['UGS 2', 2500, 900, 1030, '400 × 2'],
            ['UGS 3', 2400, 1000, 1200, '400 × 2'],
            ['UGS 4', 2500, 1250, 1500, '600 × 2'],
          ],
        },
      },
    ],
  },
  {
    slug: 'capsule-tank',
    name: 'Doris Premium Capsule 3 Layer - White',
    heading: 'DORIS Premium Capsule 3 Layer Water Tank, White',
    category: 'water-tank',
    typeLabel: 'Capsule water tank',
    layers: 3,
    colour: 'White',
    shortDescription:
      'Compact white three-layer capsule tank in 1,000 L and 1,500 L, for spaces with limited height.',
    description:
      'The DORIS Premium Capsule is a white, three-layer horizontal water tank made by DORIS in Manjeri, Kerala. It is available in 1,000 L (1,500 mm long, 920 mm wide, 1,035 mm high) and 1,500 L (1,720 mm long, 1,000 mm wide, 1,160 mm high). The capsule shape suits spaces with limited height, and the tank is moulded from 100% virgin material.',
    pageMetadata: {
      // GEO-057 · C8: loft wording (Management, 20 Dec 2026, register A18).
      title: 'DORIS Capsule Loft Water Tank, 3 Layer | 1,000 L and 1,500 L',
      description:
        'Low-height, horizontal three-layer capsule water tank from DORIS, Kerala, in 1,000 L and 1,500 L. Check its length, width and height for a loft or low space.',
    },
    highlights: ['3 layers', '1,000 L and 1,500 L', 'Low height'],
    bestFor: [
      'Lofts, ceilings and stands with limited headroom',
      'Residential and industrial storage',
    ],
    hoppyTip: {
      pose: 'hoppy-measuring',
      title: 'A low loft tank',
      text: 'The 1,000 L capsule stands 1,035 mm high, compared with 1,180 mm for the 1,000 L round 3 Layer tank.',
    },
    faqs: [
      {
        question: 'Is the DORIS Capsule a loft tank?',
        answer:
          'Yes. The Capsule is a low, horizontal water tank that suits lofts and other spaces with limited headroom. It is 1,035 mm high at 1,000 L and 1,160 mm high at 1,500 L. A full 1,000 L tank holds about a tonne of water, so have the slab or stand checked before you install it.',
      },
    ],
    brochureSource,
    heroImage: '/products/capsule_white.jpg',
    heroImageAlt: 'White DORIS Premium Capsule 3 Layer water tank',
    heroImageDimensions: { width: 6000, height: 4000 },
    capacities: [1000, 1500],
    merits: [
      'Space-saving horizontal design.',
      'Superior leak protection.',
      'Impact resistance.',
      'Made from 100% virgin material.',
      'Suitable for residential and industrial use.',
    ],
    specs: [
      {
        type: 'table',
        table: {
          title: 'Dimension Details (as listed in brochure)',
          columns: ['Capacity', 'Width', 'Length', 'Height'],
          rows: [
            ['1000 (Capsule)', 'W-920', 'L-1500', 1035],
            ['1500 (Capsule)', 'W-1000', 'L-1720', 1160],
          ],
        },
      },
    ],
  },
]

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function formatLitres(litres: number) {
  return `${litres.toLocaleString('en-IN')} L`
}

/** Sizes as shown on cards and in the comparison table, e.g. "500 L to 5,000 L" or "3 models". */
export function sizeSummary(product: Product) {
  if (product.capacities?.length) {
    const sorted = [...product.capacities].sort((a, b) => a - b)
    if (sorted.length === 1) return formatLitres(sorted[0])
    if (sorted.length === 2) return `${formatLitres(sorted[0])} and ${formatLitres(sorted[1])}`
    return `${formatLitres(sorted[0])} to ${formatLitres(sorted[sorted.length - 1])}`
  }
  if (product.variants?.length) return product.variants.join(', ')
  return 'Ask DORIS for sizes'
}

export const productCategories: Array<{ id: ProductCategory; title: string; description: string }> = [
  {
    id: 'water-tank',
    title: 'Water tanks',
    description: 'Overhead, insulated and capsule tanks for storing drinking and household water.',
  },
  {
    id: 'septic-tank',
    title: 'Septic tanks',
    description: 'Moulded polyethylene septic tanks sized by the number of daily flushes.',
  },
]
