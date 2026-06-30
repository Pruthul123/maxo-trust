'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { ArrowRight, Heart } from 'lucide-react'

/* Floating orbs data — fixed so SSR matches client */
const ORBS = [
  { w: 240, h: 240, left: '8%',  top: '18%', delay: '0s',    dur: '7s'  },
  { w: 160, h: 160, left: '78%', top: '12%', delay: '1.2s',  dur: '9s'  },
  { w: 110, h: 110, left: '55%', top: '68%', delay: '0.6s',  dur: '6s'  },
  { w: 80,  h: 80,  left: '22%', top: '72%', delay: '2s',    dur: '8s'  },
  { w: 60,  h: 60,  left: '88%', top: '55%', delay: '0.3s',  dur: '10s' },
]

export default function Hero() {
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const line1Ref   = useRef<HTMLSpanElement>(null)
  const line2Ref   = useRef<HTMLSpanElement>(null)
  const subRef     = useRef<HTMLParagraphElement>(null)
  const ctaRef     = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const items: Array<[React.RefObject<HTMLElement | null>, number]> = [
      [eyebrowRef, 200],
      [line1Ref,   420],
      [line2Ref,   580],
      [subRef,     760],
      [ctaRef,     920],
    ]
    items.forEach(([ref, delay]) => {
      const el = ref.current
      if (!el) return
      el.style.opacity = '0'
      el.style.transform = 'translateY(36px)'
      el.style.transition = 'opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 0.9s cubic-bezier(0.22,1,0.36,1)'
      setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, delay)
    })
  }, [])

  return (
    <section className="relative h-screen min-h-[640px] flex flex-col items-center justify-center overflow-hidden">

      {/* Background photo with Ken Burns zoom */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-children.png"
          alt="Children learning with MAXO Foundation"
          fill
          className="object-cover object-center animate-slow-zoom"
          priority
          sizes="100vw"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />
      </div>

      {/* Floating ambient orbs */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden" aria-hidden="true">
        {ORBS.map((orb, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/[0.04] border border-white/[0.06]"
            style={{
              width: orb.w,
              height: orb.h,
              left: orb.left,
              top: orb.top,
              animation: `float ${orb.dur} ease-in-out ${orb.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Decorative spinning ring */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          className="w-[700px] h-[700px] rounded-full border border-white/[0.04] animate-spin-slow"
          style={{ animationDuration: '40s' }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full border border-white/[0.03]"
          style={{ animation: 'spin-slow 28s linear reverse infinite' }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto w-full">

        {/* Eyebrow pill */}
        <div
          ref={eyebrowRef}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/8 backdrop-blur-md mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
          <span className="text-white/85 text-xs font-semibold uppercase tracking-[0.2em]">
            Child Education
          </span>
        </div>

        {/* Headline — two lines staggered */}
        <h1
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.04] tracking-tight mb-5 text-balance"
          style={{ fontFamily: 'var(--font-plus-jakarta)', textShadow: '0 4px 40px rgba(0,0,0,0.45)' }}
        >
          <span ref={line1Ref as React.RefObject<HTMLSpanElement>} className="block">
            Giving Wings to
          </span>
          <span ref={line2Ref as React.RefObject<HTMLSpanElement>} className="block text-white/75">
            Young Dreams
          </span>
        </h1>

        {/* Sub */}
        <p
          ref={subRef}
          className="text-white/65 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl"
          style={{ textShadow: '0 1px 12px rgba(0,0,0,0.5)' }}
        >
          Enlightening the lives of underprivileged children through quality
          education, essential resources, and a supportive community.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="/join-us"
            className="btn-magnetic inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white/60 text-white font-bold rounded-full text-sm sm:text-base hover:bg-white/10 hover:border-white transition-all duration-250"
          >
            Join Us Now
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="/donate"
            className="btn-magnetic inline-flex items-center gap-2 px-8 py-4 bg-white text-[#111111] font-bold rounded-full text-sm sm:text-base hover:bg-white/92 shadow-2xl shadow-black/30 transition-all duration-200"
          >
            <Heart className="w-4 h-4 fill-[#111111] animate-pulse" strokeWidth={0} />
            Donate Now
          </a>
        </div>
      </div>

      {/* Animated stats bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div
          className="border-t border-white/10 backdrop-blur-sm bg-black/25 py-4 px-6"
          style={{ animation: 'fadeUp 0.8s 1.4s cubic-bezier(0.22,1,0.36,1) both' }}
        >
          <div className="max-w-4xl mx-auto flex items-center justify-center gap-10 sm:gap-16">
            {[
              { number: '500+', label: 'Children Supported' },
              { number: '2026', label: 'Founded' },
              { number: '100%', label: 'Volunteer-run' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p
                  className="text-white font-extrabold text-xl sm:text-2xl leading-none"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {stat.number}
                </p>
                <p className="text-white/45 text-xs mt-1 uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <svg width="16" height="26" viewBox="0 0 16 26" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="14" height="24" rx="7" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
          <rect x="7" y="5" width="2" height="7" rx="1" fill="rgba(255,255,255,0.5)" className="animate-scroll-dot"/>
        </svg>
        <span className="text-white/30 text-[10px] uppercase tracking-widest">scroll</span>
      </div>
    </section>
  )
}
