import Link from 'next/link'
import { getAllArticles } from '../../lib/queries'

export default async function ShopifyBlogPage() {
  const articles = await getAllArticles()

  return (
    <main className="min-h-screen bg-neutral-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <Link href="/" className="text-sm text-amber-400 hover:underline mb-6 inline-block">
          ← Back to Store
        </Link>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-12">Store Journal & News</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article
              key={article.id}
              className="rounded-2xl bg-neutral-900 border border-neutral-800 overflow-hidden flex flex-col"
            >
              {article.image && (
                <img
                  src={article.image.url}
                  alt={article.image.altText || article.title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-bold mb-3">{article.title}</h2>
                {article.excerpt && (
                  <p className="text-neutral-400 text-sm mb-4">{article.excerpt}</p>
                )}
                <div
                  className="text-neutral-300 text-sm line-clamp-3"
                  dangerouslySetInnerHTML={{ __html: article.contentHtml }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
