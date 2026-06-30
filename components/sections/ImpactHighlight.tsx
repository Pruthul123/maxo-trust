'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Heart } from 'lucide-react'

const STORIES = [
  {
    image: '/images/gallery-1.png',
    name: 'Priya, Age 10',
    location: 'Rajkot, Gujarat',
    quote:
      'Receiving my school kit was the happiest day of my life. Now I never miss a single day of school.',
  },
  {
    image: '/images/gallery-3.png',
    name: 'Arjun, Age 12',
    location: 'Surat, Gujarat',
    quote:
      'I used to walk 4 km barefoot. With new shoes, I can focus on learning instead of pain.',
  },
  {
    image: '/images/gallery-5.png',
    name: 'Meena, Age 9',
    location: 'Vadodara, Gujarat',
    quote:
      'My raincoat keeps me safe during monsoon season. I have not missed school since I got it.',
  },
]

const PILLARS = [
  { label: 'School Kits',     value: '4,800+', sub: 'distributed this year' },
  { label: 'Villages Reached', value: '42',    sub: 'across 7 states' },
  { label: 'Girls Enrolled',  value: '3,200+', sub: 'fighting gender gaps' },
  { label: 'Fund to Programs', value: '98%',   sub: 'directly into impact' },
]

export default function ImpactHighlight() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStory, setActiveStory] = useState(0)

  useEffect(() => {
    if (!sectionRef.current) return
    const els = sectionRef.current.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale'
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Auto-advance stories
  useEffect(() => {
    const t = setInterval(() => {
      setActiveStory((prev) => (prev + 1) % STORIES.length)
    }, 4000)
    return () => clearInterval(t)
  }, [])

  const story = STORIES[activeStory]

  return (
    <section
      id="impact-highlight"
      ref={sectionRef}
      className="py-24 lg:py-32 overflow-hidden"
      style={{
        backgroundColor: '#F7F7F5',
        backgroundImage:
          'radial-gradient(circle, #C8C8C4 0.8px, transparent 0.8px)',
        backgroundSize: '22px 22px',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ── Section header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-3">
              Real Impact · Real Lives
            </p>
            <h2
              className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight tracking-tight text-balance"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Every kit changes<br className="hidden lg:block" /> a child&apos;s story.
            </h2>
          </div>
          <p className="reveal reveal-delay-2 text-[#6B6B6B] text-base leading-relaxed max-w-xs">
            Behind every number is a name, a family, and a future made possible by your support.
          </p>
        </div>

        {/* ── Main two-column layout ── */}
        <div className="flex flex-col lg:flex-row gap-8 mb-14">

          {/* Left — Story card with image */}
          <div className="reveal-left w-full lg:w-1/2">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/10 group">
              {STORIES.map((s, i) => (
                <Image
                  key={s.name}
                  src={s.image}
                  alt={`${s.name} from ${s.location}`}
                  fill
                  className="object-cover transition-all duration-700"
                  style={{ opacity: i === activeStory ? 1 : 0 }}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ))}
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Story text */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-2">
                  {story.location}
                </p>
                <blockquote className="text-white text-lg font-semibold leading-snug mb-4">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
                <p className="text-white font-bold text-sm">— {story.name}</p>
              </div>

              {/* Dot pagination */}
              <div className="absolute top-5 right-5 flex gap-2">
                {STORIES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStory(i)}
                    aria-label={`View story ${i + 1}`}
                    className="w-2 h-2 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: i === activeStory ? '#fff' : 'rgba(255,255,255,0.35)',
                      transform: i === activeStory ? 'scale(1.4)' : 'scale(1)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right — Pillars grid */}
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-5">
            {PILLARS.map((p, i) => (
              <div
                key={p.label}
                className="reveal-scale bg-white rounded-2xl border border-[#E8E8E8] p-7 card-lift flex flex-col justify-between"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <p
                  className="text-3xl lg:text-4xl font-extrabold text-[#111111] leading-none mb-3"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {p.value}
                </p>
                <div>
                  <p className="text-sm font-bold text-[#111111] mb-1">{p.label}</p>
                  <p className="text-xs text-[#6B6B6B]">{p.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA strip ── */}
        <div className="reveal bg-[#111111] rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 relative overflow-hidden">
          <div
            className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/[0.03] pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -left-8 -bottom-8 w-40 h-40 rounded-full bg-white/[0.02] pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative">
            <p
              className="text-xl lg:text-2xl font-extrabold text-white mb-1"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Be the reason a child smiles tomorrow.
            </p>
            <p className="text-white/50 text-sm">
              Your donation directly funds school kits, shoes, raincoats, and stationery.
            </p>
          </div>
          <div className="relative flex flex-wrap gap-3 shrink-0">
            <a
              href="/our-work"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-full text-sm hover:bg-white/10 hover:border-white/60 transition-all duration-200"
            >
              See Our Work
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/donate"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#111111] font-semibold rounded-full text-sm hover:bg-white/90 transition-all duration-200 shadow-lg"
            >
              <Heart className="w-4 h-4 fill-[#111111]" strokeWidth={0} />
              Donate Now
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
