import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Phone, ArrowRight, Star, Shield, Clock, Users,
  AlertTriangle, Flame, Droplets, Wrench, Waves, Building2,
  CheckCircle, MapPin, ThumbsUp,
} from 'lucide-react'
import { BUSINESS } from '@/lib/utils'
import { SERVICES, REVIEWS, SERVICE_AREAS } from '@/lib/data'
import { StaggerTestimonials } from '@/components/ui/stagger-testimonials'

export const metadata: Metadata = {
  title: 'Trusted Family Plumbers in Guilford County, NC',
  description:
    'Hayden & Sons Plumbing — fast, honest, and affordable plumbing in Colfax, Greensboro, and all of Guilford County. 5-star rated, family-owned since 2006. No upsells.',
}

const ICON_MAP: Record<string, React.ReactNode> = {
  AlertTriangle: <AlertTriangle className="w-6 h-6" />,
  Flame: <Flame className="w-6 h-6" />,
  Droplets: <Droplets className="w-6 h-6" />,
  Wrench: <Wrench className="w-6 h-6" />,
  Waves: <Waves className="w-6 h-6" />,
  Building2: <Building2 className="w-6 h-6" />,
}

const TRUST_ITEMS = [
  { icon: <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />, label: `${BUSINESS.rating} ★ Rating`, sub: `${BUSINESS.reviewCount}+ Reviews` },
  { icon: <Clock className="w-5 h-5 text-accent" />, label: 'Since 2006', sub: '50+ yrs combined exp.' },
  { icon: <Users className="w-5 h-5 text-accent" />, label: 'Family-Owned', sub: 'Local Guilford County' },
  { icon: <ThumbsUp className="w-5 h-5 text-accent" />, label: 'No Upselling', sub: 'Honest flat-rate pricing' },
  { icon: <Shield className="w-5 h-5 text-accent" />, label: 'Licensed & Insured', sub: BUSINESS.license },
]

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Call or Request Service',
    desc: 'Reach us by phone or submit a request online. We\'ll respond quickly, explain what we need from you, and get you on the schedule.',
  },
  {
    step: '02',
    title: 'Upfront Options & Transparent Pricing',
    desc: 'Before touching anything, we\'ll diagnose the problem, explain your options in plain language, and give you a clear price. No surprises.',
  },
  {
    step: '03',
    title: 'Fast, Clean, Professional Repair',
    desc: 'We get the job done right and leave your home as clean as we found it. Then we follow up to make sure everything\'s working perfectly.',
  },
]

