import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'

export const metadata = {
  title: 'Products | DORIS',
  description: 'Browse DORIS product range and specifications.',
  alternates: { canonical: '/products' },
}

export default function ProductsPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-12">
      <div className="flex flex-col gap-3 mb-10">
        <h1 className="text-4xl lg:text-5xl font-bold text-secondary">
          Product Range
        </h1>
        <p className="text-gray-600 max-w-2xl">
          Products and specifications curated from the brochure.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </main>
  )
}
