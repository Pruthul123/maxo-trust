'use client'

import Image from 'next/image'
import { Heart } from 'lucide-react'

const PRODUCT_KITS = [
  {
    id: 'school-kit',
    name: 'School Kit',
    description: 'Books, notebooks & essentials',
    impact: 'Equips a child for learning',
    amount: 800,
    image: '/kits/school-kit.png',
  },
  {
    id: 'stationery',
    name: 'Stationery',
    description: 'Pens, pencils & writing tools',
    impact: 'Enables creative expression',
    amount: 650,
    image: '/kits/stationery.png',
  },
  {
    id: 'uniform',
    name: 'School Uniform',
    description: 'Complete school uniform set',
    impact: 'Builds confidence & identity',
    amount: 700,
    image: '/kits/school-uniform.png',
  },
  {
    id: 'shoes',
    name: 'School Shoes',
    description: 'Quality school shoes',
    impact: 'Ensures comfort & dignity',
    amount: 360,
    image: '/kits/school-shoes.png',
  },
]

export default function ProductKits() {
  const formatCurrency = (value: number) => {
    return `₹${value.toLocaleString('en-IN')}`
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111111] mb-4">
            Choose Your Gift
          </h2>
          <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto">
            Each kit directly supports a child&apos;s education and wellbeing
          </p>
        </div>

        {/* Kit Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCT_KITS.map((kit) => (
            <div
              key={kit.id}
              className="group bg-white rounded-xl border border-[#E8E8E8] overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-[#111111] hover:-translate-y-1"
            >
              <div className="relative w-full h-48 bg-[#F7F7F5] overflow-hidden">
                <Image
                  src={kit.image}
                  alt={kit.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-[#111111] mb-2">{kit.name}</h3>
                <p className="text-sm text-[#6B6B6B] mb-3">{kit.description}</p>

                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-2xl font-bold text-[#111111]">
                    {formatCurrency(kit.amount)}
                  </span>
                  <span className="text-xs text-[#6B6B6B]">for one child</span>
                </div>

                <p className="text-xs font-medium text-[#111111] mb-4 flex items-center gap-2">
                  <Heart className="w-3 h-3" fill="currentColor" />
                  {kit.impact}
                </p>

                <a
                  href="/donate"
                  className="w-full px-4 py-2.5 bg-[#111111] text-white font-semibold rounded-lg hover:bg-[#3D3D3D] transition-all duration-200 text-center block"
                >
                  Donate Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
