'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { Quote } from 'lucide-react'

const CORE_VALUES = [
  'Empowerment',
  'Compassion',
  'Integrity and Transparency',
  'Reliability',
  'Social Responsibility',
]

export default function About() {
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
      id="about"
      ref={sectionRef}
      className="py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: '#F0EFEB', backgroundImage: 'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-3">About Us</p>
          <h2
            className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight tracking-tight text-balance"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            Let us work together to make<br className="hidden lg:block" /> the world a better place.
          </h2>
        </div>

        {/* Quote — clip-reveal wipe */}
        <div
          className="reveal reveal-delay-2 mb-12 flex items-start gap-4 max-w-3xl mx-auto bg-white/60 backdrop-blur-sm rounded-2xl p-7 border border-[#E8E8E8]"
        >
          <Quote className="w-9 h-9 text-[#3D3D3D] shrink-0 mt-1 animate-float-slow" />
          <blockquote className="text-xl lg:text-2xl font-semibold text-[#111111] leading-snug italic">
            We survive by what we receive, but we build a meaningful life by what we give.
          </blockquote>
        </div>

        {/* Two-column */}
        <div className="flex flex-col lg:flex-row items-start gap-14 lg:gap-20 mb-16">

          {/* Image — slides in from left */}
          <div className="w-full lg:w-1/2 reveal-left">
            <div className="relative group">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/10 img-zoom">
                <Image
                  src="/images/about-children.png"
                  alt="Children at MAXO Foundation learning programme"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Overlay badge */}
                <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-xl px-4 py-2.5">
                  <p className="text-white text-xs font-semibold uppercase tracking-wider">Est. 2026 · Ahmedabad</p>
                </div>
              </div>
              {/* Decorative offset border */}
              <div
                className="absolute -bottom-4 -right-4 w-2/3 h-2/3 rounded-3xl border-2 border-[#E8E8E8] -z-10 transition-all duration-500 group-hover:-bottom-6 group-hover:-right-6"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Text — slides in from right */}
          <div className="w-full lg:w-1/2">
            <p className="reveal-right text-[#3D3D3D] text-lg leading-relaxed mb-5">
              <strong className="text-[#111111]">MAXO Foundation (NGO)</strong> was founded in 2026
              in Ahmedabad — a dream of a young couple who aim to achieve bigger goals by
              educating underprivileged children and youth and building a strong foundation for
              their future.
            </p>
            <p className="reveal-right reveal-delay-1 text-[#6B6B6B] text-base leading-relaxed">
              We work closely with communities, schools, and volunteers to provide school bags,
              stationery, raincoats, and other essential items that help children continue their
              education without interruption — reaching rural and needy areas across the country.
            </p>
          </div>
        </div>

        {/* Vision / Mission / Values — scale in staggered */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="reveal-scale group bg-white rounded-2xl border border-[#E8E8E8] p-8 card-lift" style={{ transitionDelay: '0.08s' }}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B6B6B] mb-4">Our Vision</p>
            <p className="text-[#111111] text-base leading-relaxed">
              A society where every child has access to education and equal opportunities to succeed.
            </p>
          </div>

          <div className="reveal-scale group bg-[#111111] rounded-2xl p-8 card-lift relative overflow-hidden" style={{ transitionDelay: '0.16s' }}>
            {/* Decorative morph blob */}
            <div
              className="absolute -top-8 -right-8 w-32 h-32 bg-white/[0.04] animate-morph pointer-events-none"
              aria-hidden="true"
            />
            <p className="relative text-xs font-bold uppercase tracking-[0.18em] text-white/40 mb-4">Our Mission</p>
            <p className="relative text-white text-base leading-relaxed">
              To empower underprivileged students by providing affordable education, scholarships,
              and skill-development programs.
            </p>
          </div>

          <div className="reveal-scale group bg-white rounded-2xl border border-[#E8E8E8] p-8 card-lift" style={{ transitionDelay: '0.24s' }}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6B6B6B] mb-4">Our Core Values</p>
            <ol className="flex flex-col gap-2.5">
              {CORE_VALUES.map((v, i) => (
                <li
                  key={v}
                  className="flex items-center gap-3 text-sm text-[#3D3D3D]"
                  style={{
                    opacity: 0,
                    animation: 'staggerFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) forwards',
                    animationPlayState: 'paused',
                  }}
                  ref={(el) => {
                    if (!el) return
                    const io = new IntersectionObserver(([entry]) => {
                      if (entry.isIntersecting) {
                        setTimeout(() => {
                          el.style.animationDelay = `${i * 0.08}s`
                          el.style.animationPlayState = 'running'
                        }, 300)
                        io.disconnect()
                      }
                    }, { threshold: 0.5 })
                    io.observe(el)
                  }}
                >
                  <span className="w-6 h-6 rounded-full bg-[#F3F3F3] flex items-center justify-center text-xs font-bold text-[#111111] shrink-0">
                    {i + 1}
                  </span>
                  {v}
                </li>
              ))}
            </ol>
          </div>
        </div>

      </div>
    </section>
  )
}
