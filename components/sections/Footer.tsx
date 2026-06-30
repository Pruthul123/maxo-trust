'use client'

import { useEffect, useRef } from 'react'
import { Heart, MapPin, Phone, Mail } from 'lucide-react'

const LINKS = {
  Organisation: [
    { label: 'About Us',     href: '#about' },
    { label: 'Our Work',     href: '#our-work' },
    { label: 'Our Approach', href: '#approach' },
    { label: 'Gallery',      href: '#gallery' },
  ],
  'Get Involved': [
    { label: 'Donate Now',    href: '#donate' },
    { label: 'Volunteer',     href: '#volunteer' },
    { label: 'Partner with Us', href: '#contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Use',   href: '#' },
    { label: 'Annual Reports', href: '#' },
  ],
}

const SOCIALS = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162S8.597 18.163 12 18.163s6.162-2.759 6.162-6.162S15.403 5.838 12 5.838zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
]

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!footerRef.current) return
    const cols = footerRef.current.querySelectorAll('.footer-col')
    const socials = footerRef.current.querySelectorAll('.social-icon')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.15 }
    )
    cols.forEach((col, i) => {
      const el = col as HTMLElement
      el.style.opacity = '0'
      el.style.transform = 'translateY(28px)'
      el.style.transition = `opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${i * 0.09}s, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${i * 0.09}s`
      observer.observe(el)
    })
    socials.forEach((s, i) => {
      const el = s as HTMLElement
      el.style.opacity = '0'
      el.style.transform = 'scale(0.6) translateY(8px)'
      el.style.transition = `opacity 0.4s cubic-bezier(0.22,1,0.36,1) ${0.3 + i * 0.06}s, transform 0.4s cubic-bezier(0.22,1,0.36,1) ${0.3 + i * 0.06}s`
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <footer
      ref={footerRef}
      className="pt-16 pb-8"
      style={{ backgroundColor: '#111111', backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '18px 18px' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top row */}
        <div className="flex flex-col lg:flex-row gap-12 pb-12 border-b border-white/10">

          {/* Brand column */}
          <div className="footer-col lg:w-80 shrink-0">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center">
                <Heart className="w-4 h-4 text-[#111111] fill-[#111111] animate-pulse" strokeWidth={0} />
              </div>
              <span
                className="text-white font-bold text-lg tracking-tight"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                MAXO Foundation<span className="text-white/25">.</span>
              </span>
            </div>

            <p className="text-sm text-white/40 leading-relaxed mb-5 max-w-xs">
              MAXO Foundation (NGO) empowers underprivileged children and youth through education,
              building strong foundations for their future. Founded 2026, Ahmedabad.
            </p>

            {/* Quick contact */}
            <div className="flex flex-col gap-2.5 mb-6 text-xs text-white/40">
              {[
                { icon: MapPin, text: 'Office No.1215, Maple Trade Centre, Ahmedabad, Gujarat 380052' },
                { icon: Phone, text: '9723099003 / 9227001016' },
                { icon: Mail,  text: 'maxofoundation@gmail.com' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-2 group hover:text-white/60 transition-colors duration-200">
                  <Icon className="w-3.5 h-3.5 mt-0.5 shrink-0 text-white/30 group-hover:text-white/50 transition-colors duration-200" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Social icons — bounce in staggered */}
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="social-icon w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/12 hover:border-white/25 hover:scale-110 hover:-translate-y-0.5 transition-all duration-250"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(LINKS).map(([section, links], colIndex) => (
              <div key={section} className="footer-col">
                <p
                  className="text-xs font-bold text-white uppercase tracking-[0.15em] mb-4"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {section}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link, linkIndex) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-white/40 hover:text-white draw-underline transition-colors duration-200"
                        style={{ transitionDelay: `${linkIndex * 0.03}s` }}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Team column */}
            <div className="footer-col">
              <p
                className="text-xs font-bold text-white uppercase tracking-[0.15em] mb-4"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                Our Team
              </p>
              <ul className="flex flex-col gap-3">
                {[
                  { name: 'Margi Patel',  role: 'Founder' },
                  { name: 'Divya Patel',  role: 'Founder' },
                ].map((member) => (
                  <li key={member.name} className="group">
                    <p className="text-sm text-white font-medium group-hover:text-white/80 transition-colors">{member.name}</p>
                    <p className="text-xs text-white/40">{member.role}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <p>&copy; {new Date().getFullYear()} MAXO Foundation. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <Heart className="w-3 h-3 text-white/50 fill-white/50 animate-pulse" strokeWidth={0} />
            <span>for India&apos;s children</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