export default function HomePage() {
  const featuredServices = SERVICES.filter((s) => s.featured)

  return (
    <>
      {/* ─── HERO ──────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient">
        {/* Background pattern overlay */}
        <div className="absolute inset-0 bg-water-pattern opacity-40" />
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-primary-300/10 blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32 pt-44">
          {/* Rating pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-8">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="text-white text-sm font-medium">
              5.0 · {BUSINESS.reviewCount}+ Five-Star Reviews
            </span>
          </div>

          <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] text-balance mb-6">
            Trusted Family Plumbers{' '}
            <span className="text-accent">in Guilford County</span>
          </h1>

          <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Fast, efficient, and affordable plumbing for homes and businesses.
            We tell you exactly what&apos;s wrong, what it costs, and we fix it right — no upselling, no runaround.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-accent text-base px-8 py-4 ring-pulse"
            >
              <Phone className="w-5 h-5" />
              Call {BUSINESS.phone}
            </a>
            <Link href="/contact" className="btn-ghost border border-white/30 text-white hover:bg-white/15 text-base px-8 py-4 rounded-xl">
              Request Service Online
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-white/40 text-sm">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse-soft" />
              Open today · Mon–Fri 8 AM – 5 PM · Emergency calls welcome
            </span>
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-white text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-white/40" />
        </div>
      </section>

      {/* ─── TRUST STRIP ───────────────────────────────────────────── */}
      <section className="bg-primary py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {TRUST_ITEMS.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="shrink-0">{item.icon}</div>
                <div>
                  <p className="text-white font-display font-semibold text-sm leading-none">{item.label}</p>
                  <p className="text-white/50 text-xs mt-1">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES GRID ─────────────────────────────────────────── */}
      <section className="section bg-background">
        <div className="container-content">
          <div className="text-center mb-14">
            <p className="section-label mb-3">What We Do</p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-4">
              Plumbing Services You Can Count On
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              From emergency calls to planned installations — residential and commercial —
              we handle it all across Guilford County.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.slug}`}
                className="card-hover group p-8 flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/8 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {ICON_MAP[service.icon]}
                </div>
                <h3 className="font-display font-bold text-foreground text-xl mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                  {service.shortDescription}
                </p>
                <div className="mt-6 flex items-center gap-2 text-accent font-medium text-sm">
                  Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services" className="btn-outline">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ──────────────────────────────────────────── */}
      <section className="section bg-section-gradient">
        <div className="container-content">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Simple Process</p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Getting your plumbing fixed shouldn&apos;t be complicated. Here&apos;s what to expect when you call Hayden &amp; Sons.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="relative">
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-border -translate-x-8 z-0" />
                )}
                <div className="relative z-10 text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary text-white font-display font-bold text-2xl mb-6 shadow-card">
                    {step.step}
                  </div>
                  <h3 className="font-display font-bold text-foreground text-xl mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ──────────────────────────────────────────── */}
      <section className="section bg-background">
        <div className="container-content">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Real Customers</p>
            <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-4">
              What Our Neighbors Say
            </h2>
            <div className="flex items-center justify-center gap-2 mt-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-muted-foreground font-medium">
                {BUSINESS.rating} average · {BUSINESS.reviewCount}+ reviews on Google, Yelp, Angi &amp; more
              </span>
            </div>
          </div>

          {/*
           * 21st.dev StaggerTestimonials component
           * Pass any Review[] array as `reviews` prop
           */}
          <StaggerTestimonials reviews={REVIEWS} />

          <div className="text-center mt-10">
            <Link href="/reviews" className="btn-primary">
              Read All Reviews <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SERVICE AREAS TEASER ──────────────────────────────────── */}
      <section className="section bg-primary/5">
        <div className="container-content">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1">
              <p className="section-label mb-3">Where We Work</p>
              <h2 className="section-title text-3xl sm:text-4xl lg:text-5xl mb-4">
                Serving Guilford County &amp; Beyond
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Based in Colfax, NC — right in the heart of Guilford County. We serve homeowners
                and businesses throughout the county and nearby areas.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {SERVICE_AREAS.slice(0, 8).map((area) => (
                  <Link
                    key={area.id}
                    href={`/service-areas#${area.slug}`}
                    className="flex items-center gap-2 text-sm text-foreground hover:text-accent transition-colors font-medium"
                  >
                    <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                    {area.city}
                  </Link>
                ))}
              </div>
              <Link href="/service-areas" className="btn-primary">
                View Full Service Area <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {/* Map placeholder */}
            <div className="flex-1 w-full aspect-[4/3] rounded-2xl bg-muted border border-border overflow-hidden flex items-center justify-center">
              {/*
               * 21st.dev / Google Maps embed placeholder
               * Replace with: <iframe src="https://maps.google.com/maps?q=705+Lakedale+Rd+Colfax+NC&output=embed" ... />
               * Or use a Maps component here
               */}
              <div className="text-center p-8 text-muted-foreground">
                <MapPin className="w-12 h-12 mx-auto mb-3 text-accent/40" />
                <p className="font-display font-semibold text-lg">Guilford County, NC</p>
                <p className="text-sm mt-1">Map powered by Google Maps</p>
                <p className="text-xs mt-4 text-muted-foreground/60">
                  {/* Embed: &lt;iframe src="https://maps.google.com/maps?q=705+Lakedale+Rd+Colfax+NC&output=embed" /&gt; */}
                  705 Lakedale Rd · Colfax, NC 27235
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT SNIPPET ─────────────────────────────────────────── */}
      <section className="section bg-background">
        <div className="container-content">
          <div className="card p-8 sm:p-12 flex flex-col lg:flex-row gap-10 items-center">
            <div className="flex-1">
              <p className="section-label mb-3">Our Story</p>
              <h2 className="section-title text-3xl sm:text-4xl mb-5">
                Family-Owned Since 2006, Serving Like It Matters
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Hayden &amp; Sons Plumbing is a family-owned and operated business in Guilford County, NC.
                We provide fast, efficient, and affordable solutions for any residential or commercial plumbing need.
                We treat people like family, and we do not upsell you on things you do not need.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                {[
                  '50+ years of combined commercial & residential experience',
                  'Licensed Plumbing Class I in North Carolina',
                  'A+ BBB Rating — honest work, every time',
                  'Clear explanations, respectful technicians',
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-primary">
                Meet the Family <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {/* Stats block */}
            <div className="grid grid-cols-2 gap-5 shrink-0">
              {[
                { num: '2006', label: 'Year Founded' },
                { num: '50+', label: 'Yrs Combined Exp.' },
                { num: `${BUSINESS.reviewCount}+`, label: 'Five-Star Reviews' },
                { num: 'A+', label: 'BBB Rating' },
              ].map((stat, i) => (
                <div key={i} className="bg-section-gradient border border-border rounded-2xl p-6 text-center">
                  <p className="font-display font-bold text-primary text-3xl sm:text-4xl">{stat.num}</p>
                  <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─────────────────────────────────────────────── */}
      <section className="bg-cta-gradient py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-white text-3xl sm:text-4xl lg:text-5xl mb-4 text-balance">
            Let Us Earn Your Business Today
          </h2>
          <p className="text-white/70 text-lg mb-10">
            No upsells. No runaround. Just honest plumbing done right — from a family that lives in your community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-accent ring-pulse text-base px-8 py-4">
              <Phone className="w-5 h-5" />
              {BUSINESS.phone}
            </a>
            <Link href="/contact" className="btn-ghost border border-white/30 text-white hover:bg-white/15 text-base px-8 py-4 rounded-xl">
              Request Service Online <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
