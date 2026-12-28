/**
 * Internal links to guides from the footer and product pages.
 * GEO-046 started the product lists; GEO-051 · 0.7 added the three buyer guides.
 */

/** Footer quick links, in display order. Shared by the English and Malayalam pages. */
export const footerGuides = [
  { href: '/guides/how-to-clean-water-tank', label: 'How to clean a water tank' },
  { href: '/guides/1000-litre-water-tank-size-guide', label: '1,000 L tank size guide' },
  { href: '/guides/septic-tank-size-guide', label: 'Septic tank size guide' },
  // GEO-068 (Management, 22 Dec 2026: "Approved, add both links"), next to the size guide.
  { href: '/guides/septic-tank-design', label: 'Septic tank design' },
  { href: '/guides/what-is-lldpe-water-tank', label: 'What is LLDPE?' },
  { href: '/guides/5000-litre-water-tank', label: '5,000 L tank guide' },
  { href: '/guides/septic-tank-installation-guide', label: 'How to install a septic tank' },
  { href: '/guides/water-tank-price-list', label: 'Water tank price list' },
  // GEO-051 · 0.7. The self-cleaning label is the guide's question, never a
  // product-like name such as "Self-cleaning water tanks" (register B4).
  { href: '/guides/which-water-tank-to-buy', label: 'Which water tank should I buy?' },
  { href: '/guides/self-cleaning-water-tank', label: 'Is there a self-cleaning water tank?' },
  { href: '/guides/plastic-vs-concrete-septic-tank', label: 'Plastic or concrete septic tank?' },
  // GEO-060
  { href: '/guides/500-litre-water-tank', label: '500 L tank guide' },
  { href: '/guides/2000-litre-water-tank', label: '2,000 L tank guide' },
  // GEO-061
  { href: '/guides/plastic-vs-steel-water-tank', label: 'Plastic or steel water tank?' },
  // GEO-072: the state page, before its four districts.
  { href: '/water-tanks/kerala', label: 'Water tanks in Kerala' },
  { href: '/water-tanks/malappuram', label: 'Water tanks in Malappuram' },
  { href: '/water-tanks/kozhikode', label: 'Water tanks in Kozhikode' },
  { href: '/water-tanks/kannur', label: 'Water tanks in Kannur' },
  { href: '/water-tanks/kasaragod', label: 'Water tanks in Kasaragod' },
] as const

/** Guides listed on product pages, by product category. */
const productGuideSlugsByCategory: Record<string, readonly string[]> = {
  'water-tank': ['which-water-tank-to-buy', 'how-to-clean-water-tank', '1000-litre-water-tank-size-guide'],
  // GEO-068: the design guide after the size guide.
  'septic-tank': ['septic-tank-size-guide', 'septic-tank-design', 'plastic-vs-concrete-septic-tank'],
}

/** Guides listed first on one product page only, before its category's list. */
const productGuideSlugsFirst: Record<string, readonly string[]> = {
  'easy-clean-tank': ['self-cleaning-water-tank'],
}

/** Guide slugs for a product page, in display order. */
export function productGuideSlugs(product: { slug: string; category: string }): string[] {
  return [
    ...(productGuideSlugsFirst[product.slug] ?? []),
    ...(productGuideSlugsByCategory[product.category] ?? []),
  ]
}
