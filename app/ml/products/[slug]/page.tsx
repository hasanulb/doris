import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { productLanguageAlternates } from '@/lib/product-language'
import { dorisContact, jsonLdScript, siteOrigin } from '@/lib/product-structured-data'
import { getMlProductBySlug, mlLabels, mlPremiumClaims, mlProducts, type MlBlock } from '@/lib/products-ml'
import { getProductBySlug, hasPremiumClaims } from '@/lib/products'

const hoppySizes = {
  'hoppy-measuring': { width: 213, height: 440 },
  'hoppy-pointing': { width: 159, height: 290 },
  'hoppy-thumbs-up': { width: 184, height: 290 },
  'hoppy-with-hose': { width: 231, height: 440 },
  'hoppy-seated': { width: 281, height: 440 },
} as const

const whatsappUrl = `https://wa.me/${dorisContact.phoneE164.replace('+', '')}?text=${encodeURIComponent(
  'Hi! I would like to enquire about DORIS water tanks.',
)}`

type MlProductPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return mlProducts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: MlProductPageProps): Promise<Metadata> {
  const { slug } = await params
  const ml = getMlProductBySlug(slug)
  const product = getProductBySlug(slug)
  if (!ml || !product) notFound()

  return {
    title: ml.pageTitle,
    description: ml.description,
    alternates: { canonical: `/ml/products/${slug}`, languages: productLanguageAlternates(slug) },
    openGraph: {
      title: ml.pageTitle,
      description: ml.description,
      url: `/ml/products/${slug}`,
      siteName: 'DORIS',
      locale: 'ml_IN',
      type: 'website',
      images: [{ url: encodeURI(product.heroImage), alt: product.heroImageAlt }],
    },
  }
}

