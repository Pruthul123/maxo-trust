'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const IMAGES = [
  { src: '/images/gallery-1.png', alt: 'Children painting at an art class',    caption: 'Art class at MAXO Learning Centre, Rajasthan', span: 'col-span-2 row-span-2' },
  { src: '/images/gallery-2.png', alt: 'Volunteer reading stories to children', caption: 'Story time with volunteers, UP',           span: 'col-span-1 row-span-1' },
  { src: '/images/gallery-3.png', alt: 'Schoolgirls walking together',          caption: 'Girls on their way to school, Bihar',       span: 'col-span-1 row-span-1' },
  { src: '/images/gallery-4.png', alt: 'Health camp in rural India',            caption: 'Quarterly health camp, Jharkhand',          span: 'col-span-1 row-span-1' },
  { src: '/images/gallery-5.png', alt: 'Children receiving school supplies',    caption: 'Kit distribution event, MP',                span: 'col-span-1 row-span-1' },
  { src: '/images/gallery-6.png', alt: 'Children at sports day',                caption: 'Annual Sports Day, Odisha',                 span: 'col-span-2 row-span-1' },
]

export default function Gallery() {
  const sectionRef  = useRef<HTMLElement>(null)
  const [lightbox, setLightbox]   = useState<number | null>(null)
  const [gridVisible, setGridVisible] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return
    const textEls = sectionRef.current.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const textObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            textObs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    textEls.forEach((el) => textObs.observe(el))

    const gridEl = sectionRef.current.querySelector('#gallery-grid')
    if (gridEl) {
      const gridObs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setGridVisible(true)
            gridObs.disconnect()
          }
        },
        { threshold: 0.1 }
      )
      gridObs.observe(gridEl)
    }
    return () => { textObs.disconnect() }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return
      if (e.key === 'Escape')     setLightbox(null)
      if (e.key === 'ArrowRight') setLightbox((v) => ((v ?? 0) + 1) % IMAGES.length)
      if (e.key === 'ArrowLeft')  setLightbox((v) => ((v ?? 0) - 1 + IMAGES.length) % IMAGES.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-24 lg:py-32 border-t border-[#E8E8E8] overflow-hidden"
      style={{ backgroundColor: '#F7F7F5', backgroundImage: 'radial-gradient(circle, #C8C8C4 0.8px, transparent 0.8px)', backgroundSize: '22px 22px' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-3">
              In the Field
            </p>
            <h2
              className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight tracking-tight text-balance"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}
            >
              Moments that matter.
            </h2>
          </div>
          <p className="reveal reveal-delay-2 text-[#6B6B6B] text-base leading-relaxed max-w-sm">
            Real stories, real children, real change. No stock photography — every image is from our programs.
          </p>
        </div>

        {/* Grid — items scale in staggered */}
        <div
          id="gallery-grid"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-[200px] lg:auto-rows-[220px]"
        >
          {IMAGES.map((img, i) => (
            <button
              key={img.src}
              className={`${img.span} relative rounded-2xl overflow-hidden group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]`}
              style={{
                opacity: gridVisible ? 1 : 0,
                transform: gridVisible ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(20px)',
                transition: 'opacity 0.6s cubic-bezier(0.22,1,0.36,1), transform 0.6s cubic-bezier(0.22,1,0.36,1)',
                transitionDelay: gridVisible ? `${i * 0.08}s` : '0s',
              }}
              onClick={() => setLightbox(i)}
              aria-label={`View: ${img.caption}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
              />
              {/* Hover overlay — slides up from bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-350 flex items-end p-4">
                <p className="text-white text-sm font-medium leading-snug text-left">
                  {img.caption}
                </p>
              </div>
              {/* Corner indicator */}
              <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100 transition-transform">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-5h-4m4 0v4m0-4l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5h-4m4 0v-4m0 4l-5-5" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/92 flex items-center justify-center p-4"
          style={{ animation: 'fadeIn 0.25s ease' }}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full aspect-[4/3] rounded-2xl overflow-hidden"
            style={{ animation: 'scaleUp 0.3s cubic-bezier(0.22,1,0.36,1)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={IMAGES[lightbox].src} alt={IMAGES[lightbox].alt} fill className="object-cover" sizes="100vw" priority />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
              <p className="text-white text-sm font-medium">{IMAGES[lightbox].caption}</p>
            </div>
          </div>
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-all duration-200 hover:scale-110"
            onClick={(e) => { e.stopPropagation(); setLightbox((v) => ((v ?? 0) - 1 + IMAGES.length) % IMAGES.length) }}
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-all duration-200 hover:scale-110"
            onClick={(e) => { e.stopPropagation(); setLightbox((v) => ((v ?? 0) + 1) % IMAGES.length) }}
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  )
}
