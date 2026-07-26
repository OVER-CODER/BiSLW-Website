'use client'

import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Framework', href: '#framework' },
  { label: 'Results', href: '#results' },
  { label: 'Analysis', href: '#analysis' },
  { label: 'BibTeX', href: '#bibtex' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b border-white/70 bg-white/75 backdrop-blur-xl transition-all duration-200 supports-[backdrop-filter]:bg-white/70 ${
        scrolled
          ? 'shadow-[0_1px_0_rgba(15,23,42,0.06),0_10px_30px_rgba(15,23,42,0.04)]'
          : 'shadow-[0_1px_0_rgba(15,23,42,0.03)]'
      }`}
    >
      <nav
        className="section-container flex items-center justify-between h-12"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#hero"
          className="text-sm font-semibold text-text-primary tracking-tight hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent rounded"
          aria-label="BiSLW — back to top"
        >
          BiSLW
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-6" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="nav-link"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1 p-1.5 focus:outline-none focus:ring-2 focus:ring-accent rounded"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span className={`block w-5 h-0.5 bg-text-primary transition-transform duration-150 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
          <span className={`block w-5 h-0.5 bg-text-primary transition-opacity duration-150 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-text-primary transition-transform duration-150 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-white/70 px-4 pb-4">
          <ul className="flex flex-col gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2 text-sm text-text-secondary hover:text-text-primary transition-colors focus:outline-none"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
