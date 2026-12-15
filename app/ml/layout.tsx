import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

import '../products/products.css'

/**
 * GEO-048: Malayalam pages. The site has one root layout (<html lang="en">), so the Malayalam
 * content is marked with lang="ml" on this wrapper. The shared header and footer stay English.
 */
export default function MalayalamLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="geo031-products min-h-screen bg-white flex flex-col">
      <SiteHeader />
      <div lang="ml" className="flex-1">{children}</div>
      <SiteFooter />
    </div>
  )
}
