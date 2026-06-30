'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export default function Volunteer() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    const els = sectionRef.current.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="volunteer"
      ref={sectionRef}
      className="py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: '#111111', backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '18px 18px' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-20">

          {/* Image — wipes in from left with clip-path */}
          <div
            className="w-full lg:w-1/2"
            style={{
              opacity: 0,
              clipPath: 'inset(0 100% 0 0)',
              transition: 'opacity 0.1s, clip-path 0.9s cubic-bezier(0.77,0,0.175,1)',
            }}
            ref={(el) => {
              if (!el) return
              const io = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                  el.style.opacity = '1'
                  el.style.clipPath = 'inset(0 0% 0 0)'
                  io.disconnect()
                }
              }, { threshold: 0.2 })
              io.observe(el)
            }}
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/40 img-zoom group">
              <Image
                src="/images/volunteer.png"
                alt="MAXO Foundation volunteers working together in the community"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
              {/* Floating stat */}
              <div
                className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3"
                style={{ animation: 'floatSlow 6s ease-in-out infinite' }}
              >
                <p className="text-white font-extrabold text-xl" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>500+</p>
                <p className="text-white/50 text-xs uppercase tracking-wider">Volunteers</p>
              </div>
            </div>
          </div>

          {/* Text — slides in from right */}
          <div className="w-full lg:w-1/2">
            <p className="reveal-right text-xs font-semibold uppercase tracking-[0.18em] text-white/40 mb-3">
              Get Involved
            </p>
            <h2
              className="reveal-right reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6 text-balance"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Volunteer with Us
            </h2>

            <p className="reveal-right reveal-delay-2 text-white/70 text-lg leading-relaxed mb-5">
              At MAXO Foundation, we work to improve the lives of people in need through education.
              By volunteering with us, you can make a real difference in the lives of underprivileged
              children facing difficulties.
            </p>
            <p className="reveal-right reveal-delay-3 text-white/50 text-base leading-relaxed mb-5">
              Whether you help with educational activities, or participate in food distribution
              programs, your time and effort can bring positive change to many lives.
            </p>
            <p className="reveal-right reveal-delay-4 text-white/50 text-base leading-relaxed mb-10">
              We value every volunteer and believe that even small contributions can create a lasting
              impact. Join us and become a part of our mission to build a better future for those
              who need support the most.
            </p>

            <a
              href="/join-us"
              className="reveal-right reveal-delay-5 btn-magnetic inline-flex items-center gap-2 px-8 py-4 bg-white text-[#111111] font-bold rounded-full text-sm shadow-xl shadow-black/30 hover:bg-white/90 transition-all duration-200 group"
            >
              Join Us Now
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
