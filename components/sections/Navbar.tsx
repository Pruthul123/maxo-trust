'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Heart } from 'lucide-react'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'About Us',      href: '/about', isExternal: true },
  { label: 'Our Work',      href: '/our-work', isExternal: true },
  { label: 'Our Approach',  href: '/approach', isExternal: true },
  { label: 'Get Involved',  href: '/join-us', isExternal: true },
  { label: 'Gallery',       href: '/gallery', isExternal: true },
  { label: 'Contact',       href: '/contact', isExternal: true },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (href: string, isExternal?: boolean) => {
    setMenuOpen(false)
    if (isExternal) {
      window.location.href = href
      return
    }
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 bg-[#111111]/70 backdrop-blur-md shadow-lg`}
      style={{ animation: 'fadeDown 0.7s 0.1s cubic-bezier(0.22,1,0.36,1) both' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 hover:opacity-80 transition-opacity"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm bg-white/20 border border-white/30">
              <Heart className="w-4 h-4 fill-white text-white" strokeWidth={0} />
            </div>
            <span
              className="font-bold text-lg tracking-tight text-white"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              MAXO<span className='text-white/60'>.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href, link.isExternal)}
                className={`relative text-sm font-medium transition-colors duration-200 group text-white/80 hover:text-white`}
              >
                {link.label}
                {/* Animated underline */}
                <span
                  className={`absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 bg-white`}
                />
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/donate"
              className="px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-200 shadow-sm bg-white text-[#111111] hover:bg-white/90"
            >
              Donate Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors text-white hover:bg-white/10"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-white border-t border-[#E8E8E8]`}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href, link.isExternal)}
              className="text-sm font-medium text-[#3D3D3D] hover:text-[#111111] py-3 text-left border-b border-[#F3F3F3] last:border-0 transition-colors"
            >
              {link.label}
            </button>
          ))}
          <a
            href="/donate"
            className="mt-3 w-full px-5 py-3 bg-[#111111] text-white text-sm font-semibold rounded-full hover:bg-[#3D3D3D] transition-colors inline-block text-center"
          >
            Donate Now
          </a>
        </div>
      </div>
    </header>
  )
}
