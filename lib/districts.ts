// GEO-044 district pages. Every fact here traces to the GEO-044 spec section 10 (owner, GEO-038,
// 14 Dec 2026) or to lib/products.ts. Only districts that have passed their own gate are listed:
// any other /water-tanks/<district> returns 404.

import type { EnquiryDistrict } from '@/lib/analytics'
import { kozhikodeDealers, malappuramDealers } from '@/lib/district-dealers'

export type DistrictPhoto = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

/**
 * A dealer is listed only once it matches a GEO-040 register row with permission recorded.
 * Phone, Maps link and stocked products are shown only when verified; never generated.
 */
export type DistrictDealer = {
  name: string
  town: string
  phoneE164?: string
  phoneDisplay?: string
  mapsUrl?: string
  products?: string[]
}

export type District = {
  slug: EnquiryDistrict
  name: string
  metaTitle: string
  metaDescription: string
  title: string
  intro: string
  deliveryTowns: string[]
  /** Empty where DORIS does not install; installNote then says so. */
  installTowns: string[]
  dealers: DistrictDealer[]
  installationPhotos: DistrictPhoto[]
  factoryPhotos: DistrictPhoto[]
  septicPhoto?: DistrictPhoto
  faqs: { question: string; answer: string }[]
  malayalamSummary: string
  /**
   * Dealer-led layout (Kozhikode): 'Where to buy' comes first, then a delivery section with
   * these texts. Districts without it keep the Malappuram layout unchanged.
   */
  dealerLed?: {
    dealerIntro: string
    deliveryText: string
    installNote: string
    photosHeading: string
    dealerPhotos: DistrictPhoto[]
  }
}

const photoDir = '/images/district/malappuram'
const kozhikodePhotoDir = '/images/district/kozhikode'

