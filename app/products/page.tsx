import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ProductCard } from '@/components/product-card'
import { ProductMaterialSection } from '@/components/product-material-section'
import { dorisContact, getCatalogJsonLd, jsonLdScript } from '@/lib/product-structured-data'
import { keralaHub, keralaHubLinkText } from '@/lib/kerala-hub'
import { productCategories, products, sizeSummary } from '@/lib/products'
import { septicHub, septicHubLinkText } from '@/lib/septic-tanks'

export const metadata: Metadata = {
  // GEO-057 · C6. Keep in step with analyticsPages['/products'] in app/layout.tsx.
  title: 'Water Tanks, 500 L to 5,000 L, and Septic Tanks | DORIS',
  description:
    'Compare DORIS water tanks and septic tanks from Manjeri, Kerala: 2, 3, 4 and 5-layer water tanks from 500 L to 5,000 L, and septic tanks from 15 to 80 flushes, with dimensions and material details.',
  alternates: { canonical: '/products' },
}

const guide = [
  {
    need: 'Everyday rooftop storage',
    answer: 'Premium 3 Layer or 2 Layer tanks, from 500 L to 5,000 L.',
    slug: 'overhead-water-tank',
  },
  {
    need: 'Water heats up in the sun',
    answer: 'Cool Tank, or the 4 Layer Foam tank with 50 mm PUF insulation.',
    slug: 'cool-tank',
  },
  {
    need: 'Sand or sediment in the water',
    answer: 'Easy Clean, with a curved base and a bottom drain for flushing.',
    slug: 'easy-clean-tank',
  },
  {
    need: 'Limited headroom',
    answer: 'Capsule 3 Layer, which is 1,035 mm high at 1,000 L.',
    slug: 'capsule-tank',
  },
  {
    need: 'No sewer connection',
    answer: 'D Series or UG Series septic tanks, sized by daily flushes.',
    slug: 'septic-tank-ug-series',
  },
]

