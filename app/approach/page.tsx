'use client'

import { useState, useEffect } from 'react'

import Image from 'next/image'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import { BookOpen, ArrowRight } from 'lucide-react'



const APPROACH_PILLARS = [
  {
    id: 1,
    title: 'Ensure Access to Education',
    description: 'Help children enroll in school and continue their studies, while supporting those who cannot afford educational expenses.',
    image: '/approach/pillar-1.png',
    delay: 0,
  },
  {
    id: 2,
    title: 'Provide Learning Resources',
    description: 'Distribute books, stationery, school bags, uniforms, and other essentials needed for effective learning.',
    image: '/approach/pillar-2.png',
    delay: 0.1,
  },
  {
    id: 3,
    title: 'Create Supportive Environment',
    description: 'Encourage regular attendance and positive attitude toward learning. Involve parents and communities in education.',
    image: '/approach/pillar-3.png',
    delay: 0.2,
  },
  {
    id: 4,
    title: 'Focus on Holistic Development',
    description: 'Develop life skills, confidence, creativity, and critical thinking alongside academics.',
    image: '/approach/pillar-4.png',
    delay: 0.3,
  },
  {
    id: 5,
    title: 'Support Underprivileged Children',
    description: 'Provide special assistance to children from economically weaker families and rural communities.',
    image: '/approach/pillar-5.png',
    delay: 0.4,
  },
  {
    id: 6,
    title: 'Promote Equal Opportunities',
    description: 'Ensure every child, regardless of background or gender, has access to quality education.',
    image: '/approach/pillar-6.png',
    delay: 0.5,
  },
]

