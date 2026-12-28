import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { getGuideBySlug, guides, guidesReviewedDate, type GuideBlock } from '@/lib/guides'
import { dorisContact, jsonLdScript, organization, siteOrigin } from '@/lib/product-structured-data'
import { septicHub, septicHubLinkText } from '@/lib/septic-tanks'

type GuidePageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide) notFound()
  const reviewed = guide.reviewedDate ?? guidesReviewedDate

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `/guides/${guide.slug}`,
      siteName: 'DORIS',
      type: 'article',
      publishedTime: reviewed,
      modifiedTime: reviewed,
    },
  }
}

const inlinePattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*(.+?)\*/g

/** Renders the small inline markup used in lib/guides.ts: **bold**, *italic* and [text](href). */
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let last = 0
  for (const match of text.matchAll(inlinePattern)) {
    const index = match.index ?? 0
    if (index > last) nodes.push(text.slice(last, index))
    const key = `${index}-${match[0]}`
    const [, bold, linkText, href, italic] = match
    if (bold !== undefined) {
      nodes.push(<strong key={key} className="font-semibold text-[#1d1d1f]">{renderInline(bold)}</strong>)
    } else if (linkText !== undefined && href !== undefined) {
      nodes.push(
        href.startsWith('/') ? (
          <Link key={key} href={href} prefetch={false} className="font-medium text-[#00584e] underline underline-offset-2 hover:text-[#003e37]">
            {renderInline(linkText)}
          </Link>
        ) : (
          <a key={key} href={href} rel="noopener noreferrer" target="_blank" className="font-medium text-[#00584e] underline underline-offset-2 hover:text-[#003e37]">
            {renderInline(linkText)}
          </a>
        ),
      )
    } else if (italic !== undefined) {
      nodes.push(<em key={key}>{renderInline(italic)}</em>)
    }
    last = index + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

/** Plain text for JSON-LD: drops the inline markup but keeps the words. */
function plainText(text: string): string {
  return text.replace(inlinePattern, (_match, bold, linkText, _href, italic) => plainText(bold ?? linkText ?? italic ?? ''))
}

function Block({ block }: { block: GuideBlock }) {
  if (block.type === 'p') {
    return <p className="leading-relaxed text-[#3a3a3c]">{renderInline(block.text)}</p>
  }

  // GEO-057: a sub-heading inside a section, one step smaller than the section heading.
  if (block.type === 'h3') {
    return <h3 className="pt-2 text-xl font-semibold tracking-tight">{renderInline(block.text)}</h3>
  }

  if (block.type === 'ul') {
    return (
      <ul className="space-y-2 text-[#3a3a3c]">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed">
            <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00584e]" />
            <span>{renderInline(item)}</span>
          </li>
        ))}
      </ul>
    )
  }

  if (block.type === 'ol') {
    return (
      <ol className="list-decimal space-y-3 pl-6 leading-relaxed text-[#3a3a3c] marker:font-semibold marker:text-[#00584e]">
        {block.items.map((item) => (
          <li key={item.text} className="pl-1">
            {renderInline(item.text)}
            {item.items && (
              <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-[#00584e]">
                {item.items.map((subItem) => (
                  <li key={subItem}>{renderInline(subItem)}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    )
  }

  if (block.type === 'img') {
    return (
      <div className={block.wide ? 'grid gap-4' : 'grid items-start gap-4 sm:grid-cols-2'}>
        {block.images.map((image) => (
          <figure key={image.src} className="geo031-panel !p-3">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes={block.wide ? '(min-width: 768px) 720px, 100vw' : '(min-width: 768px) 360px, 100vw'}
              className="h-auto w-full rounded-2xl"
            />
            <figcaption className="px-2 pb-1 pt-3 text-sm text-[#515154]">{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#e2e6e5]">
      <table className="geo031-table">
        <caption className="sr-only">{block.caption}</caption>
        <thead>
          <tr>
            {block.columns.map((column) => (
              <th key={column} scope="col" className="!whitespace-normal">{renderInline(column)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th key={cellIndex} scope="row" className="!bg-transparent !whitespace-normal !border-[#e2e6e5]">
                    {renderInline(cell)}
                  </th>
                ) : (
                  <td key={cellIndex}>{renderInline(cell)}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const reviewedFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const reviewedLabel = (date: string) => reviewedFormat.format(new Date(`${date}T00:00:00Z`))

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params
  const guide = getGuideBySlug(slug)
  if (!guide) notFound()

  const reviewed = guide.reviewedDate ?? guidesReviewedDate
  const url = `${siteOrigin}/guides/${guide.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: guide.title,
        description: guide.metaDescription,
        datePublished: reviewed,
        dateModified: reviewed,
        inLanguage: 'en-IN',
        author: { '@id': organization['@id'] },
        publisher: { '@id': organization['@id'] },
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      },
      organization,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
          { '@type': 'ListItem', position: 2, name: guide.title, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: plainText(question),
          acceptedAnswer: { '@type': 'Answer', text: plainText(answer) },
        })),
      },
    ],
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />

      <article>
        <header className="geo031-hero pb-10 pt-28 sm:pt-32">
          <div className="geo031-shell max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#6e6e73]">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-[#00584e]">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="font-medium text-[#1d1d1f]">{guide.title}</li>
              </ol>
            </nav>
            <p className="geo031-eyebrow">Guide · DORIS</p>
            <h1 className="geo031-title mt-3">{guide.h1 ?? guide.title}</h1>
            <p className="mt-4 text-sm text-[#515154]">
              DORIS Water Tanks, Manjeri · Last reviewed <time dateTime={reviewed}>{reviewedLabel(reviewed)}</time>
            </p>
            <div className="mt-8 rounded-3xl border border-[#cfe9e2] bg-[#e3f3ef] p-6 sm:p-7">
              <p className="text-[1.0625rem] leading-relaxed text-[#1d1d1f]">
                <strong className="font-semibold">Short answer:</strong> {renderInline(guide.shortAnswer)}
              </p>
            </div>
          </div>
        </header>

        <div className="geo031-shell max-w-3xl space-y-12 pb-16 pt-4">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{section.heading}</h2>
              {section.blocks.map((block, index) => (
                <Block key={index} block={block} />
              ))}
            </section>
          ))}

          <section aria-labelledby="faq-heading" className="space-y-4">
            <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">Frequently asked questions</h2>
            <div className="space-y-3">
              {guide.faqs.map(({ question, answer }) => (
                <details key={question} className="geo031-faq geo031-panel !p-0">
                  <summary className="px-6 py-5 font-semibold">{question}</summary>
                  <p className="px-6 pb-5 leading-relaxed text-[#515154]">{renderInline(answer)}</p>
                </details>
              ))}
            </div>
          </section>

          {guide.malayalamSummary ? (
            <section aria-labelledby="malayalam-heading" className="space-y-4">
              <h2 id="malayalam-heading" className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">Summary in Malayalam</h2>
              <p lang="ml" className="text-[1.0625rem] leading-loose text-[#1d1d1f]">{guide.malayalamSummary}</p>
            </section>
          ) : null}

          {(septicHub.guideSlugs as readonly string[]).includes(guide.slug) ? (
            // GEO-067: the three septic guides link to the septic tanks page. No guide text changes.
            <p>
              <Link href={septicHub.path} prefetch={false} className="font-semibold text-[#00584e] underline-offset-4 hover:underline">
                {septicHubLinkText} <span aria-hidden="true">→</span>
              </Link>
            </p>
          ) : null}

          <section aria-labelledby="sources-heading" className="space-y-4">
            <h2 id="sources-heading" className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">Sources</h2>
            <ul className="space-y-2 text-[0.9375rem] text-[#3a3a3c]">
              {guide.sources.map((source) => (
                <li key={source} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00584e]" />
                  <span>{renderInline(source)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <section className="geo031-cta py-16">
        <div className="geo031-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Questions about your tank?</h2>
            <p className="mt-2 max-w-xl text-[#cfe6e0]">
              Call or WhatsApp DORIS on {dorisContact.phoneDisplay} for sizes, prices and availability.
            </p>
          </div>
          <a data-doris-contact="phone" data-doris-placement="guide_cta" href={`tel:${dorisContact.phoneE164}`} className="geo031-button !border-[#a9e5d8] !bg-[#a9e5d8] !text-[#102a30] hover:!bg-[#d1f6ed]">
            Call {dorisContact.phoneDisplay}
          </a>
        </div>
      </section>
    </main>
  )
}
