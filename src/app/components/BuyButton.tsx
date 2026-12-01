'use client'

import { createCheckout } from '@/lib/queries'
import { useState } from 'react'

interface Variant {
  id: string
  title: string
  price: {
    amount: string
    currencyCode: string
  }
}

export default function BuyButton({ variants }: { variants: Variant[] }) {
  const [selectedVariantId, setSelectedVariantId] = useState(variants.at(0)?.id || '')
  const [loading, setLoading] = useState(false)

  async function handleBuyNow() {
    if (!selectedVariantId) return
    setLoading(true)
    try {
      const checkoutUrl = await createCheckout(selectedVariantId)
      window.location.href = checkoutUrl
    } catch (error) {
      alert('Checkout mein masla aaya: ' + (error as Error).message)
      setLoading(false)
    }
  }

  return (
    <div>
      {/* Variant Selector (Agar 1 se zyada variants hain toh buttons dikhayein) */}
      {variants.length > 1 && (
        <div className="mb-8">
          <p className="text-xs uppercase tracking-wider text-neutral-400 mb-3">
            Select Option
          </p>
          <div className="flex flex-wrap gap-3">
            {variants.map((variant) => {
              const isSelected = variant.id === selectedVariantId
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`px-4 py-2.5 text-sm font-medium rounded-lg border transition cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500 text-neutral-950 border-amber-500 font-bold'
                      : 'bg-neutral-900 text-white border-neutral-700 hover:border-neutral-500'
                  }`}
                >
                  {variant.title}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Live Checkout Button */}
      <button
        type="button"
        onClick={handleBuyNow}
        disabled={loading}
        className="w-full py-4 px-8 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-neutral-950 font-bold text-lg rounded-xl transition cursor-pointer shadow-lg shadow-amber-500/20"
      >
        {loading ? 'Redirecting to Shopify Checkout...' : 'Buy Now →'}
      </button>
    </div>
  )
}
