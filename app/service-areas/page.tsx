import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone, ArrowRight, MapPin, CheckCircle } from 'lucide-react'
import { BUSINESS } from '@/lib/utils'
import { SERVICE_AREAS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Service Areas — Plumbers in Guilford County, NC',
  description:
    'Hayden & Sons serves all of Guilford County, NC including Greensboro, High Point, Colfax, Summerfield, Oak Ridge, and more. Fast local plumbing you can trust.',
}

export default function ServiceAreasPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient pt-36 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label text-accent mb-4">Where We Serve</p>
          <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-6">
            Plumbers in Guilford County, NC &amp; Surrounding Areas
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Based in Colfax, NC — we serve homeowners and businesses throughout Guilford County.
            Fast response, local knowledge, honest pricing.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="section bg-background">
        <div className="container-content max-w-4xl">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="flex-1">
              <p className="section-label mb-3">Our Coverage</p>
              <h2 className="section-title text-3xl sm:text-4xl mb-5">
                Your Local Guilford County Plumber
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Hayden &amp; Sons Plumbing Inc is based at 705 Lakedale Rd in Colfax, NC — right in the heart of
                Guilford County. We provide fast, responsive plumbing service for all Guilford County communities
                and nearby areas.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                When you call us, you&apos;re calling a local family business that knows the area, knows the homes,
                and knows how to get the job done right without wasting your time or money.
              </p>
              <div className="flex flex-col gap-3">
                {['Residential homes and apartments', 'Commercial properties and businesses', 'Multi-unit residential buildings', 'Restaurants and food service facilities'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Map placeholder */}
            <div className="w-full lg:w-80 shrink-0 aspect-square rounded-2xl bg-muted border border-border flex items-center justify-center">
              {/*
               * 21st.dev / Google Maps embed
               * <iframe
               *   src="https://maps.google.com/maps?q=Guilford+County+NC&output=embed&z=10"
               *   width="100%" height="100%" style={{border:0}} loading="lazy"
               * />
               */}
              <div className="text-center p-6 text-muted-foreground">
                <MapPin className="w-10 h-10 mx-auto mb-3 text-accent/50" />
                <p className="font-display font-semibold">Guilford County, NC</p>
                <p className="text-sm text-muted-foreground/70 mt-2">Google Maps embed goes here</p>
                <p className="text-xs text-muted-foreground/50 mt-3">{BUSINESS.fullAddress}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service area cards */}
      <section className="section bg-section-gradient">
        <div className="container-content">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Communities We Serve</p>
            <h2 className="section-title text-3xl sm:text-4xl">Plumbing Service Near You</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {SERVICE_AREAS.map((area) => (
              <div key={area.id} id={area.slug} className="card-hover p-7">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-display font-bold text-foreground text-lg">
                      {area.city}, {area.state}
                    </h3>
                    <p className="text-muted-foreground text-xs mt-0.5">{area.county} County</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {area.description}
                </p>
                <Link href="/contact" className="text-accent font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Request Service <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local SEO content blocks */}
      <section className="section bg-background">
        <div className="container-content max-w-4xl">
          <div className="space-y-12">
            <div>
              <h2 className="section-title text-2xl sm:text-3xl mb-4">
                Plumber in Greensboro, NC
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Greensboro is the largest city in Guilford County and a core part of our service area. Whether
                you need a water heater replaced in a Greensboro home, drain cleaning in an apartment complex,
                or commercial plumbing for a Greensboro business — Hayden &amp; Sons responds quickly and prices fairly.
                Search &quot;plumber in Greensboro NC&quot; and you&apos;ll find our 5-star reviews. We&apos;re proud to serve this community.
              </p>
            </div>
            <div>
              <h2 className="section-title text-2xl sm:text-3xl mb-4">
                Plumber in High Point, NC
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                High Point homeowners and businesses trust Hayden &amp; Sons for honest, reliable plumbing. From
                fixture installations to emergency pipe repairs, we bring the same no-upsell, family-first approach
                to every job in High Point, NC. We know the area and we&apos;re ready to help.
              </p>
            </div>
            <div>
              <h2 className="section-title text-2xl sm:text-3xl mb-4">
                Emergency Plumber in Guilford County
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Plumbing emergencies happen when you least expect them. When you need an emergency plumber in Guilford
                County, NC — call Hayden &amp; Sons first. We respond fast, explain what&apos;s happening, and get your
                home or business back to normal as quickly as possible. Call us at {BUSINESS.phone}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cta-gradient py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-white text-3xl sm:text-4xl mb-4">
            Not Sure If We Serve Your Area?
          </h2>
          <p className="text-white/70 mb-8">Just call us — if we can get to you, we will.</p>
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
