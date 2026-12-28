import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { EnquiryForm } from '@/components/enquiry-form'
import { districts, getDistrictBySlug, type DistrictDealer, type DistrictPhoto } from '@/lib/districts'
import { guides } from '@/lib/guides'
import { keralaHub, keralaHubDistrictLead, keralaHubLinkText } from '@/lib/kerala-hub'
import { dorisContact, jsonLdScript, organization, siteOrigin } from '@/lib/product-structured-data'
import { products } from '@/lib/products'
import { districtSepticSentence, septicHub } from '@/lib/septic-tanks'

type DistrictPageProps = {
  params: Promise<{ district: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return districts.map(({ slug }) => ({ district: slug }))
}

export async function generateMetadata({ params }: DistrictPageProps): Promise<Metadata> {
  const { district: slug } = await params
  const district = getDistrictBySlug(slug)
  if (!district) notFound()

  return {
    title: district.metaTitle,
    description: district.metaDescription,
    alternates: { canonical: `/water-tanks/${district.slug}` },
    openGraph: {
      title: district.metaTitle,
      description: district.metaDescription,
      url: `/water-tanks/${district.slug}`,
      siteName: 'DORIS',
      type: 'website',
    },
  }
}

const waterTanks = products.filter(({ category }) => category === 'water-tank')
const septicTanks = products.filter(({ category }) => category === 'septic-tank')

function Photo({ photo, sizes, className = '' }: { photo: DistrictPhoto; sizes: string; className?: string }) {
  return (
    <figure className={`geo031-panel !p-3 ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className="h-auto w-full rounded-2xl"
      />
      <figcaption className="px-2 pb-1 pt-3 text-sm text-[#515154]">{photo.caption}</figcaption>
    </figure>
  )
}

/** Dealers grouped by town, keeping the data order (sorted by town, then name). */
function dealersByTown(dealers: DistrictDealer[]): [string, DistrictDealer[]][] {
  const groups = new Map<string, DistrictDealer[]>()
  for (const dealer of dealers) groups.set(dealer.town, [...(groups.get(dealer.town) ?? []), dealer])
  return [...groups]
}

function TownList({ towns }: { towns: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {towns.map((town) => (
        <li key={town} className="geo031-chip">{town}</li>
      ))}
    </ul>
  )
}

/** The DORIS call and WhatsApp buttons (placement district_cta). */
function ContactButtons({ whatsappUrl, className }: { whatsappUrl: string; className: string }) {
  return (
    <div className={`${className} flex flex-wrap gap-3`}>
      <a data-doris-contact="phone" data-doris-placement="district_cta" href={`tel:${dorisContact.phoneE164}`} className="geo031-button">
        Call {dorisContact.phoneDisplay}
      </a>
      <a
        data-doris-contact="whatsapp_chat" data-doris-placement="district_cta"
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

/** Name, town and verified contact details only (placement district_dealer). */
function DealerList({ dealers }: { dealers: DistrictDealer[] }) {
  return (
    <div className="mt-8 gap-x-8 sm:columns-2 lg:columns-3">
      {dealersByTown(dealers).map(([town, townDealers]) => (
        <section key={town} aria-label={town} className="mb-6 break-inside-avoid">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-[#00584e]">{town}</h3>
          <ul className="mt-2 space-y-3">
            {townDealers.map((dealer) => (
              <li key={dealer.name} className="border-b border-black/5 pb-3">
                <p className="font-semibold text-[#1d1d1f]">{dealer.name}</p>
                {dealer.products?.length ? (
                  <p className="mt-1 text-sm text-[#515154]">Stocks: {dealer.products.join(', ')}</p>
                ) : null}
                {dealer.phoneE164 || dealer.mapsUrl ? (
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {dealer.phoneE164 ? (
                      <a
                        data-doris-contact="dealer_phone" data-doris-placement="district_dealer"
                        href={`tel:${dealer.phoneE164}`}
                        className="font-semibold text-[#00584e] underline-offset-4 hover:underline"
                      >
                        Call {dealer.phoneDisplay}
                      </a>
                    ) : null}
                    {dealer.mapsUrl ? (
                      <a
                        data-doris-contact="dealer_directions" data-doris-placement="district_dealer"
                        href={dealer.mapsUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-semibold text-[#00584e] underline-offset-4 hover:underline"
                      >
                        Directions
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default async function DistrictPage({ params }: DistrictPageProps) {
  const { district: slug } = await params
  const district = getDistrictBySlug(slug)
  if (!district) notFound()

  const url = `${siteOrigin}/water-tanks/${district.slug}`
  const whatsappUrl = `https://wa.me/${dorisContact.phoneE164.replace('+', '')}?text=${encodeURIComponent(
    `Hi DORIS, I would like to enquire about a tank in ${district.name} district.`,
  )}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteOrigin}/products` },
          { '@type': 'ListItem', position: 3, name: district.name, item: url },
        ],
      },
    ],
  }
  const { dealerLed } = district

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />

      <header className="geo031-hero pb-12 pt-28 sm:pt-32">
        <div className="geo031-shell max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#6e6e73]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-[#00584e]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/products" prefetch={false} className="hover:text-[#00584e]">Products</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-[#1d1d1f]">{district.name}</li>
            </ol>
          </nav>
          <p className="geo031-eyebrow">{district.name} district · DORIS</p>
          <h1 className="geo031-title mt-3">{district.title}</h1>
          <p className="geo031-lead mt-4">{district.intro}</p>
          <ContactButtons whatsappUrl={whatsappUrl} className="mt-8" />
          {/* GEO-072: link to the Kerala page. */}
          <p className="mt-6 text-[#515154]">
            {keralaHubDistrictLead}{' '}
            <Link href={keralaHub.path} prefetch={false} className="font-semibold text-[#00584e] underline-offset-4 hover:underline">{keralaHubLinkText}</Link>
          </p>
        </div>
      </header>

      {dealerLed ? (
        <>
          {/* GEO-044 Kozhikode, GEO-051 Kannur and Kasaragod: dealers lead, then delivery or supply. DORIS does not install in these districts. */}
          <section aria-labelledby="buy-heading" className="geo031-section geo031-section-alt">
            <div className="geo031-shell">
              <h2 id="buy-heading" className="geo031-title">Where to buy in {district.name}</h2>
              <p className="geo031-lead mt-4 max-w-3xl">{dealerLed.dealerIntro}</p>
              <DealerList dealers={district.dealers} />
            </div>
          </section>

          {dealerLed.deliveryText ? (
            <section aria-labelledby="delivery-heading" className="geo031-section">
              <div className="geo031-shell max-w-3xl">
                <h2 id="delivery-heading" className="geo031-title">Direct delivery in {district.name}</h2>
                <div className="geo031-panel mt-8">
                  <p className="leading-relaxed text-[#515154]">{dealerLed.deliveryText}</p>
                  <TownList towns={district.deliveryTowns} />
                  <ContactButtons whatsappUrl={whatsappUrl} className="mt-6" />
                </div>
                <p className="mt-6 leading-relaxed text-[#515154]">{dealerLed.installNote}</p>
              </div>
            </section>
          ) : (
            // GEO-051: supplied through shops only. No delivery heading or town list.
            <section aria-labelledby="supply-heading" className="geo031-section">
              <div className="geo031-shell max-w-3xl">
                <h2 id="supply-heading" className="geo031-title">Buying DORIS in {district.name}</h2>
                <div className="geo031-panel mt-8">
                  <p className="leading-relaxed text-[#515154]">{dealerLed.supplyText}</p>
                  <ContactButtons whatsappUrl={whatsappUrl} className="mt-6" />
                </div>
                <p className="mt-6 leading-relaxed text-[#515154]">{dealerLed.installNote}</p>
              </div>
            </section>
          )}

          {dealerLed.dealerPhotos?.length ? (
            <section aria-labelledby="photos-heading" className="geo031-section geo031-section-alt">
              <div className="geo031-shell">
                <h2 id="photos-heading" className="geo031-title">{dealerLed.photosHeading}</h2>
                <div className="mt-8 grid items-start gap-6 md:grid-cols-3">
                  {dealerLed.dealerPhotos.map((photo) => (
                    <Photo key={photo.src} photo={photo} sizes="(min-width: 768px) 33vw, 100vw" />
                  ))}
                </div>
              </div>
            </section>
          ) : null}
        </>
      ) : (
        <>
          <section aria-labelledby="delivery-heading" className="geo031-section">
            <div className="geo031-shell">
              <h2 id="delivery-heading" className="geo031-title">Delivery and installation in {district.name}</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="geo031-panel">
                  <h3 className="text-xl font-semibold">Direct delivery from the factory</h3>
                  <p className="mt-2 leading-relaxed text-[#515154]">DORIS delivers directly from its factory in Manjeri to these towns:</p>
                  <TownList towns={district.deliveryTowns} />
                  {district.deliveryNote ? <p className="mt-4 leading-relaxed text-[#515154]">{district.deliveryNote}</p> : null}
                </div>
                <div className="geo031-panel">
                  <h3 className="text-xl font-semibold">Installation by DORIS</h3>
                  <p className="mt-2 leading-relaxed text-[#515154]">DORIS installs tanks in these towns:</p>
                  <TownList towns={district.installTowns} />
                </div>
              </div>
              <p className="mt-6 leading-relaxed text-[#515154]">
                For anywhere else in the district, or to check a delivery date, ask DORIS on WhatsApp or call {dorisContact.phoneDisplay}.
              </p>
            </div>
          </section>

          <section aria-labelledby="buy-heading" className="geo031-section geo031-section-alt">
            <div className="geo031-shell">
              <h2 id="buy-heading" className="geo031-title">Where to buy in {district.name}</h2>
              {district.dealers.length > 0 && (
                <>
                  <p className="geo031-lead mt-4 max-w-3xl">
                    These shops sell DORIS tanks in {district.name} district. Call the shop to check which tanks and sizes it has in stock,
                    or buy direct from the factory in Manjeri.
                  </p>
                  <DealerList dealers={district.dealers} />
                </>
              )}
              <div className="geo031-panel mt-8 max-w-3xl">
                <h3 className="text-xl font-semibold">Buy direct from the factory in Manjeri</h3>
                <p className="mt-2 leading-relaxed text-[#515154]">
                  {district.dealers.length
                    ? 'You can also order directly from the factory by phone or WhatsApp, or send the enquiry form below.'
                    : `Dealer details for ${district.name} district will be added here once each dealer has confirmed them. Until then, order directly from the factory by phone or WhatsApp, or send the enquiry form below.`}
                </p>
                <ContactButtons whatsappUrl={whatsappUrl} className="mt-5" />
              </div>
            </div>
          </section>

          <section aria-labelledby="installations-heading" className="geo031-section">
            <div className="geo031-shell">
              <h2 id="installations-heading" className="geo031-title">Installations in {district.name}</h2>
              <div className="mt-8 grid items-start gap-6 md:grid-cols-3">
                {district.installationPhotos.map((photo) => (
                  <Photo key={photo.src} photo={photo} sizes="(min-width: 768px) 33vw, 100vw" />
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="factory-heading" className="geo031-section geo031-section-alt">
            <div className="geo031-shell">
              <h2 id="factory-heading" className="geo031-title">Made in Manjeri</h2>
              <p className="geo031-lead mt-4 max-w-3xl">
                DORIS makes its tanks at its factory in Manjeri and delivers them from there.
              </p>
              <div className="mt-8 grid items-start gap-6 md:grid-cols-3">
                {district.factoryPhotos.map((photo) => (
                  <Photo key={photo.src} photo={photo} sizes="(min-width: 768px) 33vw, 100vw" />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <section aria-labelledby="products-heading" className="geo031-section">
        <div className="geo031-shell">
          <h2 id="products-heading" className="geo031-title">DORIS tanks</h2>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">Water tanks</h3>
              <ul className="mt-4 space-y-3">
                {waterTanks.map((product) => (
                  <li key={product.slug}>
                    <Link href={`/products/${product.slug}`} prefetch={false} className="geo031-panel flex items-center justify-between gap-4 !py-4 font-semibold transition-colors hover:border-[#00584e] hover:text-[#00584e]">
                      <span>{product.name}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              {/* GEO-067: septic heading, sentence and link to /septic-tanks (Management, 21 Dec 2026). */}
              <h3 className="text-xl font-semibold">Septic tanks in {district.name}</h3>
              <p className="mt-2 leading-relaxed text-[#515154]">{districtSepticSentence}</p>
              <ul className="mt-4 space-y-3">
                {septicTanks.map((product) => (
                  <li key={product.slug}>
                    <Link href={`/products/${product.slug}`} prefetch={false} className="geo031-panel flex items-center justify-between gap-4 !py-4 font-semibold transition-colors hover:border-[#00584e] hover:text-[#00584e]">
                      <span>{product.name}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                <Link href={septicHub.path} prefetch={false} className="font-semibold text-[#00584e] underline-offset-4 hover:underline">
                  Septic tank sizes and prices <span aria-hidden="true">→</span>
                </Link>
              </p>
              {district.septicPhoto ? (
                <Photo photo={district.septicPhoto} sizes="(min-width: 1024px) 50vw, 100vw" className="mt-6" />
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="guides-heading" className="geo031-section geo031-section-alt">
        <div className="geo031-shell">
          <h2 id="guides-heading" className="geo031-title">Guides</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link href={`/guides/${guide.slug}`} prefetch={false} className="geo031-panel flex h-full items-center justify-between gap-4 font-semibold transition-colors hover:border-[#00584e] hover:text-[#00584e]">
                  <span>{guide.title}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="geo031-section">
        <div className="geo031-shell max-w-3xl">
          <h2 id="faq-heading" className="geo031-title">Frequently asked questions</h2>
          <div className="mt-8 space-y-3">
            {district.faqs.map(({ question, answer }) => (
              <details key={question} className="geo031-faq geo031-panel !p-0">
                <summary className="px-6 py-5 font-semibold">{question}</summary>
                <p className="px-6 pb-5 leading-relaxed text-[#515154]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="malayalam-heading" className="geo031-section geo031-section-alt">
        <div className="geo031-shell max-w-3xl">
          <h2 id="malayalam-heading" className="geo031-title">Summary in Malayalam</h2>
          <p lang="ml" className="mt-6 text-[1.0625rem] leading-loose text-[#1d1d1f]">{district.malayalamSummary}</p>
        </div>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-heading" className="geo031-cta scroll-mt-28 py-16">
        <div className="geo031-shell max-w-3xl">
          <h2 id="enquiry-heading" className="text-3xl font-semibold tracking-tight">Enquire from {district.name}</h2>
          <p className="mt-2 mb-8 max-w-xl text-[#cfe6e0]">
            Send your details to DORIS on WhatsApp and we’ll get back with the right tank and specifications.
          </p>
          <EnquiryForm placement="district_cta" defaultDistrict={district.slug} />
        </div>
      </section>
    </main>
  )
}
