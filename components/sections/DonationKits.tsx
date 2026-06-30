'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

const KITS = [
  {
    id: 'school',
    name: 'School Kit',
    price: '₹500',
    priceUSD: '$6',
    image: '/images/kit-school.png',
    imageAlt: 'School supply kit with stationery',
    tagline: 'Equip a child for a year of learning',
    includes: ['Notebooks & textbooks', 'Pencils, pens & eraser', 'Geometry box & ruler', 'School bag'],
    popular: false,
  },
  {
    id: 'nutrition',
    name: 'Nutrition Kit',
    price: '₹750',
    priceUSD: '$9',
    image: '/images/kit-nutrition.png',
    imageAlt: 'Nutritious food items kit',
    tagline: 'Feed a child for a full month',
    includes: ['1 month grain & pulses', 'Fortified milk powder', 'Vitamin supplements', 'Fresh produce voucher'],
    popular: true,
  },
  {
    id: 'health',
    name: 'Health Kit',
    price: '₹1,200',
    priceUSD: '$14',
    image: '/images/kit-health.png',
    imageAlt: 'Basic healthcare kit',
    tagline: 'Protect a child for 6 months',
    includes: ['Deworming medication', 'Iron & folic supplements', 'Oral hygiene pack', 'Health check-up voucher'],
    popular: false,
  },
  {
    id: 'sponsor',
    name: 'Sponsor a Child',
    price: '₹2,500',
    priceUSD: '$30',
    image: '/images/kit-sponsor.png',
    imageAlt: 'Smiling sponsored child',
    tagline: 'Transform a life for an entire year',
    includes: ['Full school year support', 'Monthly nutrition package', 'Quarterly health check', 'Progress reports'],
    popular: false,
  },
]

export default function DonationKits() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'))
          }
        })
      },
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="donate" ref={sectionRef} className="py-24 lg:py-32 bg-texture-dots border-t border-[#E8E8E8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-3">
            Ways to Give
          </p>
          <h2
            className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight tracking-tight text-balance"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            Pick a kit, change a life.
          </h2>
          <p className="reveal reveal-delay-2 text-[#6B6B6B] mt-4 text-lg leading-relaxed">
            Every donation kit is carefully curated to make a specific, measurable difference. 80G tax exemption on all donations.
          </p>
        </div>

        {/* Kit cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KITS.map((kit, i) => (
            <div
              key={kit.id}
              className={`reveal reveal-delay-${i + 1} relative flex flex-col bg-white rounded-3xl border-2 overflow-hidden transition-all duration-300 cursor-pointer ${
                selected === kit.id
                  ? 'border-[#111111] shadow-xl -translate-y-1'
                  : kit.popular
                  ? 'border-[#111111]'
                  : 'border-[#E8E8E8] hover:border-[#3D3D3D]/30 hover:shadow-lg hover:-translate-y-0.5'
              }`}
              onClick={() => setSelected(kit.id === selected ? null : kit.id)}
            >
              {/* Most popular badge */}
              {kit.popular && (
                <div className="absolute top-0 left-0 right-0 flex justify-center">
                  <span className="px-4 py-1 bg-[#111111] text-white text-xs font-bold rounded-b-xl">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Image */}
              <div className="relative aspect-square img-zoom bg-[#F3F3F3]">
                <Image
                  src={kit.image}
                  alt={kit.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-6 pt-5">
                <div className="flex items-start justify-between mb-1">
                  <h3
                    className="text-lg font-bold text-[#111111]"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                  >
                    {kit.name}
                  </h3>
                  <div className="text-right shrink-0 ml-2">
                    <p
                      className="text-xl font-extrabold text-[#111111] leading-none"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}
                    >
                      {kit.price}
                    </p>
                    <p className="text-xs text-[#6B6B6B]">{kit.priceUSD}</p>
                  </div>
                </div>

                <p className="text-xs text-[#6B6B6B] mb-4 leading-snug">{kit.tagline}</p>

                <ul className="flex flex-col gap-2 mb-5 flex-1">
                  {kit.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#3D3D3D]">
                      <Check className="w-3.5 h-3.5 text-[#3D3D3D] mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button className="w-full flex items-center justify-center gap-2 py-3 bg-[#111111] text-white text-sm font-semibold rounded-xl hover:bg-[#3D3D3D] transition-colors duration-200 shadow-sm">
                  Donate This Kit
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom amount */}
        <div className="reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 p-6 bg-white rounded-2xl border border-[#E8E8E8] max-w-xl mx-auto">
          <div className="flex-1 text-center sm:text-left">
            <p className="text-sm font-semibold text-[#111111]">Want to give a custom amount?</p>
            <p className="text-xs text-[#6B6B6B] mt-0.5">Any amount helps. Even ₹100 makes a difference.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 border-2 border-[#111111] text-[#111111] text-sm font-semibold rounded-xl hover:bg-[#F3F3F3] transition-colors duration-200 shrink-0">
            Custom Donation
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
