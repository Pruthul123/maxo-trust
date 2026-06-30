'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { Eye, Zap, Heart, ArrowRight, CheckCircle2 } from 'lucide-react'

const CORE_VALUES = [
  { icon: Eye,   label: 'Empowerment',               desc: 'Lifting every child to reach their highest potential.' },
  { icon: Heart, label: 'Compassion',                desc: 'Leading with empathy in everything we do.' },
  { icon: CheckCircle2, label: 'Integrity & Transparency', desc: 'Honest and open in all our work and relationships.' },
  { icon: Zap,   label: 'Reliability',               desc: 'Consistent support communities can always count on.' },
  { icon: Heart, label: 'Social Responsibility',     desc: 'Committed to building a more equitable society.' },
]

/* Fixed orb positions to avoid SSR hydration mismatch */
const ORBS = [
  { w: 320, h: 320, left: '5%',  top: '15%', delay: '0s',   dur: '8s'  },
  { w: 180, h: 180, left: '80%', top: '10%', delay: '1.5s', dur: '10s' },
  { w: 120, h: 120, left: '60%', top: '70%', delay: '0.8s', dur: '7s'  },
  { w: 80,  h: 80,  left: '20%', top: '75%', delay: '2.2s', dur: '9s'  },
]

export default function AboutPageDetail() {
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
    <section ref={sectionRef} className="overflow-hidden">

      {/* ── HERO — Split panel: text left, photo right ─────── */}
      <div className="relative min-h-screen flex overflow-hidden bg-[#111111]">

        {/* LEFT — text panel */}
        <div className="relative z-10 flex flex-col justify-between w-full lg:w-[52%] px-8 sm:px-14 lg:px-20 pt-36 pb-12">
          {/* Top rule + eyebrow */}
          <div>
            <div
              className="flex items-center gap-4 mb-10"
              style={{ animation: 'fadeRight 0.7s 0.15s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              <div className="h-px w-10 bg-white/30" />
              <span className="text-white/50 text-xs font-semibold uppercase tracking-[0.25em]">Our Story Since 2026</span>
            </div>

            {/* Giant headline — stacked, left-aligned */}
            <h1
              className="font-extrabold text-white leading-[0.96] tracking-tight mb-8"
              style={{ fontFamily: 'var(--font-plus-jakarta)', fontSize: 'clamp(3.2rem, 8vw, 6.5rem)', animation: 'fadeRight 0.8s 0.35s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              About<br />
              <span className="text-white/40">Us</span>
            </h1>

            <p
              className="text-white/55 text-base sm:text-lg leading-relaxed max-w-md mb-10"
              style={{ animation: 'fadeRight 0.8s 0.55s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              Let us work together to make the world a better place for every child who deserves the chance to learn and grow.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3" style={{ animation: 'fadeRight 0.8s 0.72s cubic-bezier(0.22,1,0.36,1) both' }}>
              <a
                href="/join-us"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#111111] font-bold rounded-full text-sm hover:bg-white/90 transition-all duration-200"
              >
                Join Us Now
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/donate"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/25 text-white font-semibold rounded-full text-sm hover:bg-white/8 hover:border-white/50 transition-all duration-200"
              >
                <Heart className="w-4 h-4 fill-white/80" strokeWidth={0} />
                Donate Now
              </a>
            </div>
          </div>

          {/* Bottom vertical stat strip */}
          <div
            className="flex items-end gap-10 pt-10 border-t border-white/10"
            style={{ animation: 'fadeUp 0.7s 1s cubic-bezier(0.22,1,0.36,1) both' }}
          >
            {[
              { number: '2026', label: 'Founded' },
              { number: '500+', label: 'Children' },
              { number: '100%', label: 'Volunteer' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-white font-extrabold text-2xl sm:text-3xl leading-none" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{s.number}</p>
                <p className="text-white/35 text-xs mt-1.5 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — photo bleeds to edge */}
        <div
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-[52%]"
          style={{ animation: 'fadeLeft 1s 0.2s cubic-bezier(0.22,1,0.36,1) both' }}
        >
          {/* Diagonal clip mask — left side of image is cut diagonally */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0% 100%)' }}
          >
            <Image
              src="/about/hero-image.png"
              alt="Children learning at MAXO Foundation"
              fill
              className="object-cover object-center"
              priority
              sizes="52vw"
            />
            {/* Light vignette on photo edges */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#111111]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/40 to-transparent" />
          </div>
        </div>

        {/* Mobile — photo strip below text (shown only on small screens) */}
        <div className="lg:hidden absolute inset-0 z-0">
          <Image
            src="/about/hero-image.png"
            alt="Children learning at MAXO Foundation"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-[#111111]/75" />
        </div>
      </div>

      {/* ── QUOTE BAND ─────────────────────────────────── */}
      <div className="bg-[#111111] py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="reveal text-2xl sm:text-3xl lg:text-4xl font-bold text-white italic leading-snug text-balance"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            &ldquo;We survive by what we receive, but we build a meaningful life by what we give&rdquo;
          </p>
          <div className="mt-6 w-16 h-px bg-white/30 mx-auto" />
        </div>
      </div>

      {/* ── FOUNDATION STORY — SPLIT LAYOUT ────────────── */}
      <div className="bg-white py-24 lg:py-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <div>
            <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-4">Our Foundation</p>
            <h2
              className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight tracking-tight mb-8 text-balance"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              A Dream That Started in 2026
            </h2>
            <div className="reveal reveal-delay-2 space-y-5 text-[#3D3D3D] text-base leading-relaxed">
              <p>
                MAXO Foundation (NGO) was founded in 2026 in Ahmedabad. It is a dream of a young couple who aim to achieve bigger goals by educating underprivileged children and youth and building a strong foundation for their future. Education helps children gain knowledge, find better job opportunities, and nurture families.
              </p>
              <p>
                Understanding the importance of education, MAXO Foundation works to support children from underprivileged communities through various educational initiatives. Our Education Trust is committed to creating a system that makes basic education accessible to all children, irrespective of gender and family background.
              </p>
              <p>
                We work closely with communities, schools, and supporters to create programs that encourage learning, creativity, and skill development. With the support of volunteers, our NGO reaches out to needy areas across the country. We organize drives to provide school bags, stationery, and winter clothes.
              </p>
              <p>
                We believe that meaningful and lasting change comes through collaborative efforts and community partnerships. Our approach is to provide every child with access to quality education, essential learning resources, support systems that help them learn, grow, and achieve their full potential.
              </p>
            </div>
          </div>

          {/* Image side — full bleed within grid cell */}
          <div className="reveal-right">
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl img-zoom">
              <Image
                src="/images/about-children.png"
                alt="Children at MAXO Foundation"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4 text-white fill-white" strokeWidth={0} />
                </div>
                <div>
                  <p className="text-[#111111] font-bold text-sm leading-none mb-0.5">Making a difference</p>
                  <p className="text-[#6B6B6B] text-xs">Since 2026, Ahmedabad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── VISION & MISSION — FULL-BLEED BG IMAGE ─────── */}
      <div className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/join-us/children-learning.png"
            alt="Children learning"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#111111]/88" />
          {/* Subtle dot texture */}
          <div
            className="absolute inset-0 opacity-20"
            style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '24px 24px' }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          {/* Section header */}
          <div className="text-center mb-20">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mb-4">Our Purpose</p>
            <h2
              className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-white leading-tight text-balance"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Vision, Mission &amp; Values
            </h2>
          </div>

          {/* Vision + Mission side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Vision */}
            <div className="reveal-left bg-white/[0.06] border border-white/10 backdrop-blur-sm rounded-3xl p-10 hover:bg-white/[0.1] transition-all duration-300">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-4">Our Vision</p>
              <div className="w-10 h-px bg-white/30 mb-6" />
              <p
                className="text-2xl lg:text-3xl font-bold text-white leading-snug text-balance"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                A society where every child has access to education and equal opportunities to succeed.
              </p>
            </div>

            {/* Mission */}
            <div className="reveal-right bg-white/[0.06] border border-white/10 backdrop-blur-sm rounded-3xl p-10 hover:bg-white/[0.1] transition-all duration-300">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-4">Our Mission</p>
              <div className="w-10 h-px bg-white/30 mb-6" />
              <p
                className="text-2xl lg:text-3xl font-bold text-white leading-snug text-balance"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                To empower underprivileged students by providing affordable education, scholarships, and skill-development programs.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div>
            <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-white/40 mb-8 text-center">Our Core Values</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {CORE_VALUES.map((value, i) => {
                const Icon = value.icon
                return (
                  <div
                    key={value.label}
                    className={`reveal reveal-delay-${Math.min(i + 1, 6)} group bg-white/[0.05] border border-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/[0.12] hover:border-white/25 transition-all duration-300 card-lift`}
                  >
                    <div className="inline-flex w-11 h-11 rounded-xl bg-white/10 items-center justify-center mb-4 group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-5 h-5 text-white/70 group-hover:text-[#111111] transition-colors duration-300" />
                    </div>
                    <p className="text-white font-bold text-sm leading-tight mb-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                      {value.label}
                    </p>
                    <p className="text-white/45 text-xs leading-relaxed">{value.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── OUR TEAM ───────────────────────────────────── */}
      <div className="bg-[#111111] py-24 lg:py-32 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Section header */}
          <div className="text-center mb-16">
            <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-white/40 mb-4">The People Behind It</p>
            <h2
              className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-white leading-tight text-balance"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Our Team
            </h2>
            <div className="mt-5 w-12 h-px bg-white/20 mx-auto" />
            <p className="reveal reveal-delay-2 text-white/45 text-base mt-5 max-w-xl mx-auto leading-relaxed">
              Driven by compassion and a shared belief that every child deserves a chance — meet the dedicated individuals who make MAXO Foundation possible.
            </p>
          </div>

          {/* Team cards — centred two-column */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-stretch">
            {[
              { name: 'Margi Patel',  role: 'Co-Founder & Trustee', initials: 'MP', index: 0 },
              { name: 'Divya Patel',  role: 'Co-Founder & Trustee', initials: 'DP', index: 1 },
            ].map(({ name, role, initials, index }) => (
              <div
                key={name}
                className={`reveal reveal-delay-${index + 2} group relative flex-1 max-w-xs mx-auto sm:mx-0 bg-white/[0.04] border border-white/10 rounded-3xl p-8 flex flex-col items-center text-center hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300 card-lift overflow-hidden`}
              >
                {/* Large decorative initial circle */}
                <div className="relative mb-8">
                  {/* Outer ring */}
                  <div className="w-32 h-32 rounded-full border border-white/10 flex items-center justify-center">
                    {/* Inner filled circle */}
                    <div className="w-24 h-24 rounded-full bg-white/[0.07] group-hover:bg-white/[0.12] transition-all duration-300 flex items-center justify-center">
                      <span
                        className="text-white font-extrabold text-3xl tracking-tight select-none"
                        style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                      >
                        {initials}
                      </span>
                    </div>
                  </div>
                  {/* Subtle glow behind circle */}
                  <div className="absolute inset-0 rounded-full bg-white/5 blur-2xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* Name */}
                <h3
                  className="text-white font-extrabold text-xl mb-1.5 leading-tight"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                >
                  {name}
                </h3>

                {/* Thin rule */}
                <div className="w-8 h-px bg-white/20 mb-3" />

                {/* Role */}
                <p className="text-white/45 text-sm font-medium uppercase tracking-[0.15em]">{role}</p>

                {/* Bottom decorative line that grows on hover */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-full bg-white/15 transition-all duration-500 rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CALL TO ACTION ─────────────────────────────── */}
      <div className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/join-us/hero-background.png"
            alt="Join MAXO Foundation"
            fill
            className="object-cover object-center animate-slow-zoom"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#111111]/85" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mb-6">Take Action</p>
          <h2
            className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-white mb-6 text-balance leading-tight"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            How do you want to help children today?
          </h2>
          <p className="reveal reveal-delay-2 text-lg text-white/65 mb-12 max-w-2xl mx-auto leading-relaxed">
            Your smallest contribution makes a difference in children&apos;s lives. We count on the generosity of people like you to be able to create real change for India&apos;s children!
          </p>
          <div className="reveal reveal-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/join-us"
              className="btn-magnetic inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/60 text-white rounded-full font-bold hover:bg-white/10 hover:border-white transition-all duration-300"
            >
              Join Us Now
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/donate"
              className="btn-magnetic inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#111111] rounded-full font-bold hover:bg-white/92 shadow-2xl shadow-black/30 transition-all duration-200"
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
