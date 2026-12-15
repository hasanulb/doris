import { siteOrigin } from '@/lib/product-structured-data'

/** GEO-048: reciprocal hreflang for a product page in English and Malayalam, as absolute URLs. */
export function productLanguageAlternates(slug: string) {
  const en = `${siteOrigin}/products/${slug}`
  return { en, ml: `${siteOrigin}/ml/products/${slug}`, 'x-default': en }
}