export default function ApproachPage() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = parseInt(entry.target.getAttribute('data-id') || '0')
          setVisibleCards((prev) => new Set([...prev, id]))
        }
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('[data-id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="bg-white">
      <Navbar />

      {/* Hero Section — editorial: oversized type + photo inset */}
      <section className="relative min-h-screen bg-[#F7F7F5] overflow-hidden flex flex-col">

        {/* Noise texture overlay */}
        <div className="absolute inset-0 z-0 opacity-[0.025]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")', backgroundSize: '200px 200px' }} aria-hidden="true" />

        {/* Horizontal rule at top (below navbar) */}
        <div className="relative z-10 pt-28 px-8 sm:px-14 lg:px-20">
          <div className="flex items-center gap-6" style={{ animation: 'fadeDown 0.6s 0.1s cubic-bezier(0.22,1,0.36,1) both' }}>
            <div className="h-px flex-1 bg-[#111111]/12" />
            <div className="inline-flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-[#111111]/40" />
              <span className="text-[#111111]/40 text-xs font-semibold uppercase tracking-[0.28em]">Our Philosophy</span>
            </div>
          </div>
        </div>

        {/* Main content grid */}
        <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-2 px-8 sm:px-14 lg:px-20 gap-0 pb-16">

          {/* LEFT — oversized editorial headline */}
          <div className="flex flex-col justify-center py-12 lg:py-0 lg:pr-12">
            <h1
              className="font-extrabold text-[#111111] leading-[0.9] tracking-[-0.03em] mb-8"
              style={{ fontFamily: 'var(--font-plus-jakarta)', fontSize: 'clamp(3.8rem, 9vw, 7.5rem)', animation: 'fadeUp 0.85s 0.3s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              Our<br />
              <span className="text-[#111111]/20">Approach</span><br />
              to Child<br />
              Education
            </h1>

            <p
              className="text-[#6B6B6B] text-base sm:text-lg leading-relaxed max-w-sm mb-10"
              style={{ animation: 'fadeUp 0.85s 0.5s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              At MAXO Foundation, we believe that a child&apos;s education is shaped by three essential elements: teachers, parents, and a supportive learning environment centered on the child.
            </p>

            <div className="flex flex-wrap gap-3" style={{ animation: 'fadeUp 0.85s 0.68s cubic-bezier(0.22,1,0.36,1) both' }}>
              <a
                href="/join-us"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#111111] text-white font-bold rounded-full text-sm hover:bg-[#3D3D3D] transition-all duration-200"
              >
                Join Us Now
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/donate"
                className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-[#111111]/20 text-[#111111] font-semibold rounded-full text-sm hover:border-[#111111] transition-all duration-200"
              >
                Donate Today
              </a>
            </div>
          </div>

          {/* RIGHT — photo in rounded frame, slightly tilted */}
          <div
            className="hidden lg:flex items-center justify-end py-12"
            style={{ animation: 'scaleUp 1s 0.45s cubic-bezier(0.22,1,0.36,1) both' }}
          >
            <div
              className="relative w-full max-w-[500px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-black/15"
              style={{ transform: 'rotate(1.5deg)' }}
            >
              <Image
                src="/approach/hero.png"
                alt="Children learning together at MAXO Foundation"
                fill
                className="object-cover object-center"
                priority
                sizes="50vw"
              />
              {/* Subtle dark vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              {/* Floating label badge */}
              <div className="absolute bottom-5 left-5 right-5 bg-white/90 backdrop-blur-sm rounded-2xl px-5 py-4">
                <p className="text-[#111111] font-bold text-sm">Three pillars of education</p>
                <p className="text-[#6B6B6B] text-xs mt-0.5">Teachers · Parents · Environment</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom border rule */}
        <div className="relative z-10 px-8 sm:px-14 lg:px-20 pb-2">
          <div className="h-px bg-[#111111]/10" />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-[#6B6B6B] leading-relaxed mb-6">
            We work to ensure that every child has access to basic educational needs such as school supplies, learning resources, and a positive environment for learning. By supporting these essential needs, we help children concentrate on their education, develop their potential, and build a brighter future.
          </p>
          <p className="text-lg text-[#6B6B6B] leading-relaxed mb-6">
            At MAXO Foundation, we are committed to creating a better and more inclusive society. We carefully plan and implement every project to support individuals and communities, especially those from economically weaker backgrounds.
          </p>
          <p className="text-lg text-[#6B6B6B] leading-relaxed">
            We understand that every community and every project has different needs. Just as every child learns differently, one solution cannot work for everyone. This is why we design customized programs based on research and real community needs. This approach provides effective support and creates meaningful and lasting impact in the lives of those we serve.
          </p>
        </div>
      </section>

      {/* Approach Pillars Section — editorial bento */}
      <section className="bg-[#111111] overflow-hidden">

        {/* Scrolling marquee tape */}
        <div className="relative py-4 border-y border-white/10 overflow-hidden bg-white/[0.03]">
          <div className="flex gap-0 animate-marquee whitespace-nowrap" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-6 px-8 text-white/20 text-xs font-bold uppercase tracking-[0.3em]">
                Ensure Access <span className="text-white/10">◆</span> Learning Resources <span className="text-white/10">◆</span> Supportive Environment <span className="text-white/10">◆</span> Holistic Development <span className="text-white/10">◆</span> Underprivileged Children <span className="text-white/10">◆</span> Equal Opportunities <span className="text-white/10">◆</span>
              </span>
            ))}
          </div>
        </div>

        {/* Section header */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-20 pb-14 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div>
            <p className="text-white/30 text-xs font-semibold uppercase tracking-[0.22em] mb-3">How We Work</p>
            <h2
              className="text-5xl lg:text-6xl font-extrabold text-white leading-none"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Six Pillars<br />
              <span className="text-white/20">of Impact</span>
            </h2>
          </div>
          <p className="text-white/40 text-sm leading-relaxed max-w-xs">
            Every pillar is a deliberate commitment — crafted to close gaps, build bridges, and unlock potential in every child we reach.
          </p>
        </div>

        {/* Bento grid */}
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-3xl overflow-hidden border border-white/[0.06]">

            {APPROACH_PILLARS.map((pillar, index) => {
              const isVisible = visibleCards.has(pillar.id)
              // Each card gets a distinct personality
              const variants = [
                { bg: 'bg-white',           text: 'text-[#111111]',   sub: 'text-[#6B6B6B]',  num: 'text-[#111111]/[0.06]', bar: 'bg-[#111111]',   tag: 'bg-[#111111] text-white'  },
                { bg: 'bg-[#1C1C1C]',       text: 'text-white',       sub: 'text-white/50',   num: 'text-white/[0.05]',     bar: 'bg-white/30',   tag: 'bg-white/10 text-white/70'},
                { bg: 'bg-[#F7F7F5]',       text: 'text-[#111111]',   sub: 'text-[#6B6B6B]',  num: 'text-[#111111]/[0.06]', bar: 'bg-[#111111]',   tag: 'bg-[#111111] text-white'  },
                { bg: 'bg-[#111111]',       text: 'text-white',       sub: 'text-white/50',   num: 'text-white/[0.04]',     bar: 'bg-white/20',   tag: 'bg-white/10 text-white/70'},
                { bg: 'bg-[#E8E8E6]',       text: 'text-[#111111]',   sub: 'text-[#6B6B6B]',  num: 'text-[#111111]/[0.07]', bar: 'bg-[#111111]',   tag: 'bg-[#111111] text-white'  },
                { bg: 'bg-[#222222]',       text: 'text-white',       sub: 'text-white/45',   num: 'text-white/[0.05]',     bar: 'bg-white/25',   tag: 'bg-white/10 text-white/70'},
              ]
              const v = variants[index]
              // Vary the padding/height feel
              const tall = index === 0 || index === 5

              return (
                <div
                  key={pillar.id}
                  data-id={pillar.id}
                  className={`group relative ${v.bg} ${tall ? 'lg:row-span-1' : ''} p-8 lg:p-10 flex flex-col justify-between min-h-[260px] overflow-hidden cursor-default
                    transition-all duration-500 hover:scale-[1.01] hover:z-10
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  {/* Giant background number */}
                  <span
                    className={`absolute -bottom-4 -right-2 text-[10rem] font-extrabold leading-none select-none pointer-events-none ${v.num} transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2`}
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    aria-hidden="true"
                  >
                    {String(pillar.id).padStart(2, '0')}
                  </span>

                  {/* Top row — number tag + animated dash */}
                  <div className="flex items-center justify-between mb-8 relative z-10">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${v.tag}`}>
                      Pillar {pillar.id}
                    </span>
                    <div className={`h-px w-8 ${v.bar} opacity-30 group-hover:w-16 group-hover:opacity-70 transition-all duration-400`} />
                  </div>

                  {/* Title */}
                  <div className="relative z-10 mt-auto">
                    <h3
                      className={`text-xl font-extrabold ${v.text} leading-snug mb-3`}
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    >
                      {pillar.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${v.sub}`}>{pillar.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#111111] to-[#3D3D3D] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Our Commitment
          </h2>
          <p className="text-xl text-white/80 leading-relaxed mb-12">
            Through a thoughtful and consistent approach, we strive to empower people and help them build a brighter future. We believe that education is the foundation for transformation and that every child deserves equal opportunity to succeed.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2 text-white">5000+</div>
              <p className="text-white/80">Children Supported</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2 text-white">100%</div>
              <p className="text-white/80">Community Focused</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="text-4xl font-bold mb-2 text-white">10+</div>
              <p className="text-white/80">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
