import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductByHandle } from '../../../lib/queries'
import BuyButton from '@/app/components/BuyButton'


export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const product = await getProductByHandle(handle)

  if (!product) {
    notFound()
  }

  const price = product.priceRange.minVariantPrice
  const variants = product.variants.edges.map((edge) => edge.node)

  return (
    <main className="min-h-screen bg-neutral-950 text-white py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-sm text-amber-400 hover:underline mb-8 inline-block">
          ← Back to Collection
        </Link>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Product Image */}
          <div className="rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 aspect-square">
            {product.featuredImage ? (
              <img
                src={product.featuredImage.url}
                alt={product.featuredImage.altText || product.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-500">
                No Image Available
              </div>
            )}
          </div>

          {/* Product Info + Live Checkout */}
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4">{product.title}</h1>
            <p className="text-2xl font-bold text-amber-400 mb-6">
              {price.currencyCode} {Number(price.amount).toFixed(2)}
            </p>
            <p className="text-neutral-300 leading-relaxed mb-8">
              {product.description || 'Premium product from our headless store.'}
            </p>

            <BuyButton variants={variants} />
          </div>
        </div>
      </div>
    </main>
  )
}
