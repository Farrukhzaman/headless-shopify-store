import Link from 'next/link'
import { getMenu } from '@/lib/queries'

export default async function Navbar() {
  const menuItems = await getMenu('main-menu')

  return (
    <header className="sticky top-0 z-50 bg-neutral-950/85 backdrop-blur-md border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-amber-400">
          GRAINS & WHEATS
        </Link>

        <nav className="flex items-center gap-8">
          {menuItems.length > 0 ? (
            menuItems.map((item) => (
              <Link
                key={item.id}
                href={item.url}
                className="text-sm font-medium text-neutral-300 hover:text-amber-400 transition"
              >
                {item.title}
              </Link>
            ))
          ) : (
            <>
              <Link href="/" className="text-sm font-medium text-neutral-300 hover:text-amber-400">
                Shop
              </Link>
              <Link href="/blog" className="text-sm font-medium text-neutral-300 hover:text-amber-400">
                Journal
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
