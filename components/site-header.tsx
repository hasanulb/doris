'use client'

import { useEffect, useState } from 'react'

import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type NavLink = { name: string; href: string }

const navLinks: NavLink[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '#about' },
  { name: 'Products', href: '/products' },
  // GEO-054: placement decided by the owner, 17 December 2026. The longer label needs the full row
  // from lg (1024 px) up; below that the menu button is used.
  { name: 'How to install a septic tank', href: '/guides/septic-tank-installation-guide' },
  { name: 'Features', href: '#features' },
  { name: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const homePrefix = pathname === '/' ? '' : '/'

  const resolvedLinks = navLinks.map(({ name, href }) => ({
    name,
    href: href.startsWith('#') ? `${homePrefix}${href}` : href,
    NavItem: href === '/' ? Link : 'a',
  }))

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'shadow-lg py-4 bg-white/85 backdrop-blur-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/Doris Logo.png"
              alt="DORIS"
              width={4452}
              height={999}
              loading="eager"
              className={`w-auto object-contain transition-transform group-hover:scale-[1.02] ${
                scrolled ? 'h-5 md:h-7' : 'h-7 md:h-9'
              }`}
            />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {resolvedLinks.map(({ name, href, NavItem }) => (
              <NavItem
                key={name}
                href={href}
                className="whitespace-nowrap text-sm font-medium text-gray-700 hover:text-primary transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
              >
                {name}
              </NavItem>
            ))}
            <a
              data-doris-contact="enquiry_link" data-doris-placement="header"
              href={`${homePrefix}#contact`}
              className="whitespace-nowrap px-6 py-2.5 bg-primary text-white rounded-full text-sm font-medium hover:bg-secondary transition-all hover:shadow-lg hover:scale-105"
            >
              Enquire
            </a>
          </div>

          <button
            className="lg:hidden p-2 text-gray-700"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 animate-in fade-in slide-in-from-top-2">
            {resolvedLinks.map(({ name, href, NavItem }) => (
              <NavItem
                key={name}
                href={href}
                className="block py-3 text-gray-700 hover:text-primary font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                {name}
              </NavItem>
            ))}
            <a
              data-doris-contact="enquiry_link" data-doris-placement="header"
              href={`${homePrefix}#contact`}
              className="block py-3 text-primary font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Enquire
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
