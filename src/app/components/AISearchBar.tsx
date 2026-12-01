'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { ShopifyProduct } from '../../lib/queries'

const QUICK_HINTS = [
  'Organic grains',
  'Healthy breakfast',
  'Under 1000',
]

export default function AISearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<ShopifyProduct[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  function handleQueryChange(newValue: string) {
    setQuery(newValue)
    if (newValue.trim().length < 3) {
      setResults([])
      setSearched(false)
    }
  }

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 3) return

    let ignore = false
    const timer = setTimeout(async () => {
      setLoading(true)
      setSearched(true)
      try {
        const res = await fetch('/api/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: trimmed }),
        })
        const data = await res.json()
        if (!ignore) {
          setResults(data.products || [])
        }
      } catch {
        if (!ignore) setResults([])
      } finally {
        if (!ignore) setLoading(false)
      }
    }, 400)

    return () => {
      ignore = true
      clearTimeout(timer)
    }
  }, [query])

  return (
    <div className="max-w-2xl mx-auto mt-8">
      <div className="relative flex items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          placeholder="Start typing to AI Search (e.g. 'healthy breakfast')..."
          className="w-full px-5 py-4 pr-28 rounded-2xl bg-neutral-900 border border-neutral-700 text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none shadow-xl"
        />
        <span className="absolute right-4 text-xs font-semibold text-amber-400">
          {loading ? '✨ Thinking...' : '✨ Live AI'}
        </span>
      </div>

      {/* Clickable Quick Hints */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
        <span className="text-xs text-neutral-500">Try:</span>
        {QUICK_HINTS.map((hint) => (
          <button
            key={hint}
            type="button"
            onClick={() => handleQueryChange(hint)}
            className="text-xs px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-amber-500 hover:text-amber-400 transition cursor-pointer"
          >
            {hint}
          </button>
        ))}
      </div>

      {/* Live Dropdown Results */}
      {searched && !loading && (
        <div className="mt-4 p-4 rounded-2xl bg-neutral-900 border border-neutral-800 text-left shadow-2xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              AI Matched Results ({results.length})
            </span>
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              className="text-xs text-neutral-400 hover:text-white cursor-pointer"
            >
              Clear ✕
            </button>
          </div>

          {results.length === 0 ? (
            <p className="text-sm text-neutral-400">
              No matching products found. Try another description!
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.handle}`}
                  className="flex items-center gap-3 p-3 rounded-xl bg-neutral-950 border border-neutral-800 hover:border-amber-500 transition"
                >
                  {product.featuredImage && (
                    <img
                      src={product.featuredImage.url}
                      alt={product.title}
                      className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{product.title}</h4>
                    <p className="text-xs text-amber-400 font-semibold mt-0.5">
                      {product.priceRange.minVariantPrice.currencyCode}{' '}
                      {Number(product.priceRange.minVariantPrice.amount).toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
