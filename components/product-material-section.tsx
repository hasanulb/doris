import Image from 'next/image'
import Link from 'next/link'

import { productMaterial } from '@/lib/product-material'
import { premiumClaims } from '@/lib/products'

export function ProductMaterialSection({
  headingLevel = 'h2',
  showGuideLink = false,
  showPremiumClaims = false,
}: {
  headingLevel?: 'h2' | 'h3'
  /** Links to the LLDPE guide. Approved for product detail pages only, not /products. */
  showGuideLink?: boolean
  /** GEO-053: the Premium 2 and 3 Layer product pages only. */
  showPremiumClaims?: boolean
}) {
  const Heading = headingLevel
  return (
    <section aria-labelledby="material-heading" className="geo031-panel">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
        <div>
          <p className="geo031-eyebrow">Raw material</p>
          <Heading id="material-heading" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            What DORIS tanks are made from
          </Heading>
          <p className="mt-4 leading-relaxed text-[#515154]">{productMaterial.summary}</p>
          {showPremiumClaims && (
            <p className="mt-4 leading-relaxed text-[#3a3a3c]">
              {premiumClaims.material} {premiumClaims.iso}
            </p>
          )}
          <p className="mt-6 font-semibold">The supplier states that this grade meets:</p>
          <ul className="mt-3 space-y-2 text-[#3a3a3c]">
            {productMaterial.regulatory.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00584e]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {showGuideLink && (
            <p className="mt-4">
              <Link
                href="/guides/what-is-lldpe-water-tank"
                prefetch={false}
                className="font-semibold text-[#00584e] hover:underline"
              >
                What is LLDPE? Read the guide
              </Link>
            </p>
          )}
          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#f5f5f7] p-3 pr-4">
            <Image
              src="/geo-030/hoppy-thumbs-up.webp"
              alt=""
              width={184}
              height={290}
              className="geo031-hoppy-art h-16 w-auto shrink-0"
            />
            <p className="text-sm leading-relaxed text-[#3a3a3c]">
              <strong className="font-semibold">Hoppy’s note:</strong> these are properties of the raw resin as it leaves the
              supplier, not test results for a finished tank.
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="geo031-table min-w-[520px] rounded-2xl border border-[#e2e6e5]">
            <caption className="mb-3 text-left font-semibold">
              {productMaterial.name}: typical properties
            </caption>
            <thead>
              <tr>
                <th scope="col">Property</th>
                <th scope="col">Test method</th>
                <th scope="col">Typical value</th>
              </tr>
            </thead>
            <tbody>
              {productMaterial.properties.map(({ property, method, value }) => (
                <tr key={property}>
                  <th scope="row" className="!bg-transparent !font-normal !whitespace-normal">{property}</th>
                  <td className="whitespace-nowrap">{method}</td>
                  <td className="whitespace-nowrap font-semibold text-[#1d1d1f]">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm leading-relaxed text-[#6e6e73]">{productMaterial.propertiesNote}</p>
        </div>
      </div>
    </section>
  )
}
