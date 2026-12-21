import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ProductGoogleRating } from '@/components/google-reviews'
import { ProductCard } from '@/components/product-card'
import { ProductMaterialSection } from '@/components/product-material-section'
import { getGoogleReviewsConfig } from '@/lib/google-reviews-server'
import { productGuideSlugs } from '@/lib/guide-links'
import { guides } from '@/lib/guides'
import { factoryPriceNote, isSepticPriceSlug, productPriceSentence, septicExclusionNote } from '@/lib/price-list'
import { productLanguageAlternates } from '@/lib/product-language'
import { productMaterial } from '@/lib/product-material'
import { dorisContact, getProductFaqs, getProductJsonLd, jsonLdScript } from '@/lib/product-structured-data'
import { getProductBySlug, hasPremiumClaims, products, sizeSummary, type SpecFootnote } from '@/lib/products'
import { getMlProductBySlug, mlLabels } from '@/lib/products-ml'
import { septicHub, septicHubLinkText } from '@/lib/septic-tanks'

const hoppySizes = {
  'hoppy-measuring': { width: 213, height: 440 },
  'hoppy-pointing': { width: 159, height: 290 },
  'hoppy-thumbs-up': { width: 184, height: 290 },
  'hoppy-with-hose': { width: 231, height: 440 },
  'hoppy-seated': { width: 281, height: 440 },
} as const

type ProductPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()

  return {
    ...product.pageMetadata,
    alternates: {
      canonical: `/products/${product.slug}`,
      // GEO-048: hreflang only when the Malayalam page exists.
      ...(getMlProductBySlug(product.slug) ? { languages: productLanguageAlternates(product.slug) } : {}),
    },
    openGraph: {
      title: product.pageMetadata.title,
      description: product.pageMetadata.description,
      url: `/products/${product.slug}`,
      siteName: 'DORIS',
      type: 'website',
      images: [{ url: encodeURI(product.heroImage), alt: product.heroImageAlt }],
    },
  }
}

