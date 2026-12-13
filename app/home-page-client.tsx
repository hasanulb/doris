'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { HoppyTip } from '@/components/hoppy-tip'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { GoogleRating, GoogleReviewSection, LoadGoogleReviews, useGoogleReviews } from '@/components/google-reviews'
import type { GoogleReviews, GoogleReviewsConfig } from '@/lib/google-reviews'
import { products, type Product } from '@/lib/products'

const tankRangeProducts = [
  'overhead-water-tank',
  'easy-clean-tank',
  'septic-tank-ug-series',
]
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product): product is Product => Boolean(product))

const galleryImages = [
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.26.08.jpeg',
    alt: 'DORIS gallery image 1',
  },
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.26.31.jpeg',
    alt: 'DORIS gallery image 2',
  },
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.28.06.jpeg',
    alt: 'DORIS gallery image 3',
  },
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.29.42.jpeg',
    alt: 'DORIS gallery image 4',
  },
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.29.44.jpeg',
    alt: 'DORIS gallery image 5',
  },
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.29.45.jpeg',
    alt: 'DORIS gallery image 6',
  },
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.30.26.jpeg',
    alt: 'DORIS gallery image 7',
  },
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.31.42.jpeg',
    alt: 'DORIS gallery image 8',
  },
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.32.13.jpeg',
    alt: 'DORIS gallery image 9',
  },
  {
    src: '/gallery/WhatsApp Image 2026-08-27 at 15.32.45.jpeg',
    alt: 'DORIS gallery image 10',
  },
]

