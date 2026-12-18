import { Mail, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { dorisGoogleReviewsUrl } from '@/lib/google-reviews'

const footerGuides = [
  { href: '/guides/how-to-clean-water-tank', label: 'How to clean a water tank' },
  { href: '/guides/1000-litre-water-tank-size-guide', label: '1,000 L tank size guide' },
  { href: '/guides/septic-tank-size-guide', label: 'Septic tank size guide' },
  { href: '/guides/what-is-lldpe-water-tank', label: 'What is LLDPE?' },
  { href: '/guides/5000-litre-water-tank', label: '5,000 L tank guide' },
  { href: '/guides/septic-tank-installation-guide', label: 'How to install a septic tank' },
  { href: '/guides/water-tank-price-list', label: 'Water tank price list' },
  { href: '/water-tanks/malappuram', label: 'Water tanks in Malappuram' },
  { href: '/water-tanks/kozhikode', label: 'Water tanks in Kozhikode' },
  { href: '/water-tanks/kannur', label: 'Water tanks in Kannur' },
  { href: '/water-tanks/kasaragod', label: 'Water tanks in Kasaragod' },
] as const

export function SiteFooter({ reviewsUrl = dorisGoogleReviewsUrl, writeReviewUrl }: {
  reviewsUrl?: string
  writeReviewUrl?: string
} = {}) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/Doris Logo.png"
                alt="DORIS"
                width={4452}
                height={999}
                loading="eager"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </div>
            <p className="text-white/70 text-sm">
              Advanced polymer water tanks designed for safety, strength, and
              long-lasting performance. Doris is a trusted global manufacturer
              delivering reliable and hygienic water storage solutions across
              India and worldwide.
            </p>

            <div className="mt-4 flex items-center gap-6 text-sm">
  <a
    data-doris-contact="phone" data-doris-placement="footer"
    href="tel:+919562845000"
    className="inline-flex items-center gap-2 text-white/80 hover:text-white transition"
    aria-label="Call 9562845000"
  >
    <Phone className="h-4 w-4" aria-hidden="true" />
    9562845000
  </a>

  <a
    data-doris-contact="email" data-doris-placement="footer"
    href="mailto:info@dorisglobal.com"
    className="inline-flex items-center gap-2 text-white/80 hover:text-white transition"
    aria-label="Email info@dorisglobal.com"
  >
    <Mail className="h-4 w-4" aria-hidden="true" />
    info@dorisglobal.com
  </a>
</div>
          </div>
          <div>
            <h2 className="mb-4 font-semibold text-white">Products</h2>
            <ul className="space-y-3 text-white/70 text-sm" aria-label="Products">
              <li>
                <Link href="/products" prefetch={false} className="hover:text-white transition">
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/products/overhead-water-tank"
                  prefetch={false}
                  className="hover:text-white transition"
                >
                  DORIS 3 Layer White Tank
                </Link>
              </li>
              <li>
                <Link
                  href="/products/easy-clean-tank"
                  prefetch={false}
                  className="hover:text-white transition"
                >
                  DORIS Self Clean Tank
                </Link>
              </li>
              <li>
                <Link
                  href="/products/septic-tank-ug-series"
                  prefetch={false}
                  className="hover:text-white transition"
                >
                  Septic Tank UG-Series
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-semibold text-white">Quick Links</h2>
            <ul className="space-y-3 text-white/70 text-sm" aria-label="Quick links">
              {/* eslint-disable @next/next/no-html-link-for-pages -- Next.js 16.2 Link can append a second hash during same-page navigation. */}
              <li>
                <a href="/#about" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/#features" className="hover:text-white transition">
                  Features
                </a>
              </li>
              <li>
                <a href="/#gallery" className="hover:text-white transition">
                  Gallery
                </a>
              </li>
              {/* eslint-enable @next/next/no-html-link-for-pages */}
              <li>
                <a data-doris-contact="google_reviews" data-doris-placement="footer" href={reviewsUrl} rel="noreferrer" className="hover:text-white transition">
                  Google Reviews
                </a>
              </li>
              {writeReviewUrl && (
                <li>
                  <a data-doris-contact="google_write_review" data-doris-placement="footer" href={writeReviewUrl} rel="noreferrer" className="hover:text-white transition">
                    Share your experience
                  </a>
                </li>
              )}
              <li>
                <a href="/privacy" className="hover:text-white transition">
                  Privacy Notice
                </a>
              </li>
              <li>
                <a href="/privacy#google-reviews-terms" className="hover:text-white transition">
                  Google Reviews Terms
                </a>
              </li>
              {footerGuides.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} prefetch={false} className="hover:text-white transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <ul className="space-y-2 text-white/70 text-sm" aria-label="Contact">
            <li>
              <iframe
                title="Map showing Doris Water Tanks in Manjeri, Kerala"
                src="https://maps.google.com/maps?cid=960316640422842478&output=embed"
                className="w-full h-40 md:h-44 rounded-lg border border-white/20"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-white/70 text-sm">
          <p>&copy; {currentYear} DORIS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