/** GEO-049: a one-line note with a link under a spec block. */
function SpecFootnoteLine({ footnote }: { footnote: SpecFootnote }) {
  return (
    <p className="mt-4 text-[#515154]">
      {footnote.text}
      <Link href={footnote.href} prefetch={false} className="font-medium text-[#00584e] underline underline-offset-2 hover:text-[#003e37]">
        {footnote.linkText}
      </Link>
      .
    </p>
  )
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()
  const { feature } = product
  const faqs = getProductFaqs(product)
  const priceSentence = productPriceSentence(product.slug)
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3)
  const portrait = product.heroImageDimensions.height > product.heroImageDimensions.width
  const productGuides = productGuideSlugs(product)
    .map((guideSlug) => guides.find((guide) => guide.slug === guideSlug))
    .filter((guide) => guide !== undefined)

  const glance = [
    { term: 'Type', value: product.typeLabel },
    product.layers ? { term: 'Layers', value: String(product.layers) } : null,
    {
      term: product.capacities?.length ? 'Capacities' : product.variants?.length ? 'Models' : 'Sizes',
      value: sizeSummary(product),
    },
    product.colour ? { term: 'Colour', value: product.colour } : null,
    { term: 'Material', value: `LLDPE (${productMaterial.shortName})` },
    { term: 'Made in', value: 'Manjeri, Kerala, India' },
  ].filter((item): item is { term: string; value: string } => Boolean(item))

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(getProductJsonLd(product))} />

      <div className="geo031-hero pb-12 pt-28 sm:pt-32">
        <div className="geo031-shell">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 text-sm">
            <nav aria-label="Breadcrumb" className="text-[#6e6e73]">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-[#00584e]">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/products" className="hover:text-[#00584e]">Products</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-medium text-[#1d1d1f]">{product.name}</li>
              </ol>
            </nav>
            {getMlProductBySlug(product.slug) && (
              <a href={`/ml/products/${product.slug}`} hrefLang="ml" lang="ml" className="font-semibold text-[#00584e] hover:underline">
                {mlLabels.readInMalayalam}
              </a>
            )}
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <figure className="overflow-hidden rounded-[2rem] border border-[#e2e6e5] bg-white">
              <div className={`geo031-media relative ${portrait ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
                <Image
                  src={product.heroImage}
                  alt={product.heroImageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-contain p-6 sm:p-10"
                />
              </div>
              {product.heroImageCaption && (
                <figcaption className="border-t border-[#e2e6e5] px-5 py-3 text-sm text-[#515154]">
                  {product.heroImageCaption}
                </figcaption>
              )}
            </figure>

            <div className={product.highlights?.length ? 'order-first lg:order-none' : undefined}>
              <p className="geo031-eyebrow">{product.typeLabel} · DORIS</p>
              <h1 className="geo031-title mt-3">{product.heading ?? product.name}</h1>
              {product.alternateName && (
                <p className="mt-2 text-[#515154]">Also sold as the {product.alternateName}</p>
              )}
              {product.highlights?.length ? (
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Highlights">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="geo031-chip">{highlight}</li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-4">
                <ProductGoogleRating config={getGoogleReviewsConfig()} />
              </div>
              <p className="geo031-lead mt-5">{product.description}</p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 rounded-3xl border border-[#e2e6e5] bg-white p-6">
                {glance.map(({ term, value }) => (
                  <div key={term}>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]">{term}</dt>
                    <dd className="mt-1 font-semibold leading-snug">{value}</dd>
                  </div>
                ))}
              </dl>

              {priceSentence && (
                <section aria-labelledby="price-heading" className="mt-4 rounded-3xl border border-[#e2e6e5] bg-white p-6">
                  <h2 id="price-heading" className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73]">Price</h2>
                  <p className="mt-1 font-semibold leading-snug">{priceSentence}</p>
                  <p className="mt-3 text-sm text-[#515154]">
                    {factoryPriceNote}
                    {isSepticPriceSlug(product.slug) && ` ${septicExclusionNote}`} The{' '}
                    <Link href="/guides/water-tank-price-list" prefetch={false} className="font-medium text-[#00584e] underline underline-offset-2 hover:text-[#003e37]">
                      DORIS price list
                    </Link>{' '}
                    has every size and model.
                  </p>
                  {isSepticPriceSlug(product.slug) && (
                    // GEO-067: link to the septic tanks page.
                    <p className="mt-2 text-sm">
                      <Link href={septicHub.path} prefetch={false} className="font-medium text-[#00584e] underline underline-offset-2 hover:text-[#003e37]">
                        {septicHubLinkText}
                      </Link>
                    </p>
                  )}
                </section>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <Link data-doris-contact="enquiry_link" data-doris-placement="product_hero" className="geo031-button" href="/#contact">Enquire about this tank</Link>
                <a data-doris-contact="phone" data-doris-placement="product_hero" className="geo031-button geo031-button-secondary" href={`tel:${dorisContact.phoneE164}`}>
                  Call {dorisContact.phoneDisplay}
                </a>
                <a className="geo031-button geo031-button-secondary" href="/brochure/doris-brochure.pdf" download="DORIS_Brochure.pdf">
                  Download brochure
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section aria-label="Uses and benefits" className="geo031-section !pt-12">
        <div className="geo031-shell grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,.9fr)]">
          <div className="geo031-panel">
            <h2 className="text-xl font-semibold tracking-tight">Best for</h2>
            <ul className="mt-4 space-y-3 text-[#3a3a3c]">
              {product.bestFor.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-0.5 text-[#00584e]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          {product.merits.length > 0 ? (
            <div className="geo031-panel">
              <h2 className="text-xl font-semibold tracking-tight">Key features</h2>
              <ul className="mt-4 space-y-3 text-[#3a3a3c]">
                {product.merits.map((merit) => (
                  <li key={merit} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00584e]" />
                    <span>{merit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="geo031-panel">
              <h2 className="text-xl font-semibold tracking-tight">Construction</h2>
              <p className="mt-4 leading-relaxed text-[#3a3a3c]">
                {product.layers ? `${product.layers}-layer wall. ` : ''}See the layer-by-layer details in the specifications below.
              </p>
            </div>
          )}
          <aside aria-label="Hoppy’s tip" className="geo031-panel flex items-center gap-4 !bg-[#e3f3ef] !border-[#cfe9e2]">
            <Image
              src={`/geo-030/${product.hoppyTip.pose}.webp`}
              alt=""
              {...hoppySizes[product.hoppyTip.pose]}
              className="geo031-hoppy-art h-32 w-auto shrink-0"
            />
            <div>
              <p className="geo031-eyebrow">Hoppy’s tip</p>
              <h2 className="mt-1 text-lg font-semibold leading-snug">{product.hoppyTip.title}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#3a3a3c]">{product.hoppyTip.text}</p>
            </div>
          </aside>
        </div>
      </section>

      {feature && (
        <section aria-labelledby="product-feature-heading" className="geo031-section geo031-section-alt">
          <div className="geo031-shell grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="geo031-eyebrow">How it works</p>
              <h2 id="product-feature-heading" className="geo031-title mt-2">{feature.title}</h2>
              <p className="geo031-lead mt-4">{feature.description}</p>
              <ol className="mt-8 space-y-5">
                {feature.steps.map(({ name, purpose }, index) => (
                  <li key={name} className="flex gap-4">
                    <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00584e] font-semibold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <strong className="block font-semibold">{name}</strong>
                      <p className="text-[#515154]">{purpose}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="rounded-3xl border border-[#e2e6e5] bg-white p-4 sm:p-6">
              <Image
                src={feature.illustration.src}
                alt={feature.illustration.alt}
                width={feature.illustration.width}
                height={feature.illustration.height}
                className="mx-auto h-auto w-full max-w-md"
              />
              <figcaption className="mt-3 text-center text-sm text-[#6e6e73]">{feature.illustration.caption}</figcaption>
            </figure>
          </div>
        </section>
      )}

      <section aria-labelledby="specs-heading" className="geo031-section">
        <div className="geo031-shell space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="geo031-eyebrow">Specifications</p>
              <h2 id="specs-heading" className="geo031-title mt-2">Sizes and construction</h2>
            </div>
            <a href="/brochure/doris-brochure.pdf" target="_blank" rel="noreferrer" className="font-semibold text-[#00584e] hover:underline">
              Open brochure PDF →
            </a>
          </div>

          {product.specs.map((spec) => {
            if (spec.type === 'ordered') {
              return (
                <section key={spec.title} className="geo031-panel">
                  <h3 className="text-xl font-semibold tracking-tight">{spec.title}</h3>
                  {spec.note && <p className="mt-1 text-sm text-[#6e6e73]">{spec.note}</p>}
                  <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {spec.items.map(({ name, purpose }, index) => (
                      <li key={name} className="rounded-2xl bg-[#f5f5f7] p-5">
                        <span className="text-sm font-semibold text-[#00584e]">Layer {index + 1}</span>
                        <strong className="mt-1 block font-semibold">{name}</strong>
                        <p className="mt-1 text-[#515154]">{purpose}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              )
            }

            if (spec.type === 'bullets') {
              return (
                <section key={spec.title} className="geo031-panel">
                  <h3 className="text-xl font-semibold tracking-tight">{spec.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {spec.items.map((item) => (
                      <li key={item} className="rounded-xl border border-[#e2e6e5] bg-[#f5f5f7] px-4 py-2.5 font-semibold">
                        {item}
                      </li>
                    ))}
                  </ul>
                  {spec.footnote ? <SpecFootnoteLine footnote={spec.footnote} /> : null}
                </section>
              )
            }

            return (
              <section key={spec.table.title} className="geo031-panel">
                <h3 className="text-xl font-semibold tracking-tight">{spec.table.title}</h3>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-[#e2e6e5]">
                  <table className="geo031-table min-w-[560px]">
                    <thead>
                      <tr>
                        {spec.table.columns.map((column) => (
                          <th key={column} scope="col">{column}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {spec.table.rows.map((row) => (
                        <tr key={String(row[0])}>
                          {row.map((cell, cellIndex) => (
                            <td key={cellIndex} className={cellIndex === 0 ? 'font-semibold text-[#1d1d1f]' : undefined}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {spec.footnote ? <SpecFootnoteLine footnote={spec.footnote} /> : null}
              </section>
            )
          })}

          <ProductMaterialSection showGuideLink showPremiumClaims={hasPremiumClaims(product.slug)} />
        </div>
      </section>

      {product.warranty && (
        <section id="warranty" aria-labelledby="warranty-heading" className="geo031-section scroll-mt-28">
          <div className="geo031-shell grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <p className="geo031-eyebrow">Warranty</p>
              <h2 id="warranty-heading" className="geo031-title mt-2">10-year limited warranty</h2>
              <p className="geo031-lead mt-4">{product.warranty.summary}</p>
              <dl className="mt-8 space-y-3">
                {product.warranty.sections.map(({ title, text }) => (
                  <div key={title} className="rounded-2xl border border-[#e2e6e5] p-5">
                    <dt className="font-semibold">{title}</dt>
                    <dd className="mt-1 leading-relaxed text-[#515154]">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <figure className="geo031-panel !bg-[#f5f5f7] !p-3 lg:sticky lg:top-28">
              <Image
                src={product.warranty.card.src}
                alt={product.warranty.card.alt}
                width={product.warranty.card.width}
                height={product.warranty.card.height}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full rounded-2xl"
              />
              <figcaption className="px-2 pb-1 pt-3 text-sm text-[#6e6e73]">
                The DORIS warranty and guarantee card supplied with the tank.
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <section aria-labelledby="faq-heading" className="geo031-section geo031-section-alt">
        <div className="geo031-shell grid gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="geo031-eyebrow">Questions</p>
            <h2 id="faq-heading" className="geo031-title mt-2">{product.name}: frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map(({ question, answer }) => (
              <details key={question} className="geo031-faq geo031-panel !p-0">
                <summary className="px-6 py-5 font-semibold">{question}</summary>
                <p className="px-6 pb-5 leading-relaxed text-[#515154]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {productGuides.length > 0 && (
        <section aria-labelledby="guides-heading" className="geo031-section">
          <div className="geo031-shell">
            <h2 id="guides-heading" className="geo031-title">Guides</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {productGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={`/guides/${guide.slug}`}
                    prefetch={false}
                    className="geo031-panel flex h-full items-center justify-between gap-4 font-semibold transition-colors hover:border-[#bfdcd5]"
                  >
                    <span>{guide.title}</span>
                    <span aria-hidden="true" className="text-[#00584e]">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="geo031-section">
          <div className="geo031-shell">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-heading" className="geo031-title">Compare with</h2>
              <Link href="/products#compare" className="font-semibold text-[#00584e] hover:underline">
                Compare the full range →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="geo031-cta py-16">
        <div className="geo031-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Ask about the {product.name}</h2>
            <p className="mt-2 max-w-xl text-[#cfe6e0]">
              Share the size you need and your location. Call or WhatsApp {dorisContact.phoneDisplay}, or email {dorisContact.email}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link data-doris-contact="enquiry_link" data-doris-placement="product_cta" href="/#contact" className="geo031-button !border-[#a9e5d8] !bg-[#a9e5d8] !text-[#102a30] hover:!bg-[#d1f6ed]">
              Send an enquiry
            </Link>
            <Link href="/products" className="geo031-button !border-[#a3b6bd] !bg-transparent hover:!bg-[#25414b]">
              All products
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
