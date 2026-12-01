import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPageByHandle } from '../../lib/queries'

export default async function ShopifyStaticPage({
  params,
}: {
  params: Promise<{ handle: string }>
}) {
  const { handle } = await params
  const page = await getPageByHandle(handle)

  if (!page) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="text-sm text-amber-400 hover:underline mb-6 inline-block">
          ← Back to Store
        </Link>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-8">{page.title}</h1>
        <div
          className="space-y-6 text-neutral-300 leading-relaxed text-lg"
          dangerouslySetInnerHTML={{ __html: page.body }}
        />
      </div>
    </main>
  )
}