export const districts: District[] = [
  {
    slug: 'malappuram',
    name: 'Malappuram',
    metaTitle: 'Water Tanks in Malappuram: Delivery and Installation | DORIS',
    metaDescription:
      'DORIS makes water tanks and septic tanks in Manjeri. Find 34 DORIS dealers in Malappuram district, with direct factory delivery to 8 towns and installation in 4.',
    title: 'DORIS water tanks in Malappuram',
    intro:
      'DORIS makes its water tanks and septic tanks at its factory in Manjeri, in Malappuram district, and delivers them directly from the factory to the towns listed below.',
    deliveryTowns: ['Manjeri', 'Malappuram', 'Perinthalmanna', 'Tirur', 'Nilambur', 'Kondotty', 'Kottakkal', 'Ponnani'],
    installTowns: ['Manjeri', 'Malappuram', 'Nilambur', 'Kondotty'],
    dealers: malappuramDealers,
    installationPhotos: [
      // Captions from Management, 15 Dec 2026 (GEO-044 section 9). No months were supplied.
      {
        src: `${photoDir}/installation-overhead-tank.jpg`,
        alt: 'A white DORIS water tank installed on a steel stand on a rooftop, with two men beside it',
        caption: 'DORIS overhead tank on a steel stand, Manjeri',
        width: 960,
        height: 1280,
      },
      {
        src: `${photoDir}/installation-septic-tanks.jpg`,
        alt: 'Two orange DORIS septic tanks being placed side by side in an excavated pit by workers',
        caption: 'DORIS septic tanks being installed, Manjeri',
        width: 1600,
        height: 900,
      },
      {
        // Kalikavu is the photo location only; it is not a confirmed delivery town.
        src: `${photoDir}/installation-overhead-1000l-stand.jpg`,
        alt: 'A white DORIS 1000 litre water tank on a steel stand',
        caption: 'DORIS 1000 L tank on a stand, Kalikavu',
        width: 475,
        height: 809,
      },
    ],
    factoryPhotos: [
      {
        src: `${photoDir}/factory-floor-manjeri.jpg`,
        alt: 'The DORIS factory floor in Manjeri, with the DORIS sign, moulds and finished white tanks',
        caption: 'The DORIS factory floor in Manjeri',
        width: 1200,
        height: 1600,
      },
      {
        src: `${photoDir}/delivery-loading-factory.jpg`,
        alt: 'Workers loading black and white DORIS tanks onto a DORIS pickup outside the factory',
        caption: 'Loading a DORIS pickup outside the factory',
        width: 1280,
        height: 960,
      },
      {
        src: `${photoDir}/delivery-pickup-road.jpg`,
        alt: 'A DORIS pickup on the road, loaded with black and white water tanks',
        caption: 'A DORIS pickup on a delivery run',
        width: 1280,
        height: 960,
      },
    ],
    septicPhoto: {
      src: `${photoDir}/septic-tank-stock.jpg`,
      alt: 'Rows of orange DORIS septic tanks stacked outside the factory',
      caption: 'Septic tanks in stock at the factory',
      width: 1280,
      height: 526,
    },
    faqs: [
      {
        question: 'Do you deliver to Nilambur?',
        answer: 'Yes. DORIS delivers to Nilambur directly from its factory in Manjeri, and installs tanks there too.',
      },
      {
        question: 'Who installs tanks in Kondotty?',
        answer: 'DORIS installs tanks in Kondotty itself. It also installs in Manjeri, Malappuram and Nilambur.',
      },
      {
        question: 'Do you deliver to Tirur and Ponnani?',
        answer:
          'Yes. DORIS delivers to Tirur and Ponnani directly from the factory. Installation is available in Manjeri, Malappuram, Nilambur and Kondotty.',
      },
      {
        question: 'Can I buy DORIS from a dealer in Malappuram district?',
        answer:
          "Yes. The shops listed under 'Where to buy' on this page sell DORIS tanks. Call the shop to check stock, or buy direct from the factory in Manjeri by phone or WhatsApp on +91 95628 45000.",
      },
    ],
    malayalamSummary:
      'മലപ്പുറം ജില്ലയിലെ മഞ്ചേരിയിലാണ് DORIS വാട്ടർ ടാങ്കുകൾ നിർമ്മിക്കുന്നത്. മഞ്ചേരി, മലപ്പുറം, പെരിന്തൽമണ്ണ, തിരൂർ, നിലമ്പൂർ, കൊണ്ടോട്ടി, കോട്ടക്കൽ, പൊന്നാനി എന്നിവിടങ്ങളിലേക്ക് ഫാക്ടറിയിൽ നിന്ന് നേരിട്ട് ഡെലിവറി ചെയ്യുന്നു. മഞ്ചേരി, മലപ്പുറം, നിലമ്പൂർ, കൊണ്ടോട്ടി എന്നിവിടങ്ങളിൽ ടാങ്ക് ഫിറ്റിംഗും ചെയ്തു കൊടുക്കുന്നു. ടാങ്കിന്റെ അളവും ഡെലിവറിയും അറിയാൻ WhatsApp-ൽ ഞങ്ങളെ ബന്ധപ്പെടുക.',
  },
  {
    // GEO-044 Kozhikode spec, 15 Dec 2026. DORIS does not install in Kozhikode district:
    // no text here may say or imply that DORIS or a dealer installs tanks there.
    slug: 'kozhikode',
    name: 'Kozhikode',
    metaTitle: 'Water Tanks in Kozhikode: 40 Dealers and Factory Delivery | DORIS',
    metaDescription:
      'Find 40 shops selling DORIS water tanks across Kozhikode district, from Vadakara to Thamarassery. Direct factory delivery to Kozhikode, Feroke, Ramanattukara, Vadakara and Narikkuni.',
    title: 'DORIS water tanks in Kozhikode',
    intro:
      '40 shops across Kozhikode district sell DORIS water tanks. DORIS also delivers directly from its factory in Manjeri to Kozhikode, Feroke, Ramanattukara, Vadakara and Narikkuni.',
    deliveryTowns: ['Kozhikode', 'Feroke', 'Ramanattukara', 'Vadakara', 'Narikkuni'],
    installTowns: [],
    dealers: kozhikodeDealers,
    installationPhotos: [],
    factoryPhotos: [],
    dealerLed: {
      dealerIntro: 'Call the shop to check which tanks and sizes it has in stock.',
      deliveryText:
        'DORIS delivers directly from the factory to Kozhikode, Feroke, Ramanattukara, Vadakara and Narikkuni.',
      installNote:
        "DORIS's own installation team works in Manjeri, Malappuram, Nilambur and Kondotty. It does not install in Kozhikode district.",
      photosHeading: 'DORIS tanks at shops in Kozhikode',
      // Photos and captions from Management, 15 Dec 2026. Number plates blurred; no dates (WhatsApp send dates only).
      dealerPhotos: [
        {
          src: `${kozhikodePhotoDir}/dealer-power-perambra.jpg`,
          alt: 'A white DORIS 5-layer water tank on a metal stand outside an electrical and plumbing shop',
          caption: 'DORIS tank outside Power Electricals & Plumbing, Perambra',
          width: 960,
          height: 1280,
        },
        {
          src: `${kozhikodePhotoDir}/dealer-noble-thiruvallur.jpg`,
          alt: 'Two white DORIS water tanks in plastic wrap on the ground in front of an electrical and plumbing shop',
          caption: 'DORIS tanks at Noble Electrical and Plumbing, Thiruvallur',
          width: 1280,
          height: 960,
        },
        {
          src: `${kozhikodePhotoDir}/dealer-nova-perambra.jpg`,
          alt: 'A black and a white DORIS water tank in plastic wrap at a shop front at night, with other tanks behind',
          caption: 'DORIS tanks at Nova Builders, Perambra',
          width: 720,
          height: 960,
        },
      ],
    },
    faqs: [
      {
        question: 'Do you deliver to Kozhikode city?',
        answer:
          'Yes. DORIS delivers directly from its factory in Manjeri to Kozhikode city, Feroke, Ramanattukara, Vadakara and Narikkuni.',
      },
      {
        question: 'Where can I buy DORIS in Vadakara or Perambra?',
        answer:
          "Several shops in the north of the district sell DORIS, including in Vadakara, Thiruvallur, Orkkatteri and Perambra. See the list under 'Where to buy' and call the shop to check stock.",
      },
      {
        question: 'Does DORIS install tanks in Kozhikode?',
        answer:
          'No. DORIS installs tanks in Manjeri, Malappuram, Nilambur and Kondotty only. In Kozhikode district, DORIS delivers the tank and you arrange the fitting.',
      },
      {
        question: 'Can I order straight from the factory?',
        answer:
          'Yes. Call or WhatsApp DORIS on +91 95628 45000. Delivery is direct to Kozhikode, Feroke, Ramanattukara, Vadakara and Narikkuni.',
      },
    ],
    // Approved by Management as written, 15 Dec 2026 (spec section 7).
    malayalamSummary:
      'കോഴിക്കോട് ജില്ലയിലെ 40 കടകളിൽ DORIS വാട്ടർ ടാങ്കുകൾ ലഭ്യമാണ്. മലപ്പുറം ജില്ലയിലെ മഞ്ചേരിയിലുള്ള ഫാക്ടറിയിൽ നിന്ന് കോഴിക്കോട്, ഫറോക്ക്, രാമനാട്ടുകര, വടകര, നരിക്കുനി എന്നിവിടങ്ങളിലേക്ക് നേരിട്ട് ഡെലിവറി ചെയ്യുന്നു. സ്റ്റോക്ക് അറിയാൻ കടയിലേക്ക് വിളിക്കുക, അല്ലെങ്കിൽ WhatsApp-ൽ ഞങ്ങളെ ബന്ധപ്പെടുക.',
  },
]

export function getDistrictBySlug(slug: string) {
  return districts.find((district) => district.slug === slug)
}
