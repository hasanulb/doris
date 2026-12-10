import { Mail, Phone } from 'lucide-react'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary text-white py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/Doris Logo.png"
                alt="DORIS"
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
    href="tel:+919562845000"
    className="inline-flex items-center gap-2 text-white/80 hover:text-white transition"
    aria-label="Call 9562845000"
  >
    <Phone className="h-4 w-4" aria-hidden="true" />
    9562845000
  </a>

  <a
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
                <a href="/products" className="hover:text-white transition">
                  All Products
                </a>
              </li>
              <li>
                <a
                  href="/products/overhead-water-tank"
                  className="hover:text-white transition"
                >
                  DORIS 3 Layer White Tank
                </a>
              </li>
              <li>
                <a
                  href="/products/easy-clean-tank"
                  className="hover:text-white transition"
                >
                  DORIS Self Clean Tank
                </a>
              </li>
              <li>
                <a
                  href="/products/septic-tank-ug-series"
                  className="hover:text-white transition"
                >
                  Septic Tank UG-Series
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-semibold text-white">Quick Links</h2>
            <ul className="space-y-3 text-white/70 text-sm" aria-label="Quick links">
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
              <li>
                <a href="/privacy" className="hover:text-white transition">
                  Privacy Notice
                </a>
              </li>
            </ul>
          </div>
          <div>
            <ul className="space-y-2 text-white/70 text-sm" aria-label="Contact">
            <li>
              <iframe
                title="DORIS location"
                src="https://www.google.com/maps?q=DORIS%20Global&output=embed"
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
