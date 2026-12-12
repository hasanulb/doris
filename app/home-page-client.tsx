'use client'

import { useState } from 'react'
import { ArrowRight, Shield, Droplet, Award } from 'lucide-react'
import Image from 'next/image'

import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { GoogleRating, GoogleReviewSection, LoadGoogleReviews, useGoogleReviews } from '@/components/google-reviews'
import type { GoogleReviewsConfig } from '@/lib/google-reviews'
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

export default function Home({ reviewsConfig }: { reviewsConfig: GoogleReviewsConfig }) {
  const reviews = useGoogleReviews(reviewsConfig.enabled, 'reviews')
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
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden scroll-smooth flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-accent/20 to-background pt-20"
        >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 top-20 -left-20 bg-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
          <div className="absolute w-80 h-80 bottom-40 right-10 bg-accent/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s' }}></div>
          <div className="absolute w-64 h-64 top-1/2 left-1/3 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '12s' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
	              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full border border-primary/20 shadow-sm">
	                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
	                <span className="text-sm font-medium text-primary">An ISO 9001:2015 Company</span>
	              </div>
	              
				  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-secondary leading-[1.1] tracking-tight">
  DORIS<br />
  <span className="text-gradient">Water Storage</span><br />
  Tanks
</h1>
	              
	              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
	                Explore the DORIS range, including Easy Clean, Overhead Tanks, and DORIS Pure (anti-microbial).
	              </p>
              
	              <div className="flex flex-wrap gap-4 pt-4">
	                <a 
	                  href="#products"
	                  className="px-8 py-4 bg-primary text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:bg-secondary transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
	                >
	                  Explore Products
	                  <ArrowRight className="w-5 h-5" />
	                </a>
	                <a 
	                  href="/brochure/doris-brochure.pdf"
	                  download="DORIS_Brochure.pdf"
	                  className="px-8 py-4 bg-white text-secondary border-2 border-secondary/20 rounded-full font-semibold hover:border-primary hover:text-primary transition-all"
	                >
	                  Download Brochure
	                </a>
	              </div>
	              
	              <div className="pt-8 flex items-center gap-8">
	                <Image
	                  src="/brand/10-years-guarantee.png"
	                  alt="10 Years Guarantee"
	                  width={520}
	                  height={520}
	                  loading="eager"
	                  className="w-20 h-20 rounded-2xl shadow-sm border border-gray-200 bg-white object-cover"
	                />
	                <div>
	                  <p className="font-bold text-secondary">10 Years</p>
	                  <p className="text-sm text-gray-500">Guarantee</p>
	                </div>
              </div>
            </div>
            
	            <div className="relative animate-float-in">
	              <Image
	                src="/brochure/cover.png"
	                alt="DORIS water tank range"
	                width={1800}
	                height={1590}
	                loading="eager"
	                className="rounded-3xl shadow-2xl w-full object-cover h-[500px]"
	              />
              
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-green-600" />
	                  </div>
	                  <div>
	                    <p className="font-bold text-secondary">ISO 9001:2015</p>
	                    <p className="text-xs text-gray-500">Company</p>
	                  </div>
	                </div>
	              </div>
              
              <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
	                  </div>
	                  <div>
	                    <p className="font-bold text-secondary">10 Years</p>
	                    <p className="text-xs text-gray-500">Guarantee</p>
	                  </div>
	                </div>
	              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-primary/10 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <GoogleRating data={googleReviews} reviewsUrl={reviewsConfig.reviewsUrl} />
          {reviewsConfig.enabled && <LoadGoogleReviews reviews={reviews} label="Show Google rating and reviews" />}
        </div>
      </div>

      {/* Features Section */}
	      <section id="features" className="py-20 bg-white">
	        <div className="max-w-7xl mx-auto px-6 lg:px-8">
	          <div className="text-center mb-16">
	            <h2 className="text-4xl lg:text-5xl font-bold text-secondary mb-4">Why Choose Us?</h2>
	          </div>
	          
	          <div id="gallery" className="grid scroll-mt-28 md:grid-cols-3 gap-8">
	            {[
	              {
	                icon: <Shield className="w-8 h-8" />,
	                title: 'ISO 9001:2015 Company',
	                description: 'Quality-driven processes and standards'
	              },
	              {
	                icon: <Droplet className="w-8 h-8" />,
	                title: '100% Virgin LLDPE Material',
	                description: 'Anti-microbial range'
	              },
	              {
	                icon: <Award className="w-8 h-8" />,
	                title: '10-Year Guarantee',
	                description: 'Confidence-backed durability'
	              }
	            ].map((feature, i) => (
              <div 
                key={i}
                className="p-8 bg-gradient-to-br from-background to-white rounded-2xl border border-primary/10 hover:shadow-lg transition-all hover:-translate-y-2 duration-300 feature-item"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 feature-icon text-primary transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-secondary mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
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
      <GoogleReviewSection data={googleReviews} config={reviewsConfig}>
        {reviewsConfig.enabled && <LoadGoogleReviews reviews={reviews} label="Show Google reviews" />}
      </GoogleReviewSection>

      <section id="gallery" className="scroll-mt-24 bg-[#f5f8f8] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
              DORIS Gallery
            </p>
            <h2 className="text-4xl font-bold text-secondary lg:text-5xl">
              Built for Every Need
            </h2>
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
	              <h2 className="text-4xl lg:text-5xl font-bold text-secondary">About Us</h2>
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
