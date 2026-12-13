'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { HoppyTip } from '@/components/hoppy-tip'
import { ProductCard } from '@/components/product-card'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { GoogleRating, GoogleReviewSection, LoadGoogleReviews, useGoogleReviews } from '@/components/google-reviews'
import { isEnquiryDistrict, type EnquiryDistrict } from '@/lib/analytics'
import type { GoogleReviews, GoogleReviewsConfig } from '@/lib/google-reviews'
import { products, type Product } from '@/lib/products'
import { dorisContact } from '@/lib/product-structured-data'

const tankRangeProducts = [
  'overhead-water-tank',
  'easy-clean-tank',
  'cool-tank',
  'four-layer-foam-tank',
  'capsule-tank',
  'septic-tank-ug-series',
]
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product): product is Product => Boolean(product))

const galleryImages = [
  {
    src: '/gallery/doris-premium-3-layer-5000-litre.webp',
    alt: 'White DORIS Premium 3 Layer 5,000 litre water tank on a concrete base beside a Kerala home, with a 10-year guarantee label',
  },
  {
    src: '/gallery/doris-easy-clean-5-layer-poster.webp',
    alt: 'DORIS Easy Clean 5 layer tank on a steel stand with a bottom drain, installed on a rooftop',
  },
  {
    src: '/gallery/doris-septic-tank-d3-built-below.webp',
    alt: 'Cut-away view of a red DORIS D-3 septic tank installed underground on a gravel bed beside a modern house',
  },
  {
    src: '/gallery/doris-self-clean-tank-on-stand.webp',
    alt: 'White DORIS Self Clean 5 layer water tank on a green support stand with a ladder',
  },
  {
    src: '/gallery/doris-lldpe-water-tank-modern-construction.webp',
    alt: 'White DORIS LLDPE water tank outside a modern house, poster for architects and builders',
  },
  {
    src: '/gallery/doris-septic-tank-quality.webp',
    alt: 'Red DORIS D-3 septic tank on engineering drawings, poster about underground durability',
  },
  {
    src: '/gallery/doris-premium-3-layer-3000-5000-litre.webp',
    alt: 'A crane lifting a 5,000 litre DORIS Premium 3 Layer tank onto a Kerala rooftop as a family watches, Malayalam poster',
  },
  {
    src: '/gallery/doris-septic-tank-d3-installation.webp',
    alt: 'DORIS D-3 septic tank installed underground below restroom doors, with inlet and outlet pipes',
  },
  {
    src: '/gallery/doris-septic-tank-flush-your-worries.webp',
    alt: 'Red DORIS D-3 septic tank with the headline Flush Your Worries',
  },
]

const districtOptions: { value: EnquiryDistrict, label: string }[] = [
  { value: 'malappuram', label: 'Malappuram' },
  { value: 'kozhikode', label: 'Kozhikode' },
  { value: 'kannur', label: 'Kannur' },
  { value: 'kasaragod', label: 'Kasaragod' },
  { value: 'other_kerala', label: 'Other district in Kerala' },
  { value: 'outside_kerala', label: 'Outside Kerala' },
]

