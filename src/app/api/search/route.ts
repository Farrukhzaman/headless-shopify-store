import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'
import { getAllProducts } from '../../../lib/queries'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

export async function POST(req: Request) {
  try {
    const { query } = await req.json()
    if (!query?.trim()) {
      return NextResponse.json({ products: [] })
    }

    const allProducts = await getAllProducts()
    const catalogSummary = allProducts
      .map(
        (p) =>
          `handle: "${p.handle}" | title: "${p.title}" | price: ${p.priceRange.minVariantPrice.amount} ${p.priceRange.minVariantPrice.currencyCode} | desc: "${p.description}"`
      )
      .join('\n')

    const prompt = `You are an e-commerce AI search engine. Given the customer's search query and the product catalog below, return ONLY a valid JSON array of matching product handles (e.g. ["handle-1", "handle-2"]). If nothing matches, return []. Do not include markdown or backticks.

Customer Query: "${query}"

Catalog:
${catalogSummary}`

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
    })

    const rawText = (response.text || '[]').replace(/```json|```/g, '').trim()
    const matchedHandles: string[] = JSON.parse(rawText)

    const matchedProducts = allProducts.filter((p) =>
      matchedHandles.includes(p.handle)
    )

    return NextResponse.json({ products: matchedProducts })
  } catch (error) {
    console.error('AI Search Error:', error)
    return NextResponse.json({ products: [] })
  }
}
