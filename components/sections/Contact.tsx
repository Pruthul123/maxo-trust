'use client'

import { useEffect, useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle, Clock } from 'lucide-react'

const INFO = [
  { icon: MapPin,  label: 'Address', content: 'Office No.1215, Maple Trade Centre,\nSal Hospital Rd, nr. Surdhara Circle,\nThaltej, Ahmedabad, Gujarat 380052' },
  { icon: Phone,   label: 'Phone',   content: '9723099003 / 9227001016', isPhone: true },
  { icon: Mail,    label: 'Email',   content: 'maxofoundation@gmail.com' },
  { icon: Clock,   label: 'Open Hours', content: 'Mon – Sat: 10:00 am – 6:00 pm' },
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [activeField, setActiveField] = useState<string | null>(null)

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
      { threshold: 0.12 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 lg:py-32 border-t border-[#E8E8E8] overflow-hidden"
      style={{ backgroundColor: '#F0EFEB', backgroundImage: 'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="max-w-xl mb-14">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.18em] text-[#6B6B6B] mb-3">
            Contact Us
          </p>
          <h2
            className="reveal reveal-delay-1 text-4xl lg:text-5xl font-extrabold text-[#111111] leading-tight tracking-tight text-balance"
            style={{ fontFamily: 'var(--font-plus-jakarta)' }}
          >
            Get in Touch
          </h2>
          <p className="reveal reveal-delay-2 text-[#6B6B6B] mt-4 text-base leading-relaxed">
            Whether you want to donate, volunteer, partner, or just learn more — we would love to hear from you.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">

          {/* Contact info card — slides in from left */}
          <div className="reveal-left lg:w-80 xl:w-96 shrink-0">
            <div className="bg-[#111111] rounded-3xl p-8 h-full flex flex-col gap-7 relative overflow-hidden">
              {/* Animated background orb */}
              <div
                className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-white/[0.03] animate-morph pointer-events-none"
                aria-hidden="true"
              />
              <h3
                className="relative text-lg font-bold text-white"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}
              >
                Contact Information
              </h3>

              {INFO.map((item, i) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex gap-4 group"
                    style={{
                      opacity: 0,
                      transform: 'translateX(-20px)',
                      transition: 'opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1)',
                    }}
                    ref={(el) => {
                      if (!el) return
                      const io = new IntersectionObserver(([entry]) => {
                        if (entry.isIntersecting) {
                          setTimeout(() => {
                            el.style.opacity = '1'
                            el.style.transform = 'translateX(0)'
                          }, 200 + i * 100)
                          io.disconnect()
                        }
                      }, { threshold: 0.5 })
                      io.observe(el)
                    }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
                      <Icon className="w-4 h-4 text-white/70" />
                    </div>
                    <div>
                      <p className="text-xs text-white/40 font-medium uppercase tracking-wider mb-1">{item.label}</p>
                      {item.isPhone ? (
                        <p className="text-sm text-white font-medium">
                          <a href="tel:9723099003" className="hover:text-white/70 transition-colors">9723099003</a>
                          {' '}/{' '}
                          <a href="tel:9227001016" className="hover:text-white/70 transition-colors">9227001016</a>
                        </p>
                      ) : (
                        <p className="text-sm text-white leading-snug whitespace-pre-line">{item.content}</p>
                      )}
                    </div>
                  </div>
                )
              })}

              <div className="mt-auto pt-6 border-t border-white/10">
                <p className="text-xs text-white/40 leading-relaxed">
                  <span className="text-white/60 font-medium">Registered NGO</span>
                  <br />
                  Ahmedabad, Gujarat — Est. 2026
                </p>
              </div>
            </div>
          </div>

          {/* Form — slides in from right */}
          <div className="reveal-right reveal-delay-1 flex-1">
            {submitted ? (
              <div
                className="h-full bg-white rounded-3xl border border-[#E8E8E8] p-10 flex flex-col items-center justify-center text-center gap-4 min-h-[400px]"
                style={{ animation: 'scaleUp 0.4s cubic-bezier(0.22,1,0.36,1)' }}
              >
                <div
                  className="w-16 h-16 rounded-full bg-[#F3F3F3] flex items-center justify-center"
                  style={{ animation: 'bounceIn 0.6s cubic-bezier(0.22,1,0.36,1)' }}
                >
                  <CheckCircle className="w-8 h-8 text-[#111111]" />
                </div>
                <h3
                  className="text-2xl font-bold text-[#111111]"
                  style={{ fontFamily: 'var(--font-plus-jakarta)', animation: 'fadeUp 0.5s 0.2s cubic-bezier(0.22,1,0.36,1) both' }}
                >
                  Message Received!
                </h3>
                <p
                  className="text-[#6B6B6B] text-base max-w-sm"
                  style={{ animation: 'fadeUp 0.5s 0.3s cubic-bezier(0.22,1,0.36,1) both' }}
                >
                  Thank you for reaching out. Our team will get back to you within 24–48 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }) }}
                  className="mt-2 text-sm font-semibold text-[#111111] draw-underline hover:opacity-70 transition-opacity"
                  style={{ animation: 'fadeUp 0.5s 0.4s cubic-bezier(0.22,1,0.36,1) both' }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-[#E8E8E8] p-8 lg:p-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { id: 'name',    label: 'Full Name',       type: 'text',  placeholder: 'Your full name',       span: '' },
                    { id: 'email',   label: 'Email Address',   type: 'email', placeholder: 'you@example.com',       span: '' },
                    { id: 'phone',   label: 'Phone Number',    type: 'tel',   placeholder: '+91 00000 00000',        span: 'sm:col-span-2' },
                  ].map((field, i) => (
                    <div
                      key={field.id}
                      className={field.span}
                      style={{
                        opacity: 0,
                        transform: 'translateY(16px)',
                        transition: 'opacity 0.45s cubic-bezier(0.22,1,0.36,1), transform 0.45s cubic-bezier(0.22,1,0.36,1)',
                      }}
                      ref={(el) => {
                        if (!el) return
                        const io = new IntersectionObserver(([entry]) => {
                          if (entry.isIntersecting) {
                            setTimeout(() => {
                              el.style.opacity = '1'
                              el.style.transform = 'translateY(0)'
                            }, i * 80)
                            io.disconnect()
                          }
                        }, { threshold: 0.5 })
                        io.observe(el)
                      }}
                    >
                      <label className="block text-xs font-semibold text-[#111111] mb-1.5 uppercase tracking-wider">{field.label}</label>
                      <input
                        type={field.type}
                        required={field.id !== 'phone'}
                        value={form[field.id as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                        onFocus={() => setActiveField(field.id)}
                        onBlur={() => setActiveField(null)}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 rounded-xl border text-sm text-[#111111] placeholder-[#6B6B6B]/50 focus:outline-none transition-all duration-300 bg-[#FAFAFA]"
                        style={{
                          borderColor: activeField === field.id ? '#111111' : '#E8E8E8',
                          boxShadow: activeField === field.id ? '0 0 0 3px rgba(17,17,17,0.08)' : 'none',
                        }}
                      />
                    </div>
                  ))}
                  <div
                    className="sm:col-span-2"
                    style={{
                      opacity: 0,
                      transform: 'translateY(16px)',
                      transition: 'opacity 0.45s 0.24s cubic-bezier(0.22,1,0.36,1), transform 0.45s 0.24s cubic-bezier(0.22,1,0.36,1)',
                    }}
                    ref={(el) => {
                      if (!el) return
                      const io = new IntersectionObserver(([entry]) => {
                        if (entry.isIntersecting) {
                          el.style.opacity = '1'
                          el.style.transform = 'translateY(0)'
                          io.disconnect()
                        }
                      }, { threshold: 0.5 })
                      io.observe(el)
                    }}
                  >
                    <label className="block text-xs font-semibold text-[#111111] mb-1.5 uppercase tracking-wider">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onFocus={() => setActiveField('message')}
                      onBlur={() => setActiveField(null)}
                      placeholder="Tell us how you would like to help or what you would like to know..."
                      className="w-full px-4 py-3 rounded-xl border text-sm text-[#111111] placeholder-[#6B6B6B]/50 focus:outline-none transition-all duration-300 bg-[#FAFAFA] resize-none"
                      style={{
                        borderColor: activeField === 'message' ? '#111111' : '#E8E8E8',
                        boxShadow: activeField === 'message' ? '0 0 0 3px rgba(17,17,17,0.08)' : 'none',
                      }}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn-magnetic mt-6 inline-flex items-center gap-2 px-8 py-4 bg-[#111111] text-white font-semibold rounded-xl hover:bg-[#3D3D3D] transition-colors duration-200 shadow-sm group"
                >
                  Send Message
                  <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
