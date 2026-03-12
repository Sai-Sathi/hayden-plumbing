'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Phone, MapPin, Clock, ArrowRight, ChevronDown, CheckCircle, AlertCircle } from 'lucide-react'
import { BUSINESS, cn } from '@/lib/utils'
import { FAQS } from '@/lib/data'
import type { Lead } from '@/types'

const ISSUE_TYPES = [
  'Emergency Plumbing',
  'Water Heater Repair',
  'Water Heater Replacement',
  'Leak Detection / Repair',
  'Drain Cleaning',
  'Fixture Installation',
  'Commercial Plumbing',
  'Pipe Repair',
  'Other',
]

interface FormState extends Omit<Lead, 'id' | 'createdAt' | 'status'> {}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  preferredDate: '',
  issueType: '',
  description: '',
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<FormState>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {}
    if (!form.name.trim()) newErrors.name = 'Your name is required.'
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required.'
    else if (!/^\(?\d{3}\)?[\s.\-]?\d{3}[\s.\-]?\d{4}$/.test(form.phone.replace(/\s/g, '')))
      newErrors.phone = 'Please enter a valid phone number.'
    if (!form.issueType) newErrors.issueType = 'Please select the type of issue.'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('loading')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Server error')
      setStatus('success')
      setForm(INITIAL_FORM)
    } catch {
      setStatus('error')
    }
  }

  const field = (
    id: keyof FormState,
    label: string,
    type = 'text',
    required = false,
    placeholder = '',
  ) => (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={form[id] as string}
        onChange={(e) => setForm({ ...form, [id]: e.target.value })}
        placeholder={placeholder}
        className={cn(
          'w-full px-4 py-3.5 rounded-xl border bg-background text-foreground placeholder:text-muted-foreground/60',
          'text-base focus:outline-none focus:ring-2 focus:ring-accent transition-all',
          errors[id] ? 'border-red-400 ring-1 ring-red-300' : 'border-border',
        )}
      />
      {errors[id] && (
        <p className="text-red-500 text-xs flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" /> {errors[id]}
        </p>
      )}
    </div>
  )

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient pt-36 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label text-accent mb-4">Get in Touch</p>
          <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-4">
            Request Plumbing Service
          </h1>
          <p className="text-white/70 text-lg">
            Call us or fill out the form — we respond fast and always give you a clear answer.
          </p>
        </div>
      </section>

      {/* Contact info strip */}
      <section className="bg-primary py-8 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          <a href={`tel:${BUSINESS.phoneRaw}`} className="flex items-center gap-4 group">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-accent group-hover:bg-white/20 transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-widest">Call Us</p>
              <p className="text-white font-display font-bold text-lg">{BUSINESS.phone}</p>
            </div>
          </a>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-accent">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-widest">Location</p>
              <p className="text-white font-medium text-sm">{BUSINESS.fullAddress}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-accent">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white/50 text-xs uppercase tracking-widest">Hours</p>
              <p className="text-white font-medium text-sm">Mon–Fri · 8 AM – 5 PM</p>
              <p className="text-accent text-xs">Emergency? Call anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form + info */}
      <section className="section bg-background">
        <div className="container-content max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="section-title text-2xl sm:text-3xl mb-8">Request Service</h2>

              {status === 'success' ? (
                <div className="card p-10 text-center">
                  <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                  <h3 className="font-display font-bold text-foreground text-xl mb-2">Request Received!</h3>
                  <p className="text-muted-foreground mb-6">
                    Thanks for reaching out! We&apos;ll contact you shortly. If it&apos;s urgent, call us directly at{' '}
                    <a href={`tel:${BUSINESS.phoneRaw}`} className="text-accent font-semibold">{BUSINESS.phone}</a>.
                  </p>
                  <button onClick={() => setStatus('idle')} className="btn-primary">
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="card p-8 flex flex-col gap-5">
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {field('name', 'Full Name', 'text', true, 'Jane Smith')}
                    {field('phone', 'Phone Number', 'tel', true, '(336) 555-0100')}
                  </div>
                  {/* Row 2 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {field('email', 'Email Address', 'email', false, 'jane@example.com')}
                    {field('city', 'City', 'text', false, 'Greensboro')}
                  </div>
                  {/* Row 3 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {field('address', 'Street Address', 'text', false, '123 Main St')}
                    {field('preferredDate', 'Preferred Date/Time', 'text', false, 'e.g., Thursday morning')}
                  </div>
                  {/* Issue type */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="issueType" className="text-sm font-medium text-foreground">
                      Type of Issue <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="issueType"
                        value={form.issueType}
                        onChange={(e) => setForm({ ...form, issueType: e.target.value })}
                        className={cn(
                          'w-full px-4 py-3.5 rounded-xl border bg-background text-foreground appearance-none',
                          'text-base focus:outline-none focus:ring-2 focus:ring-accent transition-all pr-10',
                          errors.issueType ? 'border-red-400' : 'border-border',
                          !form.issueType && 'text-muted-foreground/60',
                        )}
                      >
                        <option value="">Select issue type...</option>
                        {ISSUE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                    {errors.issueType && (
                      <p className="text-red-500 text-xs flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.issueType}
                      </p>
                    )}
                  </div>
                  {/* Description */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="description" className="text-sm font-medium text-foreground">
                      Describe the Problem
                    </label>
                    <textarea
                      id="description"
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Briefly describe what's happening — the more detail, the better we can prepare..."
                      className="w-full px-4 py-3.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground/60 text-base focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      Something went wrong. Please try again or call us at {BUSINESS.phone}.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? 'Sending...' : 'Request Service'}
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    Or call us directly at{' '}
                    <a href={`tel:${BUSINESS.phoneRaw}`} className="text-accent font-semibold">
                      {BUSINESS.phone}
                    </a>
                    {' '}— we answer fast.
                  </p>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Emergency box */}
              <div className="card p-7 border-accent/30 bg-accent/5">
                <h3 className="font-display font-bold text-foreground text-lg mb-2">🚨 Plumbing Emergency?</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Don&apos;t fill out a form — call us directly. We respond to urgent situations as fast as possible.
                </p>
                <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-accent w-full text-center ring-pulse">
                  <Phone className="w-4 h-4" />
                  Call {BUSINESS.phone}
                </a>
              </div>

              {/* What to expect */}
              <div className="card p-7">
                <h3 className="font-display font-bold text-foreground text-lg mb-5">What Happens Next</h3>
                <div className="flex flex-col gap-4">
                  {[
                    { step: '1', text: 'We receive your request and contact you within 1 business day (often same day).' },
                    { step: '2', text: 'We confirm your appointment and answer any quick questions.' },
                    { step: '3', text: 'Our technician arrives on time, diagnoses the issue, and gives you clear pricing.' },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-display font-bold shrink-0">
                        {item.step}
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed pt-0.5">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-section-gradient">
        <div className="container-content max-w-3xl">
          <div className="text-center mb-12">
            <p className="section-label mb-3">Common Questions</p>
            <h2 className="section-title text-3xl sm:text-4xl">FAQ</h2>
          </div>
          <div className="flex flex-col gap-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <h3 className="font-display font-semibold text-foreground">{faq.question}</h3>
                  <ChevronDown
                    className={cn('w-5 h-5 text-muted-foreground shrink-0 transition-transform', openFaq === i && 'rotate-180')}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
