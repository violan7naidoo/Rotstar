'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HiMenu, HiX } from 'react-icons/hi'

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/impact', label: 'Impact' },
  { href: '/sponsorship', label: 'Sponsorship' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-charcoal/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-dcs-green/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-8 lg:px-14">
        <div className="flex items-center justify-between h-24">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative">
              <div className="w-11 h-11 rounded-full bg-dcs-green border-2 border-prison-orange flex items-center justify-center group-hover:border-dcs-gold transition-colors duration-300">
                <span className="text-cream font-heading font-black text-sm tracking-wider">RS</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-prison-orange group-hover:bg-dcs-gold transition-colors duration-300" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading font-black text-xl text-cream tracking-widest">ROTSTAR</span>
              <span className="text-[10px] text-prison-orange font-semibold tracking-[0.2em] uppercase">NPC</span>
            </div>
          </Link>

          {/* Desktop nav — 7 links with generous spacing */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 font-body relative group/link ${
                  pathname === link.href
                    ? 'text-prison-orange'
                    : 'text-cream/75 hover:text-cream'
                }`}
              >
                {link.label}
                {/* Underline indicator */}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-prison-orange transition-all duration-300 ${
                    pathname === link.href
                      ? 'w-full'
                      : 'w-0 group-hover/link:w-full'
                  }`}
                />
              </Link>
            ))}

            {/* Divider */}
            <div className="w-px h-5 bg-cream/15" />

            <Link
              href="/get-involved"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase transition-all duration-200 hover:shadow-[0_0_20px_rgba(212,90,0,0.4)] whitespace-nowrap"
            >
              Donate
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 rounded-md text-cream hover:text-prison-orange transition-colors duration-200"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-charcoal/98 backdrop-blur-md border-t border-dcs-green/30 px-8 py-6 space-y-1">
          <Link
            href="/"
            className={`block px-4 py-3.5 rounded-md text-sm font-semibold tracking-wide transition-all duration-200 font-body ${
              pathname === '/'
                ? 'text-prison-orange bg-dcs-green/20 border-l-2 border-prison-orange'
                : 'text-cream/80 hover:text-cream hover:bg-dcs-green/10'
            }`}
          >
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-4 py-3.5 rounded-md text-sm font-semibold tracking-wide transition-all duration-200 font-body ${
                pathname === link.href
                  ? 'text-prison-orange bg-dcs-green/20 border-l-2 border-prison-orange'
                  : 'text-cream/80 hover:text-cream hover:bg-dcs-green/10'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3">
            <Link
              href="/get-involved"
              className="block text-center px-5 py-3.5 rounded-md bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-bold text-sm tracking-wide transition-all duration-200"
            >
              Donate Today
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
