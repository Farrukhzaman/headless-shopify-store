import Link from 'next/link'
import { getAllProducts } from '@/lib/queries'
import AISearchBar from './components/AISearchBar';

export default async function StoreHomePage() {
  const products = await getAllProducts();

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      {/* Luxury Store Hero */}
      <section className="border-b border-neutral-800 py-20 px-6 text-center bg-gradient-to-b from-neutral-900 to-neutral-950">
        <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-widest uppercase text-amber-400 bg-amber-950/50 border border-amber-800/50 rounded-full">
          Headless Shopify + Next.js
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
          Sub-Second Luxury Commerce
        </h1>
        <p className="text-neutral-400 max-w-xl mx-auto text-lg">
          Powered by Shopify Storefront API and Next.js for instant page loads and custom shopping experiences.
        </p>
      </section>

              <p className="text-neutral-400 max-w-xl mx-auto text-lg">
          Powered by Shopify Storefront API and Next.js for instant page loads and custom shopping experiences.
        </p>
        <AISearchBar />



      {/* Product Grid */}
      <section className="max-w-6xl mx-auto py-16 px-6">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold">Featured Collection</h2>
          <span className="text-sm text-neutral-400">{products.length} Products</span>
        </div>

        {products.length === 0 ? (
          <p className="text-neutral-400">
            Apne Shopify Admin mein products add karein aur check karein ke woh &quot;Online Store&quot; sales channel par active hain.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products.map((product) => {
              const price = product.priceRange.minVariantPrice
              return (
                <Link
                  key={product.id}
                  href={`/products/${product.handle}`}
                  className="group rounded-2xl bg-neutral-900 border border-neutral-800 overflow-hidden hover:border-amber-500/50 transition flex flex-col"
                >
                  <div className="aspect-square bg-neutral-800 overflow-hidden">
                    {product.featuredImage ? (
                      <img
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText || product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-neutral-500 text-sm">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-amber-400 transition">
                      {product.title}
                    </h3>
                    <p className="text-neutral-400 text-sm line-clamp-2 mb-4">
                      {product.description}
                    </p>
                    <div className="mt-auto pt-4 border-t border-neutral-800 flex items-center justify-between">
                      <span className="text-lg font-bold text-white">
                        {price.currencyCode} {Number(price.amount).toFixed(2)}
                      </span>
                      <span className="text-xs font-semibold text-amber-400">
                        View Product →
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </section>
    </main>
  )
}