export default function Home({ reviewsConfig, sampleReviews }: { reviewsConfig: GoogleReviewsConfig; sampleReviews?: GoogleReviews }) {
  const reviews = useGoogleReviews(reviewsConfig.enabled || !!sampleReviews, 'reviews', sampleReviews)
  const { data: googleReviews } = reviews
  const [enquiryName, setEnquiryName] = useState('')
  const [enquiryPhone, setEnquiryPhone] = useState('')
  const [enquiryMessage, setEnquiryMessage] = useState('')
  const [showAllGalleryImages, setShowAllGalleryImages] = useState(false)
  const [enquiryStatus, setEnquiryStatus] = useState<'idle' | 'error' | 'sent'>(
    'idle'
  )

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEnquiryStatus('idle')

    const name = enquiryName.trim()
    const phone = enquiryPhone.trim()
    const message = enquiryMessage.trim()

    if (!name || !phone || !message) {
      setEnquiryStatus('error')
      return
    }

    const subject = `Tank enquiry from ${name}`
    const body = `Name: ${name}\nPhone: ${phone}\n\nMessage:\n${message}`
    const mailto = `mailto:info@dorisglobal.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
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
	      <section id="features" className="py-20 bg-white">
	        <div className="max-w-7xl mx-auto px-6 lg:px-8">
	          <div className="text-center mb-16">
	            <h2 className="text-4xl lg:text-5xl font-bold text-secondary mb-4">Why Choose Us?</h2>
	          </div>
	          
	          <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
	            {[
	              {
	                pose: 'hoppy-pointing',
	                title: 'Manufacturing and quality',
	                description: 'Learn about the DORIS tank range and the specifications for each model.'
	              },
	              {
	                pose: 'hoppy-measuring',
	                title: 'Materials and construction',
	                description: 'Compare the layer configurations and construction details listed for each tank.'
	              },
	              {
	                pose: 'hoppy-thumbs-up',
	                title: '10-Year Guarantee',
	                description: 'Confidence-backed durability'
	              }
	            ].map((feature) => (
              <div 
                key={feature.title}
                className="feature-item"
              >
                <div className="geo030-feature-art">
                  <Image src={`/geo-030/${feature.pose}.webp`} alt="" fill sizes="96px" />
                </div>
                <div>
                  <h3 className="mb-1.5 text-lg font-semibold text-secondary">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
	      <section id="products" className="py-20 bg-gradient-to-b from-background to-white">
	        <div className="max-w-7xl mx-auto px-6 lg:px-8">
	          <div className="text-center mb-16">
	            <h2 className="text-4xl lg:text-5xl font-bold text-secondary mb-4">Our Tank Range</h2>
	          </div>
	          
	          <div className="grid md:grid-cols-3 gap-8">
	            {tankRangeProducts.map((product) => (
	              <div 
	                key={product.slug}
	                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 product-card"
	              >
                <div className="relative h-64 overflow-hidden bg-[#f5f8f8] p-4">
                  <div className="relative h-full">
                    <Image
                      src={product.heroImage}
                      alt={product.name}
                      fill
                      loading="eager"
                      className="object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
	                <div className="p-6">
	                  <h3 className="text-2xl font-bold text-secondary mb-2">{product.name}</h3>
	                  <p className="text-gray-600 mb-6 leading-relaxed">{product.shortDescription}</p>
	                  <a
	                    href={`/products/${product.slug}`}
	                    className="block w-full text-center py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors font-medium"
	                  >
	                    View Specs
	                  </a>
	                </div>
	              </div>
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
            {(showAllGalleryImages
              ? galleryImages
              : galleryImages.slice(0, 9)
            ).map((image) => (
              <figure
                key={image.src}
                className="group h-72 overflow-hidden rounded-2xl border border-primary/10 bg-white p-4 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    loading="lazy"
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </figure>
            ))}
          </div>

          {galleryImages.length > 9 && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowAllGalleryImages((current) => !current)}
                aria-expanded={showAllGalleryImages}
                className="rounded-full bg-primary px-8 py-3 font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-secondary hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {showAllGalleryImages ? 'Show Less' : 'More Images'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
	      <section id="about" className="py-20 bg-white">
	        <div className="max-w-7xl mx-auto px-6 lg:px-8">
		          <div className="grid lg:grid-cols-2 gap-12 items-center">
		            <div>
		              <Image
		                src="/aboutus.jpg"
		                alt="DORIS facility"
		                width={1080}
		                height={1920}
		                loading="eager"
		                className="rounded-3xl shadow-xl w-full h-[400px] object-cover object-center"
		              />
		            </div>
	            <div className="space-y-6">
	              <div className="geo030-about-heading">
                <h2 className="text-4xl lg:text-5xl font-bold text-secondary">About Us</h2>
                <div className="geo030-section-mascot">
                  <Image src="/geo-030/hoppy-seated.webp" alt="" fill sizes="88px" />
                </div>
              </div>
	              <p className="text-lg text-gray-600 leading-relaxed">
				  Doris is a rapidly growing commercial enterprise and a trusted global supplier of high-quality polymer water tanks. With a strong presence in India and expanding reach worldwide, we are committed to delivering reliable, safe, and innovative water storage solutions for residential, commercial, and industrial needs.

At Doris, quality and safety are at the core of everything we do. Our polymer water tanks are manufactured using premium-grade, FDA-approved materials, ensuring the highest standards of hygiene and durability. We take extra care to use non-toxic, cancer-free materials, making our tanks one of the healthiest and safest choices for water storage in the market.

Driven by innovation and customer satisfaction, we continuously improve our products to meet global standards. Our mission is to provide long-lasting, eco-friendly, and health-conscious water storage solutions that customers can trust.

As we continue to grow, Doris remains dedicated to maintaining its reputation as a leading brand in polymer water tanks, known for quality, safety, and reliability across India and international markets.
	              </p>
	          
	              
	            </div>
	          </div>
	        </div>
	      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Enquire About a Tank</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Share your requirement and we’ll get back with the right tank and specifications.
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
                  inputMode="tel"
                  autoComplete="tel"
                  required
                />
              </label>
            </div>

            <label className="space-y-2 block mt-4">
              <span className="text-sm font-semibold text-white/90">Message</span>
              <textarea
                value={enquiryMessage}
                onChange={(e) => setEnquiryMessage(e.target.value)}
                placeholder="Tell us capacity, installation (overhead/underground), location, and any preferences…"
                className="w-full px-4 py-3 rounded-xl bg-white text-secondary placeholder:text-gray-500 border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25 min-h-[120px] resize-y"
                required
              />
            </label>

            {enquiryStatus === 'error' && (
              <p className="mt-3 text-sm text-white/90">
                Please fill in name, phone number, and message.
              </p>
            )}
            {enquiryStatus === 'sent' && (
              <p className="mt-3 text-sm text-white/90">
                Your email app should open with the enquiry details.
              </p>
            )}

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="submit"
                className="px-8 py-4 bg-white text-primary rounded-full font-semibold hover:bg-gray-100 transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.99]"
              >
                Send Enquiry
              </button>
              <p className="text-sm text-white/80">
                Or email{' '}
                <a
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
