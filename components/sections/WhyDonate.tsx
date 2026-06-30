'use client'

import { useEffect, useRef } from 'react'
import { BookOpen, Heart, Users, Lightbulb } from 'lucide-react'

const REASONS = [
  {
    icon: BookOpen,
    title: 'Education',
    description: 'Quality education helps children gain knowledge, skills, values, and life abilities — the most powerful way out of poverty.',
  },
  {
    icon: Heart,
    title: 'Nutrition',
    description: 'Proper nutrition ensures children can attend school, stay healthy, and concentrate on learning. No child should go to school hungry.',
  },
  {
    icon: Lightbulb,
    title: 'Healthcare',
    description: 'Basic healthcare allows children to grow up strong and attend school regularly. We run health camps and provide essential medical support.',
  },
  {
    icon: Users,
    title: 'Safe Environment',
    description: 'Every child deserves a safe, nurturing space to learn and grow. We partner with communities to create places where children thrive.',
  },
]

export default function WhyDonate() {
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
      id="why-donate"
      ref={sectionRef}
      className="py-20 lg:py-28 border-b border-[#E8E8E8] overflow-hidden"
      style={{ backgroundColor: '#F7F7F5', backgroundImage: 'radial-gradient(circle, #C8C8C4 0.8px, transparent 0.8px)', backgroundSize: '22px 22px' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header — text slides in from left */}
        <div className="max-w-3xl mb-5">
          <p className="reveal-left text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-3">
            Why Should We Donate?
          </p>
          <h2
            className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight tracking-tight text-balance"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            India&apos;s Future Depends on Its Children.
          </h2>
        </div>

        {/* Divider line — animated grow */}
        <div
          className="reveal h-px bg-[#E8E8E8] max-w-3xl mb-6 origin-left"
          style={{ transition: 'transform 0.8s cubic-bezier(0.77,0,0.175,1), opacity 0.4s ease', transform: 'scaleX(0)', transformOrigin: 'left' }}
          ref={(el) => {
            if (!el) return
            const io = new IntersectionObserver(([entry]) => {
              if (entry.isIntersecting) {
                el.style.transform = 'scaleX(1)'
                el.style.opacity = '1'
                io.disconnect()
              }
            }, { threshold: 0.5 })
            io.observe(el)
          }}
        />

        <p className="reveal reveal-delay-2 text-[#3D3D3D] text-lg leading-relaxed max-w-2xl mb-14">
          Every child deserves access to education, nutrition, healthcare, and a safe environment.
          With your support, we make that possible.
        </p>

        {/* Cards — cascade in with staggered scale + subtle rotation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.title}
                className="reveal-scale group bg-white rounded-2xl p-7 border border-[#E8E8E8] card-lift"
                style={{ transitionDelay: `${i * 0.09}s` }}
              >
                {/* Icon container with morph background on hover */}
                <div className="relative w-12 h-12 rounded-2xl bg-[#F3F3F3] flex items-center justify-center mb-5 overflow-hidden transition-all duration-400 group-hover:bg-[#111111] group-hover:rounded-xl">
                  <Icon className="w-5 h-5 text-[#3D3D3D] transition-all duration-300 group-hover:text-white group-hover:scale-110" />
                  {/* Ripple on hover */}
                  <div className="absolute inset-0 bg-[#111111] rounded-full scale-0 group-hover:scale-150 opacity-0 group-hover:opacity-10 transition-all duration-500 pointer-events-none" />
                </div>
                <h3
                  className="text-base font-bold text-[#111111] mb-2 draw-underline w-fit"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {reason.title}
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">{reason.description}</p>
              </div>
            )
          })}
        </div>

        {/* CTA strip — slides up */}
        <div className="reveal bg-[#111111] rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 overflow-hidden relative">
          {/* Decorative circle */}
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/[0.03] pointer-events-none" aria-hidden="true" />
          <div className="absolute -left-8 -bottom-8 w-40 h-40 rounded-full bg-white/[0.02] pointer-events-none" aria-hidden="true" />
          <p className="relative text-white text-base lg:text-lg font-medium max-w-xl">
            <span className="font-bold">How do you want to help children today?</span>{' '}
            <span className="text-white/55">Your smallest contribution makes a real difference.</span>
          </p>
          <div className="relative flex flex-wrap gap-3 shrink-0">
            <a
              href="/join-us"
              className="btn-magnetic inline-flex items-center gap-2 px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-full text-sm hover:bg-white/10 hover:border-white/60 transition-all duration-200"
            >
              Join Us Now
            </a>
            <a
              href="/donate"
              className="btn-magnetic inline-flex items-center gap-2 px-6 py-3 bg-white text-[#111111] font-semibold rounded-full text-sm hover:bg-white/90 transition-all duration-200 shadow-lg"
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
