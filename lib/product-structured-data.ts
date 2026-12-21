import { lowestProductPrice, productPriceFaqAnswer } from '@/lib/price-list'
import { productMaterial } from '@/lib/product-material'
import { formatLitres, sizeSummary, type Product, type ProductFaq } from '@/lib/products'

export const siteOrigin = 'https://www.dorisglobal.com'

export const dorisContact = {
  phoneDisplay: '+91 95628 45000',
  phoneE164: '+919562845000',
  email: 'info@dorisglobal.com',
} as const

export const absoluteUrl = (path: string) => `${siteOrigin}${encodeURI(path)}`

export const organization = {
  '@type': 'Organization',
  '@id': `${siteOrigin}/#organization`,
  name: 'DORIS',
  alternateName: 'Doris Water Tanks',
  legalName: 'Bmart Buildco LLP',
  foundingDate: '2021',
  url: `${siteOrigin}/`,
  logo: absoluteUrl('/Doris Logo.png'),
  telephone: dorisContact.phoneE164,
  email: dorisContact.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Manjeri',
    addressRegion: 'Kerala',
    postalCode: '676121',
    addressCountry: 'IN',
  },
}

/** Answers that are generated from the product data, so they never drift from the visible specs. */
export function getProductFaqs(product: Product): ProductFaq[] {
  const faqs: ProductFaq[] = []
  const firstTable = product.specs.find((spec) => spec.type === 'table')

  if (product.capacities?.length) {
    faqs.push({
      question: `What capacities is the ${product.name} available in?`,
      answer: `It is available in ${product.capacities.map(formatLitres).join(', ')}.`,
    })
  } else if (product.variants?.length) {
    faqs.push({
      question: `Which models of the ${product.name} are available?`,
      answer: `It is available as ${product.variants.join(', ')}.`,
    })
  }

  if (firstTable?.type === 'table') {
    const { columns, rows } = firstTable.table
    const describeRow = (row: (string | number)[]) =>
      `${row[0]}: ${row
        .slice(1)
        .map((cell, index) => `${columns[index + 1]} ${cell}`)
        .join(', ')}`
    faqs.push({
      question: `What are the dimensions of the ${product.name}?`,
      answer: `${rows.map(describeRow).join('; ')}.`,
    })
  }

  if (product.layers) {
    faqs.push({
      question: `How many layers does the ${product.name} have?`,
      answer: `It has ${product.layers} layers. The product page explains what the construction does.`,
    })
  }

  faqs.push({
    question: `What material is the ${product.name} made from?`,
    answer: `DORIS tanks are moulded from ${productMaterial.name}, made by ${productMaterial.supplier}. The supplier states that the grade meets IS 10146:1982 for polyethylene in contact with food and drinking water, and US FDA 21 CFR 177.1520.`,
  })

  faqs.push(...(product.faqs ?? []))

  // GEO-058: a product with prices answers the price question; one without keeps the enquiry answer.
  const priceAnswer = productPriceFaqAnswer(product.slug, dorisContact.phoneDisplay)
  faqs.push(
    priceAnswer
      ? { question: `What is the price of the ${product.name}?`, answer: priceAnswer }
      : {
          question: `How do I get a price for the ${product.name}?`,
          answer: `Call or WhatsApp DORIS on ${dorisContact.phoneDisplay}, email ${dorisContact.email}, or send an enquiry from the DORIS website with the capacity you need and your location.`,
        },
  )

  return faqs
}

export function getProductJsonLd(product: Product) {
  const url = `${siteOrigin}/products/${product.slug}`
  const additionalProperty = [
    { '@type': 'PropertyValue', name: 'Product type', value: product.typeLabel },
    product.layers && { '@type': 'PropertyValue', name: 'Number of layers', value: product.layers },
    { '@type': 'PropertyValue', name: 'Available sizes', value: sizeSummary(product) },
    { '@type': 'PropertyValue', name: 'Resin grade', value: productMaterial.name },
  ].filter(Boolean)
  // GEO-058: one Offer, for the lowest-priced size or model, which the Price block shows.
  const lowest = lowestProductPrice(product.slug)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': `${url}#product`,
        name: product.name,
        ...(product.alternateName ? { alternateName: product.alternateName } : {}),
        description: product.description,
        url,
        image: absoluteUrl(product.heroImage),
        category: product.typeLabel,
        ...(product.colour ? { color: product.colour } : {}),
        material: 'Linear low-density polyethylene (LLDPE)',
        brand: { '@type': 'Brand', name: 'DORIS' },
        manufacturer: { '@id': organization['@id'] },
        additionalProperty,
        ...(lowest
          ? {
              offers: {
                '@type': 'Offer',
                name: `${product.name}, ${lowest.label}`,
                price: lowest.price,
                priceCurrency: 'INR',
                // GEO-065: Management confirmed on 21 Dec 2026 that the item each Offer describes (the lowest-priced
                // entry) is kept in stock. Only the 5,000 L tanks are made to order; tests fail if one becomes the Offer.
                availability: 'https://schema.org/InStock',
                url,
              },
            }
          : {}),
      },
      organization,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteOrigin}/products` },
          { '@type': 'ListItem', position: 3, name: product.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: getProductFaqs(product).map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }
}

export function getCatalogJsonLd(products: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteOrigin}/products#page`,
        name: 'DORIS water tanks and septic tanks',
        url: `${siteOrigin}/products`,
        publisher: { '@id': organization['@id'] },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: products.length,
          itemListElement: products.map((product, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: `${siteOrigin}/products/${product.slug}`,
            name: product.name,
          })),
        },
      },
      organization,
    ],
  }
}

/** Serialises JSON-LD safely for an inline script element. */
export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') }
}

export function getHomeJsonLd(googleMapsUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...organization,
        description:
          'DORIS manufactures multi-layer polyethylene water tanks and septic tanks in Manjeri, Malappuram, Kerala, India.',
        sameAs: [googleMapsUrl],
        hasMap: googleMapsUrl,
        location: {
          '@type': 'Place',
          name: 'Doris Water Tanks',
          address: organization.address,
          geo: { '@type': 'GeoCoordinates', latitude: 11.1144567, longitude: 76.1187673 },
          hasMap: googleMapsUrl,
        },
        areaServed: { '@type': 'Country', name: 'India' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'DORIS water tanks and septic tanks',
          url: `${siteOrigin}/products`,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteOrigin}/#website`,
        name: 'DORIS',
        url: `${siteOrigin}/`,
        inLanguage: 'en-IN',
        publisher: { '@id': organization['@id'] },
      },
    ],
  }
}
