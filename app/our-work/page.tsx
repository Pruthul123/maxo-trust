'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import { BookOpen, Home, CheckCircle, Users, Award } from 'lucide-react'

export default function OurWorkPage() {
  const [visibleSections, setVisibleSections] = useState(new Set())
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1 }
    )

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <main className="bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative w-full pt-32 pb-32 px-4 sm:px-6 lg:px-8 text-white overflow-hidden min-h-screen flex items-center justify-center">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Image
            src="/our-work/hero-real.png"
            alt="Children Learning"
            fill
            className="object-cover object-center w-full h-full"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/85 via-[#111111]/70 to-[#111111]/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#111111]/40" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full h-full">
          {/* Top accent line */}
          <div className="h-1 w-16 bg-white mb-8" />

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center h-full">
            {/* Left: Text Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/15 backdrop-blur-md border border-white/30 mb-8">
                <Award className="w-4 h-4 fill-white" />
                <span className="text-sm font-semibold">Our Work</span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-6xl font-bold mb-6 leading-tight text-balance">
                Transforming Lives Through{' '}
                <span className="block">Education</span>
              </h1>

              <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
                We believe every child deserves quality education. Our work spans child education and education infrastructure to create lasting change.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 mb-12">
                <div>
                  <div className="text-4xl font-bold mb-1">5000+</div>
                  <p className="text-white/70 text-sm">Children Supported</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-1">100+</div>
                  <p className="text-white/70 text-sm">Schools Helped</p>
                </div>
                <div>
                  <div className="text-4xl font-bold mb-1">∞</div>
                  <p className="text-white/70 text-sm">Impact Created</p>
                </div>
              </div>

              {/* CTA Button */}
              <a
                href="/donate"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#111111] font-bold rounded-lg hover:bg-white/95 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
              >
                Support Our Work
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Right: Featured Areas */}
            <div className="hidden lg:block space-y-6">
              {/* Education Card */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:border-white/40 group">
                <div className="flex items-start gap-4 mb-4">
                  <BookOpen className="w-8 h-8 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Child Education</h3>
                    <p className="text-white/70 leading-relaxed">Scholarships, learning programs, and community initiatives</p>
                  </div>
                </div>
              </div>

              {/* Infrastructure Card */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:border-white/40 group">
                <div className="flex items-start gap-4 mb-4">
                  <Home className="w-8 h-8 flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Infrastructure</h3>
                    <p className="text-white/70 leading-relaxed">Building schools and providing quality learning facilities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Work Areas Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="flex items-start gap-4 p-6 rounded-xl border border-[#E8E8E8] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <BookOpen className="w-8 h-8 text-[#111111] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold text-[#111111] mb-2">Child Education</h3>
                <p className="text-[#6B6B6B]">Comprehensive educational support and scholarship programs for underprivileged children</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-xl border border-[#E8E8E8] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <Home className="w-8 h-8 text-[#111111] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-2xl font-bold text-[#111111] mb-2">Education Infrastructure</h3>
                <p className="text-[#6B6B6B]">Building and supporting schools and educational facilities in underserved areas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Child Education Section with Background Image */}
      <section
        ref={(el) => {
          if (el) sectionRefs.current['education'] = el
        }}
        id="education"
        className={`relative py-20 px-4 sm:px-6 lg:px-8 transition-all duration-700 ${
          visibleSections.has('education') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/our-work/child-education-bg.png"
            alt="Children Learning"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/98 via-white/90 to-white/85" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="mb-16">
            <h2 className="text-4xl font-bold text-[#111111] mb-8">Child Education</h2>

            <p className="text-lg text-[#6B6B6B] mb-6 leading-relaxed">
              Education is the foundation of a strong and progressive society. However, many children and young people still lack access to quality education due to financial, social, and geographic barriers. Our Education Trust has been founded with the belief that every child deserves the opportunity to learn, grow, and achieve their dreams.
            </p>

            <p className="text-lg text-[#6B6B6B] mb-6 leading-relaxed">
              We believe that education not only transforms individual lives but also strengthens communities and the nation as a whole. By nurturing young minds and encouraging lifelong learning, the trust strives to develop responsible, skilled, and compassionate citizens.
            </p>

            <p className="text-lg text-[#6B6B6B] mb-12 leading-relaxed">
              The trust works to support underprivileged students by promoting accessible, inclusive, and quality education. Through scholarships, learning programs, community initiatives, and educational support, we aim to empower students with knowledge, skills, and confidence to build a better future.
            </p>

            {/* Our Initiatives */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-[#111111] mb-8">Our Initiatives Include:</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-[#E8E8E8]">
                  <CheckCircle className="w-6 h-6 text-[#111111] flex-shrink-0 mt-0.5" />
                  <p className="text-[#6B6B6B]">Providing scholarships and financial support to deserving students.</p>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-[#E8E8E8]">
                  <CheckCircle className="w-6 h-6 text-[#111111] flex-shrink-0 mt-0.5" />
                  <p className="text-[#6B6B6B]">Supporting schools and educational institutions with resources.</p>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-[#E8E8E8]">
                  <CheckCircle className="w-6 h-6 text-[#111111] flex-shrink-0 mt-0.5" />
                  <p className="text-[#6B6B6B]">Organizing educational workshops, seminars, and awareness programs.</p>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-[#E8E8E8]">
                  <CheckCircle className="w-6 h-6 text-[#111111] flex-shrink-0 mt-0.5" />
                  <p className="text-[#6B6B6B]">Promoting skill development and career guidance for students.</p>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-[#E8E8E8]">
                  <CheckCircle className="w-6 h-6 text-[#111111] flex-shrink-0 mt-0.5" />
                  <p className="text-[#6B6B6B]">Encouraging community participation in educational development.</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border-l-4 border-[#111111] rounded-r-lg">
              <p className="text-[#6B6B6B] leading-relaxed mb-4">
                Our efforts focus on nurturing young minds, encouraging creativity, and building the knowledge and skills needed for a brighter future. By supporting education at every stage, we aim to empower individuals to become confident, responsible, and capable members of society.
              </p>
              <p className="text-[#6B6B6B] leading-relaxed">
                Together with our supporters and communities, we are committed to creating lasting change through the power of education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Infrastructure Section */}
      <section
        ref={(el) => {
          if (el) sectionRefs.current['infrastructure'] = el
        }}
        id="infrastructure"
        className={`py-20 px-4 sm:px-6 lg:px-8 bg-white transition-all duration-700 ${
          visibleSections.has('infrastructure') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-80 rounded-2xl overflow-hidden border border-[#E8E8E8] shadow-lg order-2 lg:order-1">
              <Image
                src="/our-work/infrastructure.png"
                alt="Education Infrastructure"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-bold text-[#111111] mb-8">Education Infrastructure</h2>

              <p className="text-lg text-[#6B6B6B] mb-6 leading-relaxed">
                Quality educational infrastructure is essential for creating an effective learning environment. Many schools in underprivileged and rural areas lack basic facilities and resources needed for effective teaching and learning.
              </p>

              <p className="text-lg text-[#6B6B6B] mb-8 leading-relaxed">
                Our approach is to provide every child with access to quality education, essential learning resources, and a conducive environment to learn, grow, and achieve their full potential.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-1 h-6 bg-[#111111] flex-shrink-0 mt-1" />
                  <p className="text-[#6B6B6B]">Building and renovating school facilities and classrooms</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-1 h-6 bg-[#111111] flex-shrink-0 mt-1" />
                  <p className="text-[#6B6B6B]">Providing educational materials, books, and learning resources</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-1 h-6 bg-[#111111] flex-shrink-0 mt-1" />
                  <p className="text-[#6B6B6B]">Installing technology and digital learning infrastructure</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-1 h-6 bg-[#111111] flex-shrink-0 mt-1" />
                  <p className="text-[#6B6B6B]">Supporting teacher training and professional development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#111111] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Vision</h2>
          <p className="text-xl text-white/90 leading-relaxed mb-8">
            We envision a future where every child, regardless of their background or circumstances, has access to quality education and the opportunity to realize their full potential. Through our combined efforts in child education and education infrastructure, we are building a brighter, more equitable future for our nation.
          </p>
          <a
            href="/donate"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#111111] font-bold rounded-full hover:bg-white/90 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            Support Our Work
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
