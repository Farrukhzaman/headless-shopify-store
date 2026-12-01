import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'
import { getAllProducts } from '../../../lib/queries'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

export async function POST(req: Request) {
  try {
    const { message } = await req.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // 1. Shopify se live products mangwayein
    const products = await getAllProducts()
    const productCatalog = products
      .map(
        (p) =>
          `- ${p.title} | Price: ${p.priceRange.minVariantPrice.currencyCode} ${p.priceRange.minVariantPrice.amount} | Link: /products/${p.handle} | Info: ${p.description}`
      )
      .join('\n')

    // 2. System prompt tayyar karein
    const systemPrompt = `You are a friendly, helpful AI Shopping Assistant for "Grains & Wheats" store.
Only recommend products from our live store catalog below. Keep answers short, helpful, and persuasive (2-4 sentences). When recommending a product, always mention its exact price and include its path like /products/handle.

LIVE STORE CATALOG:
${productCatalog}`

    // 3. Fallback models loop (taake agar ek model busy ho toh doosra jawab de)
    const modelsToTry = ['gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-3.1-flash-lite']
    let replyText = ''

    for (const modelName of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: message,
          config: {
            systemInstruction: systemPrompt,
          },
        })
        if (response.text) {
          replyText = response.text
          break
        }
      } catch {
        console.warn(`Model ${modelName} busy, trying fallback...`)
      }
    }

    if (!replyText) {
      return NextResponse.json(
        { error: 'AI servers par abhi rush hai, 10 second baad dobara try karein.' },
        { status: 503 }
      )
    }

    return NextResponse.json({ reply: replyText })
  } catch (error) {
    console.error('AI Chat Error:', error)
    return NextResponse.json(
      { error: 'AI Assistant abhi busy hai, thodi der baad try karein.' },
      { status: 500 }
    )
  }
}
