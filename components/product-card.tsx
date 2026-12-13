import Image from 'next/image'
import Link from 'next/link'

import { sizeSummary, type Product } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="geo031-card group">
      <div className="geo031-card-media aspect-[4/3]">
        <Image
          src={product.heroImage}
          alt={product.heroImageAlt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="geo031-eyebrow">{product.typeLabel}</p>
        <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight">{product.name}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#515154]">{product.shortDescription}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Key facts">
          {product.layers ? <li className="geo031-chip">{product.layers} layers</li> : null}
          {product.capacities?.length ? (
            <li className="geo031-chip">{sizeSummary(product)}</li>
          ) : product.variants?.length ? (
            <li className="geo031-chip">{product.variants.length} models</li>
          ) : null}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-[#00584e]">
          View details
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  )
}
