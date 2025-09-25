import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('cookieConsent')) {
      setShowBanner(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true')
    setShowBanner(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-orange-500 text-white p-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">🚀 Playdate Gear</Link>
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav className={`${
          menuOpen ? 'block' : 'hidden'
        } md:flex space-x-4`}>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </header>

      <main className="flex-grow">{children}</main>

      <footer className="bg-gray-800 text-white p-4 text-center">
        © {new Date().getFullYear()} Playdate Gear. All rights reserved. | <Link href="/privacy">Privacy Policy</Link>
      </footer>

      {showBanner && (
        <div className="fixed bottom-0 left-0 w-full bg-orange-500 text-white p-4 flex justify-between items-center">
          <span>🚀 This site uses cookies for analytics. By continuing to browse, you agree to our use of cookies.</span>
          <button
            onClick={acceptCookies}
            className="ml-4 bg-red-600 text-white px-4 py-2 rounded"
          >
            Got it!
          </button>
        </div>
      )}
    </div>
  )
}
