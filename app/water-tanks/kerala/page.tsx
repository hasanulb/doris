import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { keralaHub } from '@/lib/kerala-hub'
import { dorisContact, jsonLdScript, organization, siteOrigin } from '@/lib/product-structured-data'

// GEO-072: the state page. A static route, not a district: every other /water-tanks/<slug> outside
// lib/districts.ts stays a 404. No Product, Offer, rating or LocalBusiness data here. Contact clicks report
// page type 'products' (lib/analytics.ts), as on /septic-tanks, so GTM is unchanged.
export const metadata: Metadata = {
  title: keralaHub.metaTitle,
  description: keralaHub.metaDescription,
  alternates: { canonical: keralaHub.path },
  openGraph: {
    title: keralaHub.metaTitle,
    description: keralaHub.metaDescription,
    url: keralaHub.path,
    siteName: 'DORIS',
    type: 'website',
  },
}

const whatsappUrl = `https://wa.me/${dorisContact.phoneE164.replace('+', '')}?text=${encodeURIComponent(
  'Hi DORIS, I would like to enquire about a water tank.',
)}`

const linkClass = 'font-semibold text-[#00584e] underline-offset-4 hover:underline'
const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g

/** Renders the [link text](/path) markup used in lib/kerala-hub.ts. */
function renderLinks(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(linkPattern)) {
    nodes.push(text.slice(last, match.index))
    nodes.push(<Link key={match.index} href={match[2]} prefetch={false} className={linkClass}>{match[1]}</Link>)
    last = match.index + match[0].length
  }
  nodes.push(text.slice(last))
  return nodes
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
        { '@type': 'ListItem', position: 2, name: keralaHub.breadcrumb, item: `${siteOrigin}${keralaHub.path}` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: keralaHub.faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer.replace(linkPattern, '$1') },
      })),
    },
  ],
}

/** Joins a number and its unit with a non-breaking space, so "5,000 L" and "2.5 ft" stay on one line. */
const keepUnits = (text: string) => text.replace(/(\d) (L|ft)\b/g, '$1\u00a0$2')

/** Below 640 px the columns take fixed shares (phoneWidths) and the headers wrap, so all three fit without scrolling. */
function LinkTable({ columns, phoneWidths, rows }: {
  columns: readonly string[]
  phoneWidths: readonly string[]
  rows: { href: string; cells: string[] }[]
}) {
  return (
    <div className="mt-8 overflow-x-auto rounded-3xl border border-[#e2e6e5]">
      <table className="geo031-table max-sm:table-fixed max-sm:[&_td]:!px-2.5 max-sm:[&_th]:!px-2.5">
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={column} scope="col" className={`max-sm:!whitespace-normal ${phoneWidths[index]}`}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ href, cells: [name, ...rest] }) => (
            <tr key={href}>
              <th scope="row" className="!bg-transparent !whitespace-normal">
                <Link href={href} prefetch={false} className={linkClass}>{name}</Link>
              </th>
              {rest.map((cell) => (
                <td key={cell}>{keepUnits(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function KeralaPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />

      <header className="geo031-hero pb-12 pt-28 sm:pt-32">
        <div className="geo031-shell max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#6e6e73]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-[#00584e]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-[#1d1d1f]">{keralaHub.breadcrumb}</li>
            </ol>
          </nav>
          <h1 className="geo031-title">{keralaHub.title}</h1>
          {keralaHub.intro.map((paragraph) => (
            <p key={paragraph} className="geo031-lead mt-4">{paragraph}</p>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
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
        </div>
      </header>

      <section aria-labelledby="prices-heading" className="geo031-section geo031-section-alt">
        <div className="geo031-shell">
          <h2 id="prices-heading" className="geo031-title">{keralaHub.pricesHeading}</h2>
          <LinkTable
            columns={keralaHub.priceColumns}
            phoneWidths={['max-sm:w-[28%]', 'max-sm:w-[40%]', 'max-sm:w-[32%]']}
            rows={keralaHub.tanks.map(({ slug, name, sizes, price }) => ({ href: `/products/${slug}`, cells: [name, sizes, price] }))}
          />
          <div className="mt-6 max-w-3xl space-y-3 text-[#515154]">
            {keralaHub.priceNotes.map((note) => (
              <p key={note} className="leading-relaxed">{renderLinks(note)}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="size-heading" className="geo031-section">
        <div className="geo031-shell">
          <h2 id="size-heading" className="geo031-title">{keralaHub.sizeHeading}</h2>
          <p className="geo031-lead mt-4 max-w-3xl">{keralaHub.sizeIntro}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {keralaHub.guideLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} prefetch={false} className="geo031-panel flex h-full items-center justify-between gap-4 font-semibold transition-colors hover:border-[#00584e] hover:text-[#00584e]">
                  <span>{label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="where-heading" className="geo031-section geo031-section-alt">
        <div className="geo031-shell">
          <h2 id="where-heading" className="geo031-title">{keralaHub.whereHeading}</h2>
          <LinkTable
            columns={keralaHub.whereColumns}
            phoneWidths={['max-sm:w-[36%]', 'max-sm:w-[30%]', 'max-sm:w-[34%]']}
            rows={keralaHub.where.map(({ slug, name, shops, delivery }) => ({ href: `/water-tanks/${slug}`, cells: [name, shops, delivery] }))}
          />
          <p className="mt-6 max-w-3xl leading-relaxed text-[#515154]">
            <strong className="font-semibold text-[#1d1d1f]">{keralaHub.otherDistricts.lead}</strong> {keralaHub.otherDistricts.text}
          </p>
        </div>
      </section>

      <section aria-labelledby="septic-heading" className="geo031-section">
        <div className="geo031-shell max-w-3xl">
          <h2 id="septic-heading" className="geo031-title">{keralaHub.septicHeading}</h2>
          <div className="mt-6 space-y-3 text-[#515154]">
            {keralaHub.septic.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed">{renderLinks(paragraph)}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="geo031-section geo031-section-alt">
        <div className="geo031-shell max-w-3xl">
          <h2 id="faq-heading" className="geo031-title">{keralaHub.faqHeading}</h2>
          <div className="mt-8 space-y-3">
            {keralaHub.faqs.map(({ question, answer }) => (
              <details key={question} className="geo031-faq geo031-panel !p-0">
                <summary className="px-6 py-5 font-semibold">{question}</summary>
                <p className="px-6 pb-5 leading-relaxed text-[#515154]">{renderLinks(answer)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="malayalam-heading" className="geo031-section">
        <div className="geo031-shell max-w-3xl">
          <h2 id="malayalam-heading" className="geo031-title">Summary in Malayalam</h2>
          <p lang="ml" className="mt-6 text-[1.0625rem] leading-loose text-[#1d1d1f]">{keralaHub.malayalamSummary}</p>
        </div>
      </section>
    </main>
  )
}