function Block({ block }: { block: MlBlock }) {
  switch (block.type) {
    case 'table':
      return (
        <section className="geo031-panel">
          <h2 className="text-xl font-semibold tracking-tight">{block.heading}</h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[#e2e6e5]">
            <table className="geo031-table min-w-[480px]">
              <thead>
                <tr>
                  {block.columns.map((column) => (
                    <th key={column} scope="col">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) => (
                      <td key={index} className={index === 0 ? 'font-semibold text-[#1d1d1f]' : undefined}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )
    case 'inline':
      return (
        <section className="geo031-panel">
          <p className="leading-relaxed">
            <strong className="font-semibold">{block.heading}:</strong> {block.text}
          </p>
        </section>
      )
    case 'bullets':
      return (
        <section className="geo031-panel">
          <h2 className="text-xl font-semibold tracking-tight">{block.heading}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {block.items.map((item) => (
              <li key={item} className="rounded-xl border border-[#e2e6e5] bg-[#f5f5f7] px-4 py-2.5 font-semibold">{item}</li>
            ))}
          </ul>
        </section>
      )
    case 'ordered':
      return (
        <section className="geo031-panel">
          <h2 className="text-xl font-semibold tracking-tight">{block.heading}</h2>
          {block.note && <p className="mt-1 text-sm text-[#6e6e73]">{block.note}</p>}
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {block.items.map(({ name, text }, index) => (
              <li key={name} className="rounded-2xl bg-[#f5f5f7] p-5">
                <span className="text-sm font-semibold text-[#00584e]">{index + 1}</span>
                <strong className="mt-1 block font-semibold">{name}</strong>
                <p className="mt-1 text-[#515154]">{text}</p>
              </li>
            ))}
          </ol>
        </section>
      )
    case 'warranty':
      return (
        <section id="warranty" className="geo031-panel scroll-mt-28">
          <h2 className="text-xl font-semibold tracking-tight">{block.heading}</h2>
          <p className="mt-3 leading-relaxed text-[#3a3a3c]">{block.text}</p>
          <dl className="mt-6 space-y-3">
            {block.items.map(({ name, text }) => (
              <div key={name} className="rounded-2xl border border-[#e2e6e5] p-5">
                <dt className="font-semibold">{name}</dt>
                <dd className="mt-1 leading-relaxed text-[#515154]">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      )
    case 'faq':
      return (
        <section className="space-y-3">
          <h2 className="geo031-title">{block.heading}</h2>
          {block.items.map(({ question, answer }) => (
            <details key={question} className="geo031-faq geo031-panel !p-0">
              <summary className="px-6 py-5 font-semibold">{question}</summary>
              <p className="px-6 pb-5 leading-relaxed text-[#515154]">{answer}</p>
            </details>
          ))}
        </section>
      )
  }
}

export default async function MlProductPage({ params }: MlProductPageProps) {
  const { slug } = await params
  const ml = getMlProductBySlug(slug)
  const product = getProductBySlug(slug)
  if (!ml || !product) notFound()

  const url = `${siteOrigin}/ml/products/${slug}`
  const portrait = product.heroImageDimensions.height > product.heroImageDimensions.width
  const illustration = product.feature?.illustration
  // BreadcrumbList is the only structured data: the Product entity stays on the English page.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteOrigin}/products` },
      { '@type': 'ListItem', position: 3, name: ml.name, item: url },
    ],
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />

      <div className="geo031-hero pb-12 pt-28 sm:pt-32">
        <div className="geo031-shell">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 text-sm">
            <nav aria-label="Breadcrumb" className="text-[#6e6e73]">
              <ol className="flex flex-wrap items-center gap-2">
                <li lang="en"><Link href="/" className="hover:text-[#00584e]">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li lang="en"><Link href="/products" className="hover:text-[#00584e]">Products</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-medium text-[#1d1d1f]">{ml.name}</li>
              </ol>
            </nav>
            <a href={`/products/${slug}`} hrefLang="en" className="font-semibold text-[#00584e] hover:underline">
              {mlLabels.readInEnglish}
            </a>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
            <figure className="overflow-hidden rounded-[2rem] border border-[#e2e6e5] bg-white">
              <div className={`geo031-media relative ${portrait ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
                <Image
                  src={product.heroImage}
                  alt={product.heroImageAlt}
                  lang="en"
                  fill
                  priority
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-contain p-6 sm:p-10"
                />
              </div>
            </figure>

            <div>
              <p className="geo031-eyebrow">DORIS</p>
              <h1 className="geo031-title mt-3">{ml.name}</h1>
              <p className="geo031-lead mt-5">{ml.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a data-doris-contact="phone" data-doris-placement="product_hero" className="geo031-button" href={`tel:${dorisContact.phoneE164}`}>
                  {mlLabels.call} {dorisContact.phoneDisplay}
                </a>
                <a
                  data-doris-contact="whatsapp_chat" data-doris-placement="product_hero"
                  className="geo031-button geo031-button-secondary"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {mlLabels.whatsapp}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section aria-label={mlLabels.features} className="geo031-section !pt-12">
        <div className="geo031-shell grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,.9fr)]">
          <div className="geo031-panel">
            <h2 className="text-xl font-semibold tracking-tight">{mlLabels.bestFor}</h2>
            <ul className="mt-4 space-y-3 text-[#3a3a3c]">
              {ml.bestFor.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-0.5 text-[#00584e]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="geo031-panel">
            <h2 className="text-xl font-semibold tracking-tight">{mlLabels.features}</h2>
            <ul className="mt-4 space-y-3 text-[#3a3a3c]">
              {ml.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00584e]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside aria-label={mlLabels.hoppy} className="geo031-panel flex flex-col items-start gap-4 !bg-[#e3f3ef] !border-[#cfe9e2]">
            <Image
              src={`/geo-030/${product.hoppyTip.pose}.webp`}
              alt=""
              {...hoppySizes[product.hoppyTip.pose]}
              className="geo031-hoppy-art h-32 w-auto shrink-0"
            />
            <div className="w-full min-w-0 break-words">
              <p className="geo031-eyebrow">{mlLabels.hoppy}</p>
              <h2 className="mt-1 text-lg font-semibold leading-snug">{ml.hoppy.title}</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#3a3a3c]">{ml.hoppy.text}</p>
            </div>
          </aside>
        </div>
      </section>

      <section aria-label={mlLabels.sizes} className="geo031-section geo031-section-alt">
        <div className="geo031-shell space-y-6">
          {ml.blocks.map((block) => (
            <div key={block.heading}>
              <Block block={block} />
              {block.type === 'ordered' && block.caption && illustration ? (
                <figure className="mt-6 rounded-3xl border border-[#e2e6e5] bg-white p-4 sm:p-6">
                  <Image
                    src={illustration.src}
                    alt={illustration.alt}
                    lang="en"
                    width={illustration.width}
                    height={illustration.height}
                    className="mx-auto h-auto w-full max-w-md"
                  />
                  <figcaption className="mt-3 text-center text-sm text-[#6e6e73]">{block.caption}</figcaption>
                </figure>
              ) : null}
              {block.type === 'warranty' && product.warranty ? (
                <figure className="geo031-panel mt-6 !bg-[#f5f5f7] !p-3">
                  <Image
                    src={product.warranty.card.src}
                    alt={product.warranty.card.alt}
                    lang="en"
                    width={product.warranty.card.width}
                    height={product.warranty.card.height}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="mx-auto h-auto w-full max-w-xl rounded-2xl"
                  />
                </figure>
              ) : null}
            </div>
          ))}

          {ml.materialLink && (
            <section className="geo031-panel">
              <h2 lang="en" className="text-xl font-semibold tracking-tight">LLDPE</h2>
              {hasPremiumClaims(slug) && <p className="mt-3 leading-relaxed text-[#3a3a3c]">{mlPremiumClaims.iso}</p>}
              <p className="mt-3">
                <a href={`/products/${slug}#material-heading`} hrefLang="en" className="font-semibold text-[#00584e] hover:underline">
                  {mlLabels.readInEnglish} →
                </a>
              </p>
            </section>
          )}
        </div>
      </section>
    </main>
  )
}
