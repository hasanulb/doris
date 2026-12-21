import type { Metadata } from 'next'
import Link from 'next/link'

import { getGuideBySlug } from '@/lib/guides'
import { dorisContact, jsonLdScript, organization, siteOrigin } from '@/lib/product-structured-data'
import { getProductBySlug } from '@/lib/products'
import { septicHub } from '@/lib/septic-tanks'

// GEO-067: septic tanks as a category page. No Offer, rating or review data here: each product page keeps
// its own single Offer. Contact clicks report page type 'products' (lib/analytics.ts), so GTM is unchanged.
export const metadata: Metadata = {
  title: septicHub.metaTitle,
  description: septicHub.metaDescription,
  alternates: { canonical: septicHub.path },
  openGraph: {
    title: septicHub.metaTitle,
    description: septicHub.metaDescription,
    url: septicHub.path,
    siteName: 'DORIS',
    type: 'website',
  },
}

const url = `${siteOrigin}${septicHub.path}`
const whatsappUrl = `https://wa.me/${dorisContact.phoneE164.replace('+', '')}?text=${encodeURIComponent(
  'Hi DORIS, I would like to enquire about a septic tank.',
)}`

function productName(slug: string) {
  const product = getProductBySlug(slug)
  if (!product) throw new Error(`Unknown product ${slug}`)
  return product.name
}

function guideTitle(slug: string) {
  const guide = getGuideBySlug(slug)
  if (!guide) throw new Error(`Unknown guide ${slug}`)
  return guide.title
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
        { '@type': 'ListItem', position: 2, name: 'Septic tanks', item: url },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'DORIS septic tanks',
      numberOfItems: septicHub.series.length,
      itemListElement: septicHub.series.map(({ slug }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${siteOrigin}/products/${slug}`,
        name: productName(slug),
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: septicHub.faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
}

function ContactButtons({ className }: { className: string }) {
  return (
    <div className={`${className} flex flex-wrap gap-3`}>
      <a data-doris-contact="phone" data-doris-placement="products_cta" href={`tel:${dorisContact.phoneE164}`} className="geo031-button">
        Call {dorisContact.phoneDisplay}
      </a>
      <a
        data-doris-contact="whatsapp_chat" data-doris-placement="products_cta"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer noopener"
        className="geo031-button geo031-button-secondary"
      >
        WhatsApp DORIS
      </a>
    </div>
  )
}

const linkClass = 'font-semibold text-[#00584e] underline-offset-4 hover:underline'

export default function SepticTanksPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />

      <header className="geo031-hero pb-12 pt-28 sm:pt-32">
        <div className="geo031-shell max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#6e6e73]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-[#00584e]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-[#1d1d1f]">Septic tanks</li>
            </ol>
          </nav>
          <p className="geo031-eyebrow">Septic tanks · DORIS</p>
          <h1 className="geo031-title mt-3">{septicHub.title}</h1>
          {septicHub.intro.map((paragraph) => (
            <p key={paragraph} className="geo031-lead mt-4">{paragraph}</p>
          ))}
          <ContactButtons className="mt-8" />
        </div>
      </header>

      <section aria-labelledby="series-heading" className="geo031-section geo031-section-alt">
        <div className="geo031-shell">
          <h2 id="series-heading" className="geo031-title">{septicHub.seriesHeading}</h2>
          <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
            {septicHub.series.map(({ name, slug, lines, linkText }) => (
              <div key={slug} className="geo031-panel">
                <h3 className="text-xl font-semibold">{name}</h3>
                {lines.map((line) => (
                  <p key={line} className="mt-2 leading-relaxed text-[#515154]">{line}</p>
                ))}
                <p className="mt-4">
                  <Link href={`/products/${slug}`} prefetch={false} className={linkClass}>
                    {linkText} <span aria-hidden="true">→</span>
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="prices-heading" className="geo031-section">
        <div className="geo031-shell max-w-3xl">
          <h2 id="prices-heading" className="geo031-title">{septicHub.pricesHeading}</h2>
          <div className="mt-8 overflow-x-auto rounded-3xl border border-[#e2e6e5]">
            <table className="geo031-table">
              <thead>
                <tr>
                  {septicHub.priceColumns.map((column) => (
                    <th key={column} scope="col">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {septicHub.priceRows.map(([model, flushes, price]) => (
                  <tr key={model}>
                    <th scope="row" className="!bg-transparent !whitespace-normal">{model}</th>
                    <td>{flushes}</td>
                    <td>{price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 space-y-2 text-[#515154]">
            {septicHub.priceNotes.map((note) => (
              <p key={note} className="leading-relaxed">{note}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="where-heading" className="geo031-section geo031-section-alt">
        <div className="geo031-shell">
          <h2 id="where-heading" className="geo031-title">{septicHub.whereHeading}</h2>
          <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
            {septicHub.where.map(({ district, heading, text, linkText }) => (
              <div key={district} className="geo031-panel">
                <h3 className="text-xl font-semibold">{heading}</h3>
                <p className="mt-2 leading-relaxed text-[#515154]">{text}</p>
                <p className="mt-4">
                  <Link href={`/water-tanks/${district}`} prefetch={false} className={linkClass}>
                    {linkText} <span aria-hidden="true">→</span>
                  </Link>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="guides-heading" className="geo031-section">
        <div className="geo031-shell">
          <h2 id="guides-heading" className="geo031-title">{septicHub.guidesHeading}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {septicHub.guideSlugs.map((slug) => (
              <li key={slug}>
                <Link href={`/guides/${slug}`} prefetch={false} className="geo031-panel flex h-full items-center justify-between gap-4 font-semibold transition-colors hover:border-[#00584e] hover:text-[#00584e]">
                  <span>{guideTitle(slug)}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="geo031-section geo031-section-alt">
        <div className="geo031-shell max-w-3xl">
          <h2 id="faq-heading" className="geo031-title">{septicHub.faqHeading}</h2>
          <div className="mt-8 space-y-3">
            {septicHub.faqs.map(({ question, answer }) => (
              <details key={question} className="geo031-faq geo031-panel !p-0">
                <summary className="px-6 py-5 font-semibold">{question}</summary>
                <p className="px-6 pb-5 leading-relaxed text-[#515154]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="malayalam-heading" className="geo031-section">
        <div className="geo031-shell max-w-3xl">
          <h2 id="malayalam-heading" className="geo031-title">Summary in Malayalam</h2>
          <p lang="ml" className="mt-6 text-[1.0625rem] leading-loose text-[#1d1d1f]">{septicHub.malayalamSummary}</p>
        </div>
      </section>
    </main>
  )
}
