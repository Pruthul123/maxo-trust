'use client'

import { useEffect, useRef } from 'react'
import { GraduationCap, BookOpen, Home, Target, Users, Globe } from 'lucide-react'

const APPROACH_POINTS = [
  {
    icon: GraduationCap,
    title: 'Ensure Access to Education',
    bullets: [
      'Help children enroll in school and continue their studies.',
      'Support children who cannot afford educational expenses.',
    ],
  },
  {
    icon: BookOpen,
    title: 'Provide Learning Resources',
    bullets: [
      'Distribute books, stationery, school bags, uniforms, and other essentials.',
    ],
  },
  {
    icon: Home,
    title: 'Create a Supportive Learning Environment',
    bullets: [
      'Encourage regular attendance and a positive attitude toward learning.',
      'Involve parents and communities in children\'s education.',
    ],
  },
  {
    icon: Target,
    title: 'Focus on Holistic Development',
    bullets: [
      'Develop life skills, confidence, creativity, and critical thinking alongside academics.',
    ],
  },
  {
    icon: Users,
    title: 'Support Underprivileged Children',
    bullets: [
      'Offer special assistance to children from economically weaker families and rural areas.',
    ],
  },
  {
    icon: Globe,
    title: 'Promote Equal Opportunities',
    bullets: [
      'Ensure every child, regardless of background or gender, has access to quality education.',
    ],
  },
]

export default function OurApproach() {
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
      id="approach"
      ref={sectionRef}
      className="py-24 lg:py-32 border-t border-[#E8E8E8] overflow-hidden"
      style={{ backgroundColor: '#F0EFEB', backgroundImage: 'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="max-w-3xl mb-14">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-3">
            Our Approach
          </p>
          <h2
            className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight tracking-tight text-balance"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            How We Work
          </h2>
        </div>

        <p className="reveal reveal-delay-2 text-[#3D3D3D] text-lg leading-relaxed max-w-2xl mb-12">
          At MAXO Foundation, every program is designed around the child — their unique needs,
          abilities, and dreams — supported by teachers, parents, and a caring community.
        </p>

        <p className="reveal text-sm font-bold text-[#111111] uppercase tracking-wider mb-8">
          Our Approach to Child Education:
        </p>

        {/* Approach boxes — alternate left/right slide */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {APPROACH_POINTS.map((point, i) => {
            const Icon = point.icon
            /* Alternating: even = from left, odd = from right */
            const revealClass = i % 2 === 0 ? 'reveal-left' : 'reveal-right'
            return (
              <div
                key={point.title}
                className={`${revealClass} group bg-white rounded-2xl border border-[#E8E8E8] p-7 card-lift`}
                style={{ transitionDelay: `${Math.floor(i / 2) * 0.1}s` }}
              >
                {/* Icon with spin-in reveal */}
                <div className="relative w-12 h-12 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#F3F3F3] flex items-center justify-center transition-all duration-400 group-hover:bg-[#111111] group-hover:rounded-xl group-hover:scale-110">
                    <Icon className="w-5 h-5 text-[#3D3D3D] transition-all duration-300 group-hover:text-white group-hover:rotate-12" />
                  </div>
                  {/* Pulse ring on hover */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-[#111111]/20 scale-100 opacity-0 group-hover:scale-125 group-hover:opacity-0 transition-all duration-600 pointer-events-none" />
                </div>

                <h3
                  className="text-base font-bold text-[#111111] mb-3"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {point.title}
                </h3>

                <ul className="flex flex-col gap-2">
                  {point.bullets.map((b) => (
                    <li key={b} className="text-sm text-[#6B6B6B] leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#BBBBBB] mt-2 shrink-0 group-hover:bg-[#111111] transition-colors duration-300" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
