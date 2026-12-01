import Link from 'next/link'
import { getMenu } from '@/lib/queries'

export default async function Footer() {
  const footerItems = await getMenu('footer')

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 py-12 px-6 text-neutral-400 text-sm">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} Grains & Wheats — Powered by Headless Shopify & Next.js</p>

        <div className="flex items-center gap-6">
          {footerItems.map((item) => (
            <Link key={item.id} href={item.url} className="hover:text-amber-400 transition">
              {item.title}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
