'use client'

import { useState } from 'react'
import Image from 'next/image'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import { Heart, Users, Zap, MapPin, Mail, Phone, User, Award, BookOpen } from 'lucide-react'

interface FormData {
  name: string
  email: string
  phone: string
  address: string
  message: string
}

export default function JoinUsPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSubmitSuccess(true)
      setFormData({ name: '', email: '', phone: '', address: '', message: '' })
      setTimeout(() => setSubmitSuccess(false), 5000)
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="bg-white">
      <Navbar />

      {/* Hero — narrow dark left panel + full photo right */}
      <section className="relative min-h-screen flex overflow-hidden">

        {/* LEFT — dark panel with all text */}
        <div className="relative z-10 w-full lg:w-[44%] bg-[#111111] flex flex-col justify-between px-8 sm:px-12 lg:px-16 pt-36 pb-12">
          {/* Subtle dot-grid texture */}
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} aria-hidden="true" />

          <div className="relative">
            {/* Eyebrow */}
            <div
              className="flex items-center gap-3 mb-8"
              style={{ animation: 'fadeRight 0.7s 0.2s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              <Users className="w-4 h-4 text-white/40" />
              <span className="text-white/40 text-xs font-semibold uppercase tracking-[0.25em]">Become a Volunteer</span>
            </div>

            {/* Headline */}
            <h1
              className="font-extrabold text-white leading-[0.94] tracking-tight mb-8"
              style={{ fontFamily: 'var(--font-plus-jakarta)', fontSize: 'clamp(3rem, 6vw, 5.5rem)', animation: 'fadeRight 0.8s 0.38s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              Be a<br />
              Volunteer
            </h1>

            <p
              className="text-white/55 text-sm sm:text-base leading-relaxed mb-6"
              style={{ animation: 'fadeRight 0.8s 0.55s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              At MAXO Foundation, we work to improve the lives of people in need through education. By volunteering with us, you can make a real difference in the lives of underprivileged children facing difficulties.
            </p>
            <p
              className="text-white/40 text-sm leading-relaxed mb-10"
              style={{ animation: 'fadeRight 0.8s 0.65s cubic-bezier(0.22,1,0.36,1) both' }}
            >
              Whether you help with educational activities, or participate in food distribution programs, your time and effort can bring positive change to many lives.
            </p>

            {/* Vertical benefit list */}
            <div className="space-y-4" style={{ animation: 'fadeRight 0.8s 0.78s cubic-bezier(0.22,1,0.36,1) both' }}>
              {[
                { icon: Heart,  label: 'Make Impact',     desc: 'Help reach more underprivileged children' },
                { icon: Users,  label: 'Join Community',  desc: 'Connect with like-minded passionate people' },
                { icon: Award,  label: 'Grow Together',   desc: 'Develop skills and make lifelong friends' },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-white/60" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{label}</p>
                    <p className="text-white/40 text-xs mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll hint */}
          <div className="relative flex items-center gap-3 pt-10 border-t border-white/10" style={{ animation: 'fadeUp 0.7s 1s cubic-bezier(0.22,1,0.36,1) both' }} aria-hidden="true">
            <div className="w-px h-6 bg-white/20" />
            <span className="text-white/25 text-[10px] uppercase tracking-widest">Scroll to apply</span>
          </div>
        </div>

        {/* RIGHT — full photo, no overlay, bleeds to edge */}
        <div
          className="hidden lg:block absolute right-0 top-0 bottom-0 w-[60%]"
          style={{ animation: 'fadeLeft 1s 0.15s cubic-bezier(0.22,1,0.36,1) both' }}
        >
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: 'polygon(5% 0, 100% 0, 100% 100%, 0% 100%)' }}
          >
            <Image
              src="/join-us/hero-background.png"
              alt="Volunteers and community"
              fill
              className="object-cover object-center"
              priority
              sizes="60vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/30 to-transparent" />
          </div>
        </div>

        {/* Mobile fallback — photo as bg */}
        <div className="lg:hidden absolute inset-0 z-0">
          <Image src="/join-us/hero-background.png" alt="Volunteers and community" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-[#111111]/80" />
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F7F5]">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl border border-[#E8E8E8] shadow-lg overflow-hidden">
            {/* Form Header */}
            <div className="bg-gradient-to-r from-[#111111] to-[#3D3D3D] text-white px-8 py-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Join Our Mission</h2>
              <p className="text-white/70">Fill out the form below and we&apos;ll get back to you soon</p>
            </div>

            {/* Form Content */}
            <div className="p-8 md:p-12">
              {submitSuccess ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <Heart className="w-8 h-8 text-green-600 fill-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#111111] mb-2">Thank You!</h3>
                  <p className="text-[#6B6B6B] max-w-md mx-auto">
                    Your application has been received. We&apos;ll review it and contact you soon. Welcome to MAXO Foundation!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Your Name*
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full px-5 py-3 border-2 border-[#E8E8E8] rounded-xl focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/10 transition-all text-[#111111] placeholder:text-[#B0B0B0]"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email Address*
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className="w-full px-5 py-3 border-2 border-[#E8E8E8] rounded-xl focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/10 transition-all text-[#111111] placeholder:text-[#B0B0B0]"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Phone No*
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 98765 43210"
                      className="w-full px-5 py-3 border-2 border-[#E8E8E8] rounded-xl focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/10 transition-all text-[#111111] placeholder:text-[#B0B0B0]"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Address*
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      placeholder="Your address"
                      className="w-full px-5 py-3 border-2 border-[#E8E8E8] rounded-xl focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/10 transition-all text-[#111111] placeholder:text-[#B0B0B0]"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-semibold text-[#111111] mb-2 flex items-center gap-2">
                      <Heart className="w-4 h-4" />
                      Write a Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your interest and how you'd like to contribute"
                      rows={5}
                      className="w-full px-5 py-3 border-2 border-[#E8E8E8] rounded-xl focus:outline-none focus:border-[#111111] focus:ring-2 focus:ring-[#111111]/10 transition-all text-[#111111] placeholder:text-[#B0B0B0] resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-4 bg-gradient-to-r from-[#111111] to-[#3D3D3D] text-white font-bold rounded-xl hover:from-[#3D3D3D] hover:to-[#111111] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-lg"
                  >
                    <Heart className="w-5 h-5" fill="currentColor" />
                    {isSubmitting ? 'Sending Request...' : 'Send Request'}
                  </button>

                  <p className="text-xs text-center text-[#6B6B6B] mt-4">
                    We value your privacy and will never share your information without your consent.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-[#E8E8E8]">
              <h3 className="font-bold text-[#111111] mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#111111]" />
                What We Offer
              </h3>
              <ul className="text-sm text-[#6B6B6B] space-y-2">
                <li>✓ Meaningful volunteer opportunities</li>
                <li>✓ Flexible scheduling</li>
                <li>✓ Training and support</li>
                <li>✓ Community of passionate people</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 border border-[#E8E8E8]">
              <h3 className="font-bold text-[#111111] mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#111111]" />
                Get in Touch
              </h3>
              <p className="text-sm text-[#6B6B6B] mb-3">Have questions? Reach out to us:</p>
              <p className="text-sm font-medium text-[#111111]">Email: volunteers@maxo.org</p>
              <p className="text-sm font-medium text-[#111111]">Phone: +91 98765 43210</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
