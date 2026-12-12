export type ProductSpecTable = {
  title: string
  columns: string[]
  rows: Array<(string | number)[]>
}

export type Product = {
  slug: string
  name: string
  shortDescription: string
  description?: string
  pageMetadata?: { title: string; description: string }
  highlights?: string[]
  feature?: {
    title: string
    description: string
    steps: Array<{ name: string; purpose: string }>
    illustration: { src: string; alt: string; width: number; height: number; caption: string }
  }
  brochureSource: string
  heroImage: string
  heroImageCaption?: string
  optionTitle?: string
  optionDescription?: string
  merits: string[]
  specs: Array<
    | { type: 'bullets'; title: string; items: string[] }
    | { type: 'ordered'; title: string; items: Array<{ name: string; purpose: string }> }
    | { type: 'table'; table: ProductSpecTable }
  >
} & (
  | {
      heroImageDimensions: { width: number; height: number }
      capacities?: number[]
      variants?: string[]
    }
  | {
      heroImageDimensions?: undefined
      capacities?: never
      variants?: never
    }
)

const brochureSource = 'DORIS_Broucher-1.pdf (extracted text)'
const fourLayerTankImage = '/products/DORIS 4 layer.png'

export const products: Product[] = [
  {
    slug: 'overhead-water-tank',
    name: 'Doris Premium 3 Layer - White',
    shortDescription:
      'Healthy, hygienic water tanks with dimension options from 500L to 5000L (plus capsule variants).',
    brochureSource,
    heroImage: '/products/White_3_layer.jpg',
    heroImageDimensions: { width: 5000, height: 4000 },
    capacities: [500, 750, 1000, 1500, 2000, 3000, 5000],
    merits: [
      '100% pure, high-quality LLDPE material for durability and longevity.',
      '100% virgin construction (heavy-duty, premium materials).',
      'FDA approved.',
      'Food grade LLDPE.',
      'Anti-microbial protection.',
      'Cancer free (free from cancer-causing chemicals).',
      'Multi-layer protection for clean, fresh and safe water.',
      'Hygienic design to prevent bacteria growth.',
      'UV stabilised.',
      "Plumber's choice.",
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
    shortDescription:
      'Durable two-layer overhead water tank available in capacities from 500L to 5000L.',
    brochureSource,
    heroImage: '/products/Black_2_layer.jpg',
    heroImageDimensions: { width: 5000, height: 4000 },
    capacities: [500, 750, 1000, 1500, 2000, 3000, 5000],
    merits: [
      'Two-layer construction for reliable everyday water storage.',
      'Made from high-quality virgin LLDPE material.',
      'Food-grade inner layer for hygienic water storage.',
      'UV-stabilised exterior for outdoor durability.',
      'Strong, durable, and easy to maintain.',
    ],
    specs: [
      {
        type: 'bullets',
        title: 'Available Capacities',
        items: ['500L', '750L', '1000L', '1500L', '2000L', '3000L', '5000L'],
      },
    ],
  },
  {
    slug: 'blue-2-layer-tank',
    name: 'Doris Premium 2 Layer - Blue',
    shortDescription:
      'Durable two-layer overhead water tank available in capacities from 500L to 5000L.',
    brochureSource,
    heroImage: '/products/Blue_2_layer.jpg',
    heroImageDimensions: { width: 5000, height: 4000 },
    capacities: [500, 750, 1000, 1500, 2000, 3000, 5000],
    merits: [
      'Two-layer construction for reliable everyday water storage.',
      'Made from high-quality virgin LLDPE material.',
      'Food-grade inner layer for hygienic water storage.',
      'UV-stabilised exterior for outdoor durability.',
      'Strong, durable, and easy to maintain.',
    ],
    specs: [
      {
        type: 'bullets',
        title: 'Available Capacities',
        items: ['500L', '750L', '1000L', '1500L', '2000L', '3000L', '5000L'],
      },
    ],
  },
  {
    slug: 'cool-tank',
    name: 'Cool Tank',
    shortDescription:
      'Heat-resistant multi-layer tank designed to keep water cool and refreshing in hot conditions.',
    brochureSource,
    heroImage: fourLayerTankImage,
    heroImageCaption: 'Reference photo of the DORIS 4 Layer 1000 L tank.',
    merits: [
      'Advanced heat-resistant technology helps keep water cool in extreme temperatures.',
      'Multi-layer insulation reduces temperature fluctuations.',
      'Helps inhibit algae formation for cleaner water.',
      'Designed for comfort and freshness all year round.',
    ],
    specs: [
      {
        type: 'bullets',
        title: 'Layer Construction',
        items: [
          'Anti-Bacterial White Layer (Protect From Bacteria & Clear Visibility of Water)',
          'Transparent Cooling Layer (Maintain Water Temperature)',
          'Black Layer (Protect From U.V. Radiation)',
          '100% Virgin White UV Layer (Protect From Direct Sun Light)',
        ],
      },
    ],
  },
  {
    slug: 'easy-clean-tank',
    name: 'DORIS Easy Clean 5-Layer Water Tank',
    shortDescription:
      'Five-layer water tank with a curved base and a dedicated bottom drain for routine flushing.',
    description:
      'The DORIS Easy Clean combines five-layer construction with a curved base and a dedicated bottom drain. The two light-blocking layers are designed to limit sunlight entering the tank, while the curved base guides settled sediment toward the drain for routine flushing.',
    pageMetadata: {
      title: 'DORIS Easy Clean 5-Layer Water Tank | 1,000 L',
      description:
        'Explore the white DORIS Easy Clean 1,000 L water tank. See the purpose of each of its five layers, the 36 kg listed weight, and how the bottom drain supports routine flushing.',
    },
    highlights: ['1,000 L capacity', '36 kg listed weight', 'White'],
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
    heroImage: '/products/Doris SelfClean.png',
    heroImageDimensions: { width: 860, height: 504 },
    capacities: [1000],
    merits: [],
    specs: [
      {
        type: 'ordered',
        title: 'What each of the five layers does',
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
    shortDescription:
      'Advanced 4-layer foam tank designed to support healthier living and long-lasting performance.',
    description:
      'DORIS PUF insulated water tanks are engineered to handle extreme conditions. The thick 50 mm PUF insulation helps maintain water temperature by reducing heat transfer. These tanks can effectively withstand temperatures ranging from –40°C to +80°C, ensuring your water stays cooler in summer and protected from freezing in winter. This makes them one of the best water tank choices for both residential and commercial needs.',
    brochureSource,
    heroImage: fourLayerTankImage,
    heroImageDimensions: { width: 860, height: 504 },
    capacities: [1000, 1500],
    merits: [
      "Foam's antimicrobial properties help eliminate harmful bacteria and viruses.",
      'Supports a strong immune system (as described in brochure).',
      'Corrosion-resistant materials for long-lasting performance.',
      'Delivers pure, cool, and healthy water every day.',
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
    shortDescription:
      'Cost-effective septic tanks with durable design, uniform thickness, and elegant finish.',
    brochureSource,
    heroImage: '/products/Septic_D_Series.jpg',
    heroImageDimensions: { width: 6000, height: 4000 },
    variants: [
      '15–20 flushes (D3)',
      '25–35 flushes (D2)',
      '35–45 flushes (D1)',
    ],
    optionTitle: 'Available models',
    optionDescription: 'Available in the following flush capacities',
    merits: [
      'Cost-effective solution.',
      'Remarkable durability.',
      'Uniform thickness.',
      'Elegant design.',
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
      },
    ],
  },
  {
    slug: 'septic-tank-ug-series',
    name: 'Doris Premium Septic Tank - UG Series',
    shortDescription:
      'Single-moulded polyethylene septic tank with a three-chamber design for reliable underground waste processing.',
    description:
      'As the name suggests, DORIS Polyethylene Septic Tanks are made of polyethylene in a single moulding. The unique size and 3 chamber design of DORIS Polyethylene Septic Tanks play a very important role in processing waste. There are two manholes provided for convenience. The high wall thickness withstands the load and pressure of the earth to a great extent. Being lightweight, it is very easy to transport and install. These septic tanks are made from salt-resistant, non-degradable plastic. Hence, they are more suitable in saline areas. All that has to be done when fitting the tank is to connect the drain line to the inlet and the outlet to the soak pit. Cover the manholes with the lids provided and the tank is ready to use.',
    brochureSource,
    heroImage: '/products/Septc tank UGS.png',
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
          columns: [
            'Model',
            'Length (mm)',
            'Width (mm)',
            'Height (mm)',
            'Manhole (mm)',
          ],
          rows: [
            ['UGS 1', 2020, 890, 1020, '400 × 2'],
            ['UGS 2', 2500, 900, 1030, '400 × 2'],
            ['UGS 3', 2400, 1000, 1200, '400 × 2'],
            ['UGS 4', 2500, 1250, 1500, '600 × 2'],
            ['UGS 5', 2600, 1350, 1600, '600 × 2'],
          ],
        },
      },
    ],
  },
  {
    slug: 'capsule-tank',
    name: 'Doris Premium Capsule 3 Layer - White',
    shortDescription:
      'Compact, strong, and reliable tank with space-saving design and superior leak protection.',
    brochureSource,
    heroImage: '/products/capsule_white.jpg',
    heroImageDimensions: { width: 6000, height: 4000 },
    capacities: [1000, 1500],
    merits: [
      'Space-saving design.',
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
