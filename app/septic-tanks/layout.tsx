import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

import '../products/products.css'

export default function SepticTanksLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="geo031-products min-h-screen bg-white flex flex-col">
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </div>
  )
}
