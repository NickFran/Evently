// src/Navbar.jsx
import { useState } from 'react'

const links = [
  { label: 'Events', href: '/events' },
  { label: 'About', href: '/about' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="relative flex min-h-16 items-center justify-between border-b border-gray-200 bg-white px-4 text-gray-900 sm:px-8">
      <a className="text-xl font-bold tracking-tight" href="/" aria-label="Evently home">
        Evently
      </a>

      <button
        className="rounded-md border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 sm:hidden"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? 'Close' : 'Menu'}
      </button>

      <nav
        className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full z-10 flex-col gap-1 border-b border-gray-200 bg-white p-4 shadow-md sm:static sm:flex sm:flex-row sm:items-center sm:gap-6 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none`}
      >
        {links.map(({ label, href }) => (
          <a key={label} className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-violet-700 sm:px-0 sm:py-1 sm:hover:bg-transparent" href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-violet-700 sm:px-0 sm:py-1 sm:hover:bg-transparent" href="/login" onClick={() => setMenuOpen(false)}>
          Log in
        </a>
        <a className="rounded-md bg-violet-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600" href="/signup" onClick={() => setMenuOpen(false)}>
          Sign up
        </a>
      </nav>
    </header>
  )
}