export default function ProductsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(getCatalogJsonLd(products))} />

      <section className="geo031-hero pb-14 pt-32 sm:pt-36">
        <div className="geo031-shell grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)]">
          <div>
            <p className="geo031-eyebrow">DORIS product range</p>
            <h1 className="geo031-display mt-4">
              Water tanks and septic tanks, made in Kerala.
            </h1>
            <p className="geo031-lead mt-6 max-w-2xl">
              Compare {products.length} DORIS tanks by type, layers and size. DORIS moulds every tank in Manjeri from
              food-contact grade LLDPE, and each product page lists its dimensions.
            </p>
            <dl className="mt-8 grid max-w-2xl grid-cols-3 gap-4 border-t border-[#e2e6e5] pt-6">
              <div>
                <dt className="text-sm text-[#6e6e73]">Water tanks</dt>
                <dd className="mt-1 text-lg font-semibold sm:text-xl">500 L to 5,000 L</dd>
              </div>
              <div>
                <dt className="text-sm text-[#6e6e73]">Wall layers</dt>
                <dd className="mt-1 text-lg font-semibold sm:text-xl">2 to 5</dd>
              </div>
              <div>
                <dt className="text-sm text-[#6e6e73]">Septic tanks</dt>
                <dd className="mt-1 text-lg font-semibold sm:text-xl">15 to 80 flushes</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="geo031-button" href="#compare">Compare tanks</a>
              <a className="geo031-button geo031-button-secondary" href="/brochure/doris-brochure.pdf" download="DORIS_Brochure.pdf">
                Download brochure
              </a>
            </div>
          </div>
          <div className="mx-auto flex max-w-xs flex-col items-center gap-4 lg:max-w-none">
            <div className="geo031-bubble text-center text-[0.9375rem] leading-relaxed">
              <strong className="block font-semibold">Hi, I’m Hoppy.</strong>
              Not sure which tank you need? Start with where it will go and what you want it to do.
            </div>
            <Image
              src="/geo-030/hoppy-measuring.webp"
              alt="Hoppy, the DORIS mascot, holding a measuring tape"
              width={213}
              height={440}
              priority
              className="geo031-hoppy-art h-56 w-auto sm:h-64"
            />
          </div>
        </div>
      </section>

      <nav aria-label="Product categories" className="sticky top-16 z-30 border-y border-[#e2e6e5] bg-white/85 backdrop-blur md:top-20">
        <div className="geo031-shell flex gap-2 overflow-x-auto py-3">
          {productCategories.map(({ id, title }) => (
            <a key={id} href={`#${id}s`} className="geo031-chip whitespace-nowrap hover:bg-[#cfe9e2]">
              {title}
            </a>
          ))}
          <a href="#compare" className="geo031-chip whitespace-nowrap hover:bg-[#cfe9e2]">Compare</a>
          <a href="#choose" className="geo031-chip whitespace-nowrap hover:bg-[#cfe9e2]">Which tank?</a>
          <a href="#material" className="geo031-chip whitespace-nowrap hover:bg-[#cfe9e2]">Material</a>
        </div>
      </nav>

      {productCategories.map(({ id, title, description }, index) => (
        <section
          key={id}
          id={`${id}s`}
          aria-labelledby={`${id}-heading`}
          className={`geo031-section scroll-mt-32 ${index % 2 ? 'geo031-section-alt' : ''}`}
        >
          <div className="geo031-shell">
            <div className="mb-10 max-w-2xl">
              <h2 id={`${id}-heading`} className="geo031-title">{title}</h2>
              <p className="geo031-lead mt-3">{description}</p>
              {id === 'water-tank' && (
                // GEO-072: link to the Kerala page.
                <p className="mt-3">
                  <Link href={keralaHub.path} prefetch={false} className="font-semibold text-[#00584e] underline-offset-4 hover:underline">
                    {keralaHubLinkText} <span aria-hidden="true">→</span>
                  </Link>
                </p>
              )}
              {id === 'septic-tank' && (
                // GEO-067: link to the septic tanks page.
                <p className="mt-3">
                  <Link href={septicHub.path} prefetch={false} className="font-semibold text-[#00584e] underline-offset-4 hover:underline">
                    {septicHubLinkText} <span aria-hidden="true">→</span>
                  </Link>
                </p>
              )}
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products
                .filter((product) => product.category === id)
                .map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
            </div>
          </div>
        </section>
      ))}

      <section id="compare" aria-labelledby="compare-heading" className="geo031-section scroll-mt-32">
        <div className="geo031-shell">
          <div className="mb-8 max-w-2xl">
            <p className="geo031-eyebrow">At a glance</p>
            <h2 id="compare-heading" className="geo031-title mt-2">Compare the DORIS range</h2>
          </div>
          <div className="overflow-x-auto rounded-3xl border border-[#e2e6e5]">
            <table className="geo031-table min-w-[760px]">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Type</th>
                  <th scope="col">Layers</th>
                  <th scope="col">Sizes</th>
                  <th scope="col">Best for</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.slug}>
                    <th scope="row" className="!bg-transparent !whitespace-normal">
                      <Link href={`/products/${product.slug}`} className="font-semibold text-[#00584e] underline-offset-4 hover:underline">
                        {product.name}
                      </Link>
                    </th>
                    <td>{product.typeLabel}</td>
                    <td>{product.layers ?? '–'}</td>
                    <td>{sizeSummary(product)}</td>
                    <td>{product.bestFor[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="choose" aria-labelledby="choose-heading" className="geo031-section geo031-section-alt scroll-mt-32">
        <div className="geo031-shell grid items-start gap-10 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
          <div className="flex items-end gap-4 lg:flex-col lg:items-start">
            <Image
              src="/geo-030/hoppy-pointing.webp"
              alt=""
              width={159}
              height={290}
              className="geo031-hoppy-art h-32 w-auto lg:h-48"
            />
            <div>
              <p className="geo031-eyebrow">Hoppy’s guide</p>
              <h2 id="choose-heading" className="geo031-title mt-2">Which tank is right for me?</h2>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {guide.map(({ need, answer, slug }) => (
              <li key={need}>
                <Link href={`/products/${slug}`} className="geo031-card group p-6">
                  <span className="text-lg font-semibold">{need}</span>
                  <span className="mt-2 leading-relaxed text-[#515154]">{answer}</span>
                  <span className="mt-auto pt-4 text-sm font-semibold text-[#00584e]">
                    See the tank <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="material" className="geo031-section scroll-mt-32">
        <div className="geo031-shell">
          <ProductMaterialSection />
        </div>
      </section>

      <section className="geo031-cta py-16">
        <div className="geo031-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Need a size or price?</h2>
            <p className="mt-2 max-w-xl text-[#cfe6e0]">
              Tell DORIS the capacity you need and where you are. Call or WhatsApp {dorisContact.phoneDisplay}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link data-doris-contact="enquiry_link" data-doris-placement="products_cta" href="/#contact" className="geo031-button !border-[#a9e5d8] !bg-[#a9e5d8] !text-[#102a30] hover:!bg-[#d1f6ed]">
              Send an enquiry
            </Link>
            <a data-doris-contact="phone" data-doris-placement="products_cta" href={`tel:${dorisContact.phoneE164}`} className="geo031-button !border-[#a3b6bd] !bg-transparent hover:!bg-[#25414b]">
              Call DORIS
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
