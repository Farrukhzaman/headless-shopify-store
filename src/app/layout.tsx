import type { Metadata } from 'next'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'

export const metadata: Metadata = {
  title: 'Grains & Wheats | Headless Shopify Store',
  description: 'Sub-second headless e-commerce with AI Shopping Assistant',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-white antialiased flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-grow">{children}</div>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  )
}
