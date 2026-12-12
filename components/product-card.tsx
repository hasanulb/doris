'use client'

import Image from 'next/image'
import Link from 'next/link'

import type { Product } from '@/lib/products'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const directLinkProducts = new Set([
  'black-2-layer-tank',
  'blue-2-layer-tank',
  'four-layer-foam-tank',
  'septic-tank',
  'capsule-tank',
])

export function ProductCard({ product }: { product: Product }) {
  const productHref = `/products/${product.slug}`
  const availableOptions =
    product.variants ?? product.capacities?.map((capacity) => `${capacity} L`)

  const cardContent = (
    <>
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <Image
          src={product.heroImage}
          alt={product.heroImageCaption ? '' : product.name}
          fill
          loading="eager"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h2 className="mb-2 text-xl font-bold text-secondary">
          {product.name}
        </h2>
        <p className="text-sm leading-relaxed text-gray-600">
          {product.shortDescription}
        </p>
        {product.heroImageCaption && (
          <p className="mt-2 text-sm text-gray-600">{product.heroImageCaption}</p>
        )}
      </div>
    </>
  )

  if (!availableOptions?.length || !product.heroImageDimensions) {
    return (
      <Link
        href={productHref}
        className="group overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
      >
        {cardContent}
        <div className="px-6 pb-6">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            View specs
            <span className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </span>
        </div>
      </Link>
    )
  }

  return (
    <Dialog>
      <div className="group flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label={`View specifications for ${product.name}`}
            className="flex w-full flex-1 cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
          >
            <div className="w-full">{cardContent}</div>
            <span className="mt-auto inline-flex items-center gap-2 px-6 pb-6 text-sm font-semibold text-primary transition-colors group-hover:text-secondary">
              View specs
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>
          </button>
        </DialogTrigger>
        {directLinkProducts.has(product.slug) && (
          <Link
            href={productHref}
            aria-label={`View product page for ${product.name}`}
            className="mx-6 mb-6 w-fit text-sm font-semibold text-primary underline underline-offset-4 hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            View product page
          </Link>
        )}
      </div>

      <DialogContent className="max-h-[90vh] overflow-y-auto border-0 p-0 sm:max-w-4xl">
        <div className="grid md:grid-cols-[1.1fr_0.9fr]">
          <div className="flex min-h-72 items-center justify-center bg-[#f5f8f8] p-6 sm:p-10">
            <Image
              src={product.heroImage}
              alt={product.name}
              width={product.heroImageDimensions.width}
              height={product.heroImageDimensions.height}
              loading="eager"
              className="h-auto max-h-[58vh] w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-10">
            <DialogHeader>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                DORIS Water Storage
              </p>
              <DialogTitle className="pr-8 text-2xl leading-tight text-secondary sm:text-3xl">
                {product.name}
              </DialogTitle>
              <DialogDescription className="text-sm leading-relaxed text-gray-600">
                {product.shortDescription}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-8 border-t border-gray-200 pt-6">
              <h3 className="text-lg font-bold text-gray-900">
                {product.optionTitle ?? 'Available capacity'}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {product.optionDescription ??
                  'Available in the following litre capacities'}
              </p>
              <div
                className="mt-4 flex flex-wrap gap-3"
                aria-label={product.optionTitle ?? 'Available litre capacities'}
              >
                {availableOptions.map((option) => (
                  <span
                    key={option}
                    className="inline-flex min-w-20 cursor-default items-center justify-center rounded-lg border-2 border-gray-200 bg-white px-3 py-3 text-center text-sm font-bold text-gray-800 shadow-sm"
                  >
                    {option}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href={productHref}
              className="mt-8 inline-flex w-fit items-center gap-2 font-semibold text-primary hover:text-secondary"
            >
              See full specifications
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
