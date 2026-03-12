import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone, ArrowRight, AlertTriangle, Flame, Droplets, Wrench, Waves, Building2, CheckCircle } from 'lucide-react'
import { BUSINESS } from '@/lib/utils'
import { SERVICES } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Plumbing Services in Guilford County, NC',
  description:
    'Full-service plumbing for homes and businesses in Guilford County, NC. Emergency plumbing, water heater repair, leak detection, drain cleaning, and more. No upsells.',
}

const ICON_MAP: Record<string, React.ReactNode> = {
  AlertTriangle: <AlertTriangle className="w-8 h-8" />,
  Flame: <Flame className="w-8 h-8" />,
  Droplets: <Droplets className="w-8 h-8" />,
  Wrench: <Wrench className="w-8 h-8" />,
  Waves: <Waves className="w-8 h-8" />,
  Building2: <Building2 className="w-8 h-8" />,
}

export default function ServicesPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-hero-gradient pt-36 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label text-accent mb-4">What We Offer</p>
          <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-6">
            Plumbing Services Built Around You
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Residential or commercial, routine or urgent — Hayden &amp; Sons handles it with the same honest,
            no-upsell approach we&apos;ve used since 2006.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="section bg-background">
        <div className="container-content">
          <div className="flex flex-col gap-16">
            {SERVICES.map((service, i) => (
              <div
                key={service.id}
                id={service.slug}
                className={`flex flex-col lg:flex-row gap-10 items-start ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Icon block */}
                <div className="shrink-0 w-full lg:w-72 xl:w-80">
                  <div className="card p-8 text-center">
                    <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6">
                      {ICON_MAP[service.icon]}
                    </div>
                    <h2 className="font-display font-bold text-foreground text-2xl mb-2">{service.title}</h2>
                    <span className="inline-block px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium uppercase tracking-wider">
                      {service.category === 'water-heater' ? 'Water Heater' : service.category}
                    </span>
                    <div className="mt-6 flex flex-col gap-3">
                      <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-primary w-full">
                        <Phone className="w-4 h-4" />
                        Call Now
                      </a>
                      <Link href="/contact" className="btn-outline w-full">
                        Request Service
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    {service.fullDescription}
                  </p>
                  <h3 className="font-display font-semibold text-foreground text-lg mb-4">
                    Common Issues We Fix
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.issues.map((issue) => (
                      <li key={issue} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                        <span className="text-foreground">{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cta-gradient py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-white text-3xl sm:text-4xl mb-4">
            Not Sure What You Need?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Give us a call. We&apos;ll help you figure out exactly what the problem is — no diagnostic fee, no pressure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-accent ring-pulse">
              <Phone className="w-4 h-4" />
              {BUSINESS.phone}
            </a>
            <Link href="/contact" className="btn-ghost border border-white/30 text-white hover:bg-white/10 rounded-xl px-7 py-3.5">
              Request Service <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