export default function Home({ reviewsConfig, sampleReviews }: { reviewsConfig: GoogleReviewsConfig; sampleReviews?: GoogleReviews }) {
  const reviews = useGoogleReviews(reviewsConfig.enabled || !!sampleReviews, 'reviews', sampleReviews)
  const { data: googleReviews } = reviews
  const [enquiryName, setEnquiryName] = useState('')
  const [enquiryPhone, setEnquiryPhone] = useState('')
  const [enquiryDistrict, setEnquiryDistrict] = useState('')
  const [enquiryPlace, setEnquiryPlace] = useState('')
  const [enquiryMessage, setEnquiryMessage] = useState('')
  const [enquiryStatus, setEnquiryStatus] = useState<'idle' | 'error' | 'sent'>(
    'idle'
  )

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEnquiryStatus('idle')

    const name = enquiryName.trim()
    const place = enquiryPlace.trim()
    const phone = enquiryPhone.trim()
    const message = enquiryMessage.trim()
    const district = enquiryDistrict

    if (!name || !isEnquiryDistrict(district) || !place || phone.replace(/\D/g, '').length < 10) {
      setEnquiryStatus('error')
      return
    }

    // The details go only into the WhatsApp message to DORIS: never into analytics or the page URL.
    // Analytics receives only the allow-listed district value chosen below, never the typed town.
    const districtLabel = districtOptions.find(({ value }) => value === district)?.label ?? district
    const text = [
      'Hi DORIS, I would like to enquire about a tank.',
      '',
      `Name: ${name}`,
      `Town: ${place}`,
      `District: ${districtLabel}`,
      `Phone: ${phone}`,
      ...(message ? ['', `Requirement: ${message}`] : []),
    ].join('\n')
    const whatsappUrl = `https://wa.me/${dorisContact.phoneE164.replace('+', '')}?text=${encodeURIComponent(text)}`
    // GEO-037: means "WhatsApp opened with an enquiry". The site cannot confirm the visitor pressed send.
    // The consent component pushes it only with analytics consent, and only these fixed values.
    window.dispatchEvent(new CustomEvent('doris:contact', {
      detail: { method: 'whatsapp_form', placement: 'contact_form', district },
    }))
    const opened = window.open(whatsappUrl, '_blank')
    if (opened) {
      opened.opener = null
    } else {
      window.location.href = whatsappUrl
    }
    setEnquiryStatus('sent')
  }

  return (
    <div className="geo030-home min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section id="home" className="geo030-hero">
          <div className="geo030-shell geo030-hero-grid">
            <div>
              <h1><span>DORIS</span> <span>Water Storage</span> <span>Tanks</span></h1>
              <p>Engineered for everyday life.</p>
              <p className="geo030-hero-lead">
                Multi-layer polyethylene water tanks and septic tanks, moulded in Manjeri, Kerala from food-contact grade LLDPE.
              </p>
              <dl className="geo030-proof">
                <div><dt>Wall layers</dt><dd>2 to 5</dd></div>
                <div><dt>Water tanks</dt><dd>500 L to 5,000 L</dd></div>
                <div><dt>Septic tanks</dt><dd>15 to 80 flushes</dd></div>
              </dl>
              <div className="geo030-actions">
                <a className="geo030-button" href="#products">
                  Explore products <ArrowRight aria-hidden="true" size={18} />
                </a>
                <a className="geo030-button geo030-button-secondary" href="/brochure/doris-brochure.pdf" download="DORIS_Brochure.pdf">
                  Download brochure
                </a>
              </div>
            </div>
            <figure className="geo030-hero-art">
              <Image src="/geo-030/hoppy-doris-factory.webp"
                alt="Illustration of Hoppy walking beside a DORIS worker through a factory lined with water tanks"
                fill sizes="(max-width: 767px) 100vw, (max-width: 1250px) 50vw, 630px" preload />
            </figure>
          </div>
        </section>

      {/* Features Section */}
      <section id="features" className="geo030-why scroll-mt-24" aria-labelledby="features-heading">
        <div className="geo030-shell">
          <div className="geo030-section-intro">
            <p className="geo030-eyebrow">Why DORIS</p>
            <h2 id="features-heading">Engineered layer by layer.</h2>
            <p>Every DORIS tank is specified in detail, so you can compare construction, size and material before you buy.</p>
          </div>
          <div className="geo030-why-grid">
            {[
              {
                pose: 'hoppy-measuring',
                title: 'Multi-layer walls',
                description: 'Choose 2, 3, 4 or 5 layers. Each product page explains what every layer does, from the UV-stabilised outside to the inner layer.',
                href: '/products#compare',
                link: 'Compare layers',
              },
              {
                pose: 'hoppy-pointing',
                title: 'Food-contact grade resin',
                description: 'Tanks are moulded from OPaLene LLDPE T3804. Its supplier states the grade meets IS 10146:1982 for contact with drinking water.',
                href: '/products#material',
                link: 'See the material',
              },
              {
                pose: 'hoppy-with-hose',
                title: 'Published dimensions',
                description: 'Sizes list diameter and height, or length and width, so you can check the fit on your roof or site before you order.',
                href: '/products/overhead-water-tank',
                link: 'View dimensions',
              },
              {
                pose: 'hoppy-thumbs-up',
                title: '10-year warranty',
                description: 'The Easy Clean tank body is covered for 10 years from purchase against manufacturing defects. Ask DORIS for the terms on other tanks.',
                href: '/products/easy-clean-tank#warranty',
                link: 'Read the warranty terms',
              },
            ].map((feature) => (
              <a key={feature.title} href={feature.href} className="feature-item group">
                <div className="geo030-feature-art">
                  <Image src={`/geo-030/${feature.pose}.webp`} alt="" fill sizes="96px" />
                </div>
                <div>
                  <h3 className="mb-1.5 text-lg font-semibold text-secondary">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#00584e]">
                    {feature.link} <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="geo031-products geo030-range scroll-mt-24" aria-labelledby="products-heading">
        <div className="geo030-shell">
          <div className="geo030-section-intro geo030-section-intro-row">
            <div>
              <p className="geo030-eyebrow">Our tank range</p>
              <h2 id="products-heading">A tank for every roof and site.</h2>
            </div>
            <Link href="/products#compare" className="geo030-button geo030-button-secondary">
              Compare all {products.length} tanks <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tankRangeProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="geo030-innovation" aria-labelledby="geo030-easy-clean">
        <div className="geo030-shell geo030-innovation-grid">
          <div>
            <h2 id="geo030-easy-clean">A dedicated drain for routine flushing</h2>
            <p>The Easy Clean tank pairs a curved base with a dedicated bottom drain for routine sediment flushing.</p>
            <Link className="geo030-button" href="/products/easy-clean-tank">Explore Easy Clean</Link>
          </div>
          <HoppyTip image="/geo-030/hoppy-with-hose.webp" title="Hoppy’s tip">
            See the Easy Clean diagram for the flow path from the curved base to the bottom drain.
          </HoppyTip>
        </div>
      </section>

      <GoogleReviewSection data={googleReviews} config={reviewsConfig} headingArtwork={
        <Image src="/geo-030/hoppy-seated.webp" alt="" width={335} height={440}
          sizes="(min-width: 1024px) 112px, 64px" className="geo030-review-mascot" />
      }>
        {sampleReviews && <p className="mb-2 text-sm text-gray-700">Preview only · Sample reviews and rating</p>}
        {(reviewsConfig.enabled || sampleReviews) && <LoadGoogleReviews reviews={reviews} label="Show Google reviews" />}
      </GoogleReviewSection>

      <section id="gallery" className="scroll-mt-24 bg-[#f5f8f8] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="geo030-gallery-heading mb-12">
            <div className="geo030-section-mascot">
              <Image src="/geo-030/hoppy-pointing.webp" alt="" fill sizes="88px" />
            </div>
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
                DORIS Gallery
              </p>
              <h2 className="text-4xl font-bold text-secondary lg:text-5xl">
                Built for Every Need
              </h2>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image) => (
              <figure
                key={image.src}
                className="group aspect-[4/5] overflow-hidden rounded-2xl border border-primary/10 bg-white p-2 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </figure>
            ))}
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="geo030-about scroll-mt-24" aria-labelledby="about-heading">
        <div className="geo030-shell grid items-center gap-12 lg:grid-cols-2">
          <Image
            src="/aboutus.jpg"
            alt="DORIS factory building with DORIS signage"
            width={1080}
            height={1920}
            loading="lazy"
            className="h-[420px] w-full rounded-3xl object-cover object-center shadow-xl"
          />
          <div>
            <div className="geo030-about-heading">
              <div>
                <p className="geo030-eyebrow">About DORIS</p>
                <h2 id="about-heading" className="geo030-about-title">Water storage, made in Kerala.</h2>
              </div>
              <div className="geo030-section-mascot">
                <Image src="/geo-030/hoppy-seated.webp" alt="" fill sizes="88px" />
              </div>
            </div>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Established in 2021, DORIS manufactures polymer water tanks and septic tanks at its factory in Manjeri,
              Malappuram, Kerala. The range
              covers overhead water tanks with two to five wall layers, insulated and capsule tanks, and single-moulded septic
              tanks for homes, businesses and industry.
            </p>
            <dl className="geo030-facts">
              <div><dt>Established</dt><dd>2021</dd></div>
              <div><dt>Company</dt><dd>Bmart Buildco LLP</dd></div>
              <div><dt>Factory</dt><dd>SIDCO Industrial Estate, Manjeri, Malappuram, Kerala 676121, India</dd></div>
              <div><dt>Products</dt><dd>Water tanks from 500 L to 5,000 L and septic tanks from 15 to 80 flushes</dd></div>
              <div><dt>Material</dt><dd>OPaLene LLDPE T3804, a food-contact grade polyethylene</dd></div>
              <div>
                <dt>Contact</dt>
                <dd>
                  <a data-doris-contact="phone" data-doris-placement="about" href="tel:+919562845000" className="underline-offset-4 hover:underline">+91 95628 45000</a>
                  {' · '}
                  <a data-doris-contact="email" data-doris-placement="about" href="mailto:info@dorisglobal.com" className="underline-offset-4 hover:underline">info@dorisglobal.com</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Enquire About a Tank</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Send your details to DORIS on WhatsApp and we’ll get back with the right tank and specifications.
          </p>

          <div className="mb-6 flex justify-center">
            <GoogleRating data={googleReviews} reviewsUrl={reviewsConfig.reviewsUrl} light />
          </div>

          <form
            onSubmit={handleEnquirySubmit}
            className="mx-auto max-w-2xl text-left bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8 backdrop-blur"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-white/90">Name</span>
                <input
                  value={enquiryName}
                  onChange={(e) => setEnquiryName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-white text-secondary placeholder:text-gray-500 border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25"
                  autoComplete="name"
                  required
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-white/90">Phone</span>
                <input
                  value={enquiryPhone}
                  onChange={(e) => setEnquiryPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full px-4 py-3 rounded-xl bg-white text-secondary placeholder:text-gray-500 border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                />
              </label>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-white/90">District</span>
                <select
                  name="district"
                  value={enquiryDistrict}
                  onChange={(e) => setEnquiryDistrict(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white text-secondary border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25"
                  required
                >
                  <option value="" disabled>Select your district</option>
                  {districtOptions.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-white/90">Town or area</span>
                <input
                  value={enquiryPlace}
                  onChange={(e) => setEnquiryPlace(e.target.value)}
                  placeholder="Your town or area"
                  className="w-full px-4 py-3 rounded-xl bg-white text-secondary placeholder:text-gray-500 border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25"
                  autoComplete="address-level2"
                  required
                />
              </label>
            </div>

            <label className="space-y-2 block mt-4">
              <span className="text-sm font-semibold text-white/90">
                Requirement <span className="font-normal text-white/70">(optional)</span>
              </span>
              <textarea
                value={enquiryMessage}
                onChange={(e) => setEnquiryMessage(e.target.value)}
                placeholder="Tell us the capacity, installation (overhead/underground) and any preferences…"
                className="w-full px-4 py-3 rounded-xl bg-white text-secondary placeholder:text-gray-500 border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25 min-h-[120px] resize-y"
              />
            </label>

            <div aria-live="polite">
              {enquiryStatus === 'error' && (
                <p className="mt-3 text-sm text-white/90">
                  Please fill in your name, district, town and a phone number with at least 10 digits.
                </p>
              )}
              {enquiryStatus === 'sent' && (
                <p className="mt-3 text-sm text-white/90">
                  WhatsApp should now open with your enquiry. Tap send in WhatsApp to deliver it to DORIS.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="submit"
                className="px-8 py-4 bg-white text-primary rounded-full font-semibold hover:bg-gray-100 transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.99]"
              >
                Send on WhatsApp
              </button>
              <p className="text-sm text-white/80">
                Or email{' '}
                <a
                  data-doris-contact="email" data-doris-placement="contact_form"
                  href="mailto:info@dorisglobal.com"
                  className="underline underline-offset-4 hover:text-white"
                >
                  info@dorisglobal.com
                </a>
              </p>
            </div>
          </form>
        </div>
      </section>
      </main>

      <SiteFooter reviewsUrl={reviewsConfig.reviewsUrl} writeReviewUrl={reviewsConfig.writeUrl} />

      <style jsx>{`
        .text-gradient {
          background: linear-gradient(135deg, #0d9488 0%, #134e4a 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .feature-item:hover .feature-icon {
          transform: scale(1.1) rotate(5deg);
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes floatIn {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        
        .animate-float-in {
          animation: floatIn 0.8s ease-out 0.2s backwards;
        }
      `}</style>
    </div>
  )
}
