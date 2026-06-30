'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { Check, BookOpen, Building } from 'lucide-react'

const ACTIVITIES = [
  'Providing scholarships and financial support to deserving students.',
  'Supporting schools and educational institutions with resources.',
  'Organizing educational workshops, seminars, and awareness programs.',
  'Promoting skill development and career guidance for students.',
  'Encouraging community participation in educational development.',
]

const KITS = [
  { price: '₹650', label: 'School Bag Kit',  image: '/images/kit-school.png',     alt: 'School bag and supplies kit' },
  { price: '₹500', label: 'Stationery Kit',  image: '/images/kit-sponsor.png',    alt: 'Stationery and books kit' },
  { price: '₹550', label: 'Raincoat Kit',    image: '/images/kit-health.png',     alt: 'Raincoat and essentials kit' },
  { price: '₹275', label: 'Basic Kit',       image: '/images/kit-nutrition.png',  alt: 'Basic essentials kit' },
]

export default function OurWork() {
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
      { threshold: 0.1 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="our-work"
      ref={sectionRef}
      className="py-24 lg:py-32 border-t border-[#E8E8E8] overflow-hidden"
      style={{ backgroundColor: '#EAEAE6', backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 5px, rgba(0,0,0,0.025) 5px, rgba(0,0,0,0.025) 6px)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="mb-14">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-3">Our Work</p>
          <h2
            className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight tracking-tight text-balance"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            What We Do
          </h2>
          <div className="reveal reveal-delay-2 flex flex-wrap gap-3 mt-6">
            {[{ icon: BookOpen, label: 'Child Education' }, { icon: Building, label: 'Education Infrastructure' }].map(({ icon: Icon, label }, i) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#111111] text-white text-sm font-semibold rounded-full transition-transform duration-300 hover:scale-105"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <Icon className="w-4 h-4" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Two-col */}
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 mb-20">

          {/* Image — clip-reveal wipe from left */}
          <div className="w-full lg:w-1/2">
            <div
              className="reveal-left relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl shadow-black/10 img-zoom"
            >
              <Image
                src="/images/work-education.png"
                alt="Children studying at a MAXO Foundation supported school"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Text */}
          <div className="w-full lg:w-1/2">
            <h3
              className="reveal text-2xl lg:text-3xl font-extrabold text-[#111111] mb-5"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Child Education
            </h3>
            <p className="reveal reveal-delay-1 text-[#3D3D3D] text-base leading-relaxed mb-4">
              Education is the foundation of a strong and progressive society. However, many children
              and young people still lack access to quality education due to financial, social, and
              geographic barriers. Our Education Trust was founded with the belief that every child
              deserves the opportunity to learn, grow, and achieve their dreams.
            </p>
            <p className="reveal reveal-delay-2 text-[#6B6B6B] text-base leading-relaxed mb-6">
              We believe that education not only transforms individual lives but also strengthens
              communities and the nation as a whole. By nurturing young minds and encouraging lifelong
              learning, the trust strives to develop responsible, skilled, and compassionate citizens.
            </p>

            <p className="reveal reveal-delay-3 text-sm font-semibold text-[#111111] uppercase tracking-wider mb-4">
              Our activities include:
            </p>

            {/* Activity bullets — staggered line-by-line */}
            <ul className="flex flex-col gap-3">
              {ACTIVITIES.map((a, i) => (
                <li
                  key={a}
                  className="flex items-start gap-3 text-sm text-[#3D3D3D] leading-relaxed"
                  style={{
                    opacity: 0,
                    transform: 'translateX(-16px)',
                    transition: 'opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1)',
                    transitionDelay: `${0.3 + i * 0.09}s`,
                  }}
                  ref={(el) => {
                    if (!el) return
                    const io = new IntersectionObserver(([entry]) => {
                      if (entry.isIntersecting) {
                        el.style.opacity = '1'
                        el.style.transform = 'translateX(0)'
                        io.disconnect()
                      }
                    }, { threshold: 0.5 })
                    io.observe(el)
                  }}
                >
                  <span className="w-5 h-5 rounded-full bg-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-white" strokeWidth={2.5} />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Kit cards */}
        <div>
          <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-3">Support a Child</p>
          <h3
            className="reveal reveal-delay-1 text-3xl lg:text-4xl font-extrabold text-[#111111] mb-8 text-balance"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            How do you want to help children today?
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {KITS.map((kit, i) => (
              <div
                key={kit.label}
                className="reveal-scale group relative bg-white rounded-2xl border border-[#E8E8E8] overflow-hidden cursor-pointer"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                {/* Image with zoom */}
                <div className="relative aspect-square img-zoom bg-[#F3F3F3] overflow-hidden">
                  <Image
                    src={kit.image}
                    alt={kit.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                  {/* Price badge that appears on hover */}
                  <div className="absolute inset-0 bg-[#111111]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span
                      className="text-white text-3xl font-extrabold"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    >
                      {kit.price}
                    </span>
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between border-b border-[#F3F3F3]">
                  <span className="text-sm font-semibold text-[#111111]">{kit.label}</span>
                  <span
                    className="text-base font-extrabold text-[#111111]"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                  >
                    {kit.price}
                  </span>
                </div>
                <div className="px-4 py-3">
                  <button className="w-full py-2.5 bg-[#111111] text-white text-xs font-semibold rounded-xl transition-all duration-300 hover:bg-[#3D3D3D] hover:scale-[1.02] active:scale-100">
                    Donate Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
