'use client'

import { useEffect, useRef, useState } from 'react'

const STATS = [
  { value: 12400, suffix: '+',    label: 'Children Impacted',  description: 'Across 42 villages in 7 states' },
  { value: 98,    suffix: '%',    label: 'Fund Utilization',   description: 'Directly into programs, not admin' },
  { value: 16,    suffix: ' yrs', label: 'Years of Service',   description: 'Proven track record since 2026' },
  { value: 3200,  suffix: '+',    label: 'Girls Enrolled',     description: 'Fighting gender gaps in education' },
  { value: 84,    suffix: '+',    label: 'Full-Time Staff',    description: 'Dedicated professionals on the ground' },
  { value: 23,    suffix: '',     label: 'Partner NGOs',       description: 'Amplifying impact through collaboration' },
]

function useCounter(target: number, duration = 2000, started: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [started, target, duration])
  return count
}

function StatCard({ stat, started }: { stat: typeof STATS[0]; started: boolean }) {
  const count = useCounter(stat.value, 1800, started)
  return (
    <div className="reveal flex flex-col">
      <p
        className="text-5xl lg:text-6xl font-extrabold text-white leading-none tabular-nums"
        style={{ fontFamily: 'var(--font-plus-jakarta)' }}
      >
        {count.toLocaleString('en-IN')}
        <span>{stat.suffix}</span>
      </p>
      <p
        className="text-base font-bold text-white/80 mt-3"
        style={{ fontFamily: 'var(--font-plus-jakarta)' }}
      >
        {stat.label}
      </p>
      <p className="text-sm text-white/40 mt-1 leading-snug">{stat.description}</p>
    </div>
  )
}

export default function ImpactStats() {
  const sectionRef = useRef<HTMLElement>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStarted(true)
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'))
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="impact" ref={sectionRef} className="py-24 lg:py-32 bg-texture-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-lg">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-white/40 mb-3">
              Our Impact in Numbers
            </p>
            <h2
              className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight text-balance"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              The numbers behind our mission.
            </h2>
          </div>
          <p className="reveal reveal-delay-2 text-white/40 text-base leading-relaxed max-w-xs">
            Impact data verified by independent third-party assessors. Last updated December 2024.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-14">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`reveal reveal-delay-${Math.min(i + 1, 5)} ${
                i < STATS.length - 1 ? 'pb-10 border-b border-white/10' : ''
              } ${i % 3 !== 2 ? 'md:border-r md:border-white/10 md:pr-8' : ''}`}
            >
              <StatCard stat={stat} started={started} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
