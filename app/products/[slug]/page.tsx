import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { getProductBySlug, products } from '@/lib/products'
import { getGoogleReviewsConfig } from '@/lib/google-reviews-server'
import { ProductGoogleRating } from '@/components/google-reviews'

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
    alternates: { canonical: `/products/${product.slug}` },
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) notFound()
  const { feature } = product

  return (
    <main className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-12">
      <div className="mb-10 flex items-center justify-between flex-wrap gap-3">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-secondary font-semibold hover:text-primary transition-colors"
        >
          ← All products
        </Link>
        <a
          href="/brochure/doris-brochure.pdf"
          download="DORIS_Brochure.pdf"
          className="px-5 py-2.5 bg-primary text-white rounded-full text-sm font-semibold hover:bg-secondary transition-colors"
        >
          Download brochure
        </a>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <figure className="bg-white rounded-3xl shadow-xl border border-primary/10 overflow-hidden">
          <div className="relative aspect-[4/3] bg-gray-100">
            <Image
              src={product.heroImage}
              alt={product.heroImageCaption ? '' : product.name}
              fill
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          {product.heroImageCaption && (
            <figcaption className="px-4 py-3 text-sm text-gray-700">
              {product.heroImageCaption}
            </figcaption>
          )}
        </figure>

        <div className={product.highlights?.length ? 'order-first space-y-6 lg:order-none' : 'space-y-6'}>
          <div className="space-y-2">
            <h1 className="text-4xl lg:text-5xl font-bold text-secondary">
              {product.name}
            </h1>
            {product.highlights?.length ? (
              <ul className="flex flex-wrap gap-x-5 gap-y-1 py-1 font-semibold text-secondary">
                {product.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
            <ProductGoogleRating config={getGoogleReviewsConfig()} />
            <p className="text-gray-600 text-lg leading-relaxed">
              {product.description ?? product.shortDescription}
            </p>
          </div>

          {product.merits.length > 0 && (
            <div className="bg-white rounded-2xl border border-primary/10 p-6">
              <h2 className="text-lg font-bold text-secondary mb-3">Merits</h2>
              <ul className="space-y-2 text-gray-700">
                {product.merits.map((m, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {feature && (
        <section
          aria-labelledby="product-feature-heading"
          className="mt-12 grid items-center gap-8 rounded-2xl border border-primary/10 bg-white p-6 md:grid-cols-2 lg:p-8"
        >
          <div>
            <h2 id="product-feature-heading" className="text-2xl font-bold text-secondary">
              {feature.title}
            </h2>
            <p className="mt-3 leading-relaxed text-gray-700">{feature.description}</p>
            <ol className="mt-5 list-decimal space-y-3 pl-6 marker:font-semibold marker:text-secondary">
              {feature.steps.map(({ name, purpose }) => (
                <li key={name}>
                  <strong className="block text-secondary">{name}</strong>
                  <p className="text-gray-700">{purpose}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure className="rounded-xl bg-slate-50 p-3 sm:p-4">
            <Image
              src={feature.illustration.src}
              alt={feature.illustration.alt}
              width={feature.illustration.width}
              height={feature.illustration.height}
              className="mx-auto h-auto w-full max-w-md"
            />
            <figcaption className="mt-2 text-center text-sm text-gray-600">
              {feature.illustration.caption}
            </figcaption>
          </figure>
        </section>
      )}

      <div className="mt-12 space-y-8">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h2 className="text-2xl font-bold text-secondary">Specifications</h2>
          <a
            href="/brochure/doris-brochure.pdf"
            target="_blank"
            rel="noreferrer"
            className="text-primary font-semibold hover:text-secondary transition-colors"
          >
            Open brochure PDF →
          </a>
        </div>

        {product.specs.map((spec, idx) => {
          if (spec.type === 'ordered') {
            return (
              <section
                key={idx}
                className="bg-white rounded-2xl border border-primary/10 p-6"
              >
                <h3 className="text-lg font-bold text-secondary mb-3">{spec.title}</h3>
                <p className="mb-4 text-sm text-gray-600">From the outside in</p>
                <ol className="list-decimal space-y-4 pl-6 marker:font-semibold marker:text-secondary">
                  {spec.items.map(({ name, purpose }) => (
                    <li key={name}>
                      <strong className="block text-secondary">{name}</strong>
                      <p className="text-gray-700">{purpose}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )
          }

          if (spec.type === 'bullets') {
            return (
              <section
                key={idx}
                className="bg-white rounded-2xl border border-primary/10 p-6"
              >
                <h3 className="text-lg font-bold text-secondary mb-3">
                  {spec.title}
                </h3>
                <ul className="space-y-2 text-gray-700">
                  {spec.items.map((item, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )
          }

          return (
            <section
              key={idx}
              className="bg-white rounded-2xl border border-primary/10 p-6 overflow-x-auto"
            >
              <h3 className="text-lg font-bold text-secondary mb-4">
                {spec.table.title}
              </h3>
              <table className="min-w-[720px] w-full border-separate border-spacing-0">
                <thead>
                  <tr>
                    {spec.table.columns.map((c) => (
                      <th
                        key={c}
                        className="text-left text-sm font-semibold text-secondary bg-gray-50 border-y border-gray-200 px-4 py-3 first:rounded-l-lg last:rounded-r-lg"
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {spec.table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-b border-gray-100">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )
        })}
      </div>

      <div className="mt-14 flex items-center justify-between flex-wrap gap-4">
        <Link
          href="/products"
          className="px-6 py-3 bg-white text-secondary border-2 border-secondary/20 rounded-full font-semibold hover:border-primary hover:text-primary transition-all"
        >
          Back to products
        </Link>
        <a
          href="https://www.dorisglobal.com"
          target="_blank"
          rel="noreferrer"
          className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-secondary transition-all"
        >
          Visit www.dorisglobal.com
        </a>
      </div>
    </main>
  )
}
