'use client'

import { useState } from 'react'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import Image from 'next/image'
import { Heart, Users, BookOpen, Award, ChevronDown } from 'lucide-react'

interface FormData {
  name: string
  email: string
  mobile: string
  pan: string
  address: string
  inspiration: string
}

const PRESET_AMOUNTS = [1000, 2000, 4000, 7500, 10000, 15000]

const INSPIRATIONS = [
  'What inspired you to give?',
  'Social media',
  'Friend or family',
  'News article',
  'School or college',
  'Religious institution',
  'Personal experience',
  'Other',
]

export default function DonatePage() {
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('one-time')
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [customAmount, setCustomAmount] = useState('')
  const [isCustom, setIsCustom] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    mobile: '',
    pan: '',
    address: '',
    inspiration: '',
  })

  const displayAmount = isCustom
    ? customAmount
    : selectedAmount
    ? selectedAmount.toLocaleString('en-IN')
    : ''

  const handlePreset = (amount: number) => {
    setSelectedAmount(amount)
    setIsCustom(false)
    setCustomAmount('')
  }

  const handleCustom = () => {
    setIsCustom(true)
    setSelectedAmount(null)
  }

  const getSubmitLabel = () => {
    const amt = isCustom ? parseInt(customAmount.replace(/,/g, '')) : selectedAmount
    if (!amt || isNaN(amt)) return 'Donate Now'
    return `Donate ₹${amt.toLocaleString('en-IN')}`
  }

  return (
    <main className="bg-[#F7F7F5] min-h-screen">
      <Navbar />

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative bg-[#111111] overflow-hidden pt-28 pb-0">
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-3 mb-8" style={{ animation: 'fadeDown 0.6s 0.1s cubic-bezier(0.22,1,0.36,1) both' }}>
            <Heart className="w-4 h-4 text-white/30 fill-white/30" />
            <span className="text-white/30 text-xs font-semibold uppercase tracking-[0.28em]">Make a Difference</span>
            <div className="h-px flex-1 bg-white/10 max-w-[80px]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-end pb-16">
            <div>
              <h1
                className="font-extrabold text-white leading-[0.9] tracking-tight mb-8"
                style={{ fontFamily: 'var(--font-plus-jakarta)', fontSize: 'clamp(3.5rem, 8.5vw, 7rem)', animation: 'fadeUp 0.85s 0.28s cubic-bezier(0.22,1,0.36,1) both' }}
              >
                Your<br />
                Generosity<br />
                <span className="text-white/25">Changes</span><br />
                <span className="text-white/25">Lives</span>
              </h1>
              <p className="text-white/50 text-base sm:text-lg leading-relaxed max-w-sm mb-10" style={{ animation: 'fadeUp 0.85s 0.48s cubic-bezier(0.22,1,0.36,1) both' }}>
                Every donation directly empowers underprivileged children with education, resources, and the opportunity to build their future.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10" style={{ animation: 'fadeUp 0.85s 0.65s cubic-bezier(0.22,1,0.36,1) both' }}>
                {[
                  { icon: Users,    val: '5000+', label: 'Children Helped' },
                  { icon: BookOpen, val: '100%',  label: 'Goes to Impact' },
                  { icon: Award,    val: '10K+',  label: 'Donors Trusted' },
                  { icon: Heart,    val: '99%',   label: 'Satisfaction' },
                ].map(({ icon: Icon, val, label }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <Icon className="w-4 h-4 text-white/25 mb-1" />
                    <p className="text-white font-extrabold text-2xl leading-none" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{val}</p>
                    <p className="text-white/35 text-xs uppercase tracking-wider">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:flex justify-end items-end" style={{ animation: 'scaleUp 1s 0.4s cubic-bezier(0.22,1,0.36,1) both' }}>
              <div className="relative w-full max-w-[420px] h-[540px] rounded-t-3xl overflow-hidden shadow-2xl shadow-black/60">
                <Image src="https://images.unsplash.com/photo-1617878227789-c7a2b78f2eaa?w=840&q=80" alt="Child in education program" fill className="object-cover object-top" priority sizes="420px" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 bg-white/10 backdrop-blur-md rounded-xl px-4 py-3 border border-white/15">
                  <p className="text-white text-sm font-semibold">Every rupee counts</p>
                  <p className="text-white/55 text-xs mt-0.5">100% of your donation reaches children</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DONATION FORM SECTION ──────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Section heading */}
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#6B6B6B] mb-3">Support a Child</p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#111111] leading-tight" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              I Would Like to Donate
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-16 items-start">

            {/* ── LEFT — form ─────────────────────────────────── */}
            <div className="flex flex-col gap-8">

              {/* Donation type toggle */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDonationType('one-time')}
                  className={`px-7 py-3 rounded-full text-sm font-bold transition-all duration-200 ${
                    donationType === 'one-time'
                      ? 'bg-[#111111] text-white shadow-lg shadow-black/20'
                      : 'bg-transparent border-2 border-[#111111]/20 text-[#3D3D3D] hover:border-[#111111]/50'
                  }`}
                >
                  One-Time Donation
                </button>
                <button
                  onClick={() => setDonationType('monthly')}
                  className={`px-7 py-3 rounded-full text-sm font-bold transition-all duration-200 ${
                    donationType === 'monthly'
                      ? 'bg-[#111111] text-white shadow-lg shadow-black/20'
                      : 'bg-transparent border-2 border-[#111111]/20 text-[#3D3D3D] hover:border-[#111111]/50'
                  }`}
                >
                  Monthly Donation
                </button>
              </div>

              {/* Amount input */}
              <div>
                <div className="flex items-center bg-[#111111] rounded-2xl overflow-hidden shadow-xl shadow-black/15">
                  <div className="flex items-center justify-center w-16 h-20 bg-[#111111] border-r border-white/10 flex-shrink-0">
                    <span className="text-white text-3xl font-bold">₹</span>
                  </div>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={isCustom ? customAmount : (selectedAmount ? selectedAmount.toLocaleString('en-IN') : '')}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/,/g, '')
                      if (/^\d*$/.test(raw)) {
                        setCustomAmount(raw)
                        setIsCustom(true)
                        setSelectedAmount(null)
                      }
                    }}
                    placeholder="Amount"
                    className="flex-1 bg-transparent text-white text-3xl sm:text-4xl font-bold tracking-wide placeholder:text-white/25 outline-none px-6 h-20"
                  />
                </div>
              </div>

              {/* Preset amounts */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {PRESET_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => handlePreset(amt)}
                    className={`py-3.5 rounded-xl text-sm font-bold transition-all duration-200 ${
                      selectedAmount === amt && !isCustom
                        ? 'bg-[#111111] text-white shadow-lg shadow-black/20'
                        : 'bg-[#F7F7F5] text-[#111111] border border-[#E8E8E8] hover:border-[#111111] hover:bg-white'
                    }`}
                  >
                    ₹{amt.toLocaleString('en-IN')}
                  </button>
                ))}
                <button
                  onClick={handleCustom}
                  className={`py-3.5 rounded-xl text-sm font-bold transition-all duration-200 col-span-1 sm:col-span-2 ${
                    isCustom
                      ? 'bg-[#111111] text-white shadow-lg shadow-black/20'
                      : 'bg-[#F7F7F5] text-[#111111] border border-[#E8E8E8] hover:border-[#111111] hover:bg-white'
                  }`}
                >
                  Custom Amount
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-[#E8E8E8]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B6B6B]">Personal Info</span>
                <div className="h-px flex-1 bg-[#E8E8E8]" />
              </div>

              {/* Personal info fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-5 py-4 rounded-xl border border-[#E8E8E8] bg-[#F7F7F5] text-[#111111] placeholder:text-[#ABABAB] text-sm font-medium focus:outline-none focus:border-[#111111] focus:bg-white transition-all duration-200"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-5 py-4 rounded-xl border border-[#E8E8E8] bg-[#F7F7F5] text-[#111111] placeholder:text-[#ABABAB] text-sm font-medium focus:outline-none focus:border-[#111111] focus:bg-white transition-all duration-200"
                />
                <input
                  type="text"
                  placeholder="Your PAN Card"
                  value={formData.pan}
                  onChange={(e) => setFormData({ ...formData, pan: e.target.value })}
                  className="w-full px-5 py-4 rounded-xl border border-[#E8E8E8] bg-[#F7F7F5] text-[#111111] placeholder:text-[#ABABAB] text-sm font-medium focus:outline-none focus:border-[#111111] focus:bg-white transition-all duration-200"
                />
                <input
                  type="tel"
                  placeholder="Your Number"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full px-5 py-4 rounded-xl border border-[#E8E8E8] bg-[#F7F7F5] text-[#111111] placeholder:text-[#ABABAB] text-sm font-medium focus:outline-none focus:border-[#111111] focus:bg-white transition-all duration-200"
                />
                <input
                  type="text"
                  placeholder="Address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full sm:col-span-2 px-5 py-4 rounded-xl border border-[#E8E8E8] bg-[#F7F7F5] text-[#111111] placeholder:text-[#ABABAB] text-sm font-medium focus:outline-none focus:border-[#111111] focus:bg-white transition-all duration-200"
                />

                {/* Inspiration dropdown */}
                <div className="relative sm:col-span-2">
                  <select
                    value={formData.inspiration}
                    onChange={(e) => setFormData({ ...formData, inspiration: e.target.value })}
                    className="w-full appearance-none px-5 py-4 rounded-xl border border-[#E8E8E8] bg-[#F7F7F5] text-sm font-medium focus:outline-none focus:border-[#111111] focus:bg-white transition-all duration-200 pr-12 text-[#ABABAB]"
                    style={{ color: formData.inspiration ? '#111111' : undefined }}
                  >
                    {INSPIRATIONS.map((opt) => (
                      <option key={opt} value={opt === INSPIRATIONS[0] ? '' : opt} disabled={opt === INSPIRATIONS[0]}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#ABABAB] pointer-events-none" />
                </div>
              </div>

              {/* Submit */}
              <button
                className="w-full py-5 bg-[#111111] text-white font-extrabold text-base rounded-2xl hover:bg-[#3D3D3D] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2.5 shadow-xl shadow-black/15"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                <Heart className="w-5 h-5 fill-white" strokeWidth={0} />
                {getSubmitLabel()}
              </button>

              <p className="text-xs text-center text-[#6B6B6B]">
                Secure payment · 100% of your donation reaches the children · Tax benefit under 80G
              </p>
            </div>

            {/* ── RIGHT — photo collage ─────────────────────── */}
            <div className="hidden lg:block sticky top-28">
              <div className="relative w-full">

                {/* Main tall image — volunteer with children */}
                <div className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl shadow-black/15">
                  <Image
                    src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=840&q=80"
                    alt="Children studying in a classroom"
                    fill
                    className="object-cover object-center"
                    sizes="420px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Floating top-right thumbnail — community */}
                  <div className="absolute top-4 right-4 w-28 h-28 rounded-2xl overflow-hidden border-2 border-white shadow-lg">
                    <Image src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=224&q=80" alt="Volunteer helping children" fill className="object-cover" sizes="112px" />
                  </div>

                  {/* Floating bottom-left thumbnail — school kit */}
                  <div className="absolute bottom-24 left-4 w-24 h-24 rounded-2xl overflow-hidden border-2 border-white shadow-lg">
                    <Image src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=192&q=80" alt="Children with school supplies" fill className="object-cover" sizes="96px" />
                  </div>

                  {/* Bottom caption card */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-4 shadow-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center flex-shrink-0">
                        <Heart className="w-4 h-4 text-white fill-white" strokeWidth={0} />
                      </div>
                      <div>
                        <p className="text-[#111111] text-sm font-bold leading-tight">Your donation helps them smile</p>
                        <p className="text-[#6B6B6B] text-xs mt-0.5">500+ children supported so far</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Second image below — community together */}
                <div className="relative w-4/5 mx-auto aspect-video rounded-2xl overflow-hidden shadow-xl shadow-black/10 mt-4 border-4 border-white">
                  <Image src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=680&q=80" alt="Children smiling together at school" fill className="object-cover object-center" sizes="340px" />
                </div>

                {/* Trust badges row */}
                <div className="grid grid-cols-3 gap-3 mt-5">
                  {[
                    { val: '100%', label: 'Transparent' },
                    { val: '80G',  label: 'Tax Benefit' },
                    { val: '500+', label: 'Children' },
                  ].map(({ val, label }) => (
                    <div key={label} className="bg-[#F7F7F5] border border-[#E8E8E8] rounded-xl py-4 text-center">
                      <p className="text-[#111111] font-extrabold text-lg leading-none" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{val}</p>
                      <p className="text-[#6B6B6B] text-xs mt-1">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
