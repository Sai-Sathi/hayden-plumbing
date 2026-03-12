import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone, ArrowRight, Shield, Award, Heart, Users, CheckCircle } from 'lucide-react'
import { BUSINESS } from '@/lib/utils'
import { TEAM_MEMBERS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'About Us — Family Plumbers in Guilford County, NC',
  description:
    'Learn about Hayden & Sons Plumbing — family-owned since 2006, licensed & insured, with 50+ years combined experience. We treat every customer like family.',
}

const MILESTONES = [
  { year: '2006', label: 'Founded in Colfax, NC', desc: 'Jeff Hayden started Hayden & Sons with a simple mission: honest plumbing, fair prices, no runaround.' },
  { year: '2010', label: '2nd Generation Joins', desc: 'Matt Hayden joins the team, bringing fresh energy and deepening the family\'s commitment to quality.' },
  { year: '2015', label: '50+ Combined Years of Experience', desc: 'The team\'s combined expertise in residential and commercial plumbing reaches 50+ years.' },
  { year: '2020+', label: '5-Star Community Reputation', desc: 'Consistent 5-star ratings across Google, Yelp, Angi, and HomeAdvisor — earned one job at a time.' },
  { year: 'Today', label: 'Still Family-Owned & Local', desc: 'Still based in Guilford County. Still doing things the right way. Still treating every customer like a neighbor.' },
]

const VALUES = [
  { icon: <Heart className="w-6 h-6" />, title: 'Family First', desc: 'We treat your home like it\'s our own. No cutting corners, no unnecessary work, no upselling.' },
  { icon: <Shield className="w-6 h-6" />, title: 'Licensed & Insured', desc: 'Fully licensed (Plumbing Class I – NC) and insured. You\'re protected, and so is our work.' },
  { icon: <Users className="w-6 h-6" />, title: 'Respect for You', desc: 'We explain everything in plain language, show up on time, and leave your space clean.' },
  { icon: <Award className="w-6 h-6" />, title: 'A+ Reputation', desc: 'A+ BBB rating and 5.0 stars across 69+ reviews. Our reputation is our most important asset.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient pt-36 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label text-accent mb-4">Our Story</p>
          <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-6">
            Guilford County&apos;s Family Plumber Since 2006
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            We&apos;re not a chain. We&apos;re your neighbors — a family that built a business on doing things right and treating people well.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section bg-background">
        <div className="container-content max-w-4xl">
          <div className="prose-like">
            <p className="section-label mb-4">Who We Are</p>
            <h2 className="section-title text-3xl sm:text-4xl mb-6">
              Honest Plumbing, Done by People Who Care
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-5">
              Hayden &amp; Sons Plumbing Inc is a family-owned and operated business right here in Guilford County, NC.
              We provide fast, efficient, and affordable solutions for any residential or commercial plumbing need that
              may arise — water heaters, leaks, repairs, drain cleaning, and more.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-5">
              We treat people like family. That means we won&apos;t upsell you on things you don&apos;t need.
              We&apos;ll explain what&apos;s wrong in plain English, give you clear options and pricing, and let you decide.
              Our technicians are respectful of your home, your time, and your budget.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              With over 50 years of combined commercial and residential experience, we&apos;re the trustworthy professionals
              you can count on. Please let us earn your business today.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-section-gradient">
        <div className="container-content">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Our Commitment</p>
            <h2 className="section-title text-3xl sm:text-4xl">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value, i) => (
              <div key={i} className="card p-7 text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-5">
                  {value.icon}
                </div>
                <h3 className="font-display font-bold text-foreground text-lg mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-background">
        <div className="container-content max-w-3xl">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Our Journey</p>
            <h2 className="section-title text-3xl sm:text-4xl">A Local Business, Built Over Time</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
            <div className="flex flex-col gap-10">
              {MILESTONES.map((m, i) => (
                <div key={i} className="flex gap-8 pl-20 relative">
                  <div className="absolute left-0 top-1 w-16 text-right">
                    <span className="font-display font-bold text-primary text-sm">{m.year}</span>
                  </div>
                  <div className="absolute left-[29px] top-2 w-3 h-3 rounded-full bg-accent border-2 border-white" />
                  <div>
                    <h3 className="font-display font-bold text-foreground text-lg mb-1">{m.label}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-section-gradient">
        <div className="container-content">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Meet the Family</p>
            <h2 className="section-title text-3xl sm:text-4xl">The People Behind the Work</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, i) => (
              <div key={i} className="card p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-display font-bold mx-auto mb-5">
                  {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <h3 className="font-display font-bold text-foreground text-xl">{member.name}</h3>
                <p className="text-accent font-semibold text-sm mt-1 mb-1">{member.title}</p>
                <p className="text-muted-foreground text-xs uppercase tracking-wider mb-4">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="section bg-background">
        <div className="container-content max-w-3xl">
          <div className="card p-10">
            <h2 className="section-title text-2xl sm:text-3xl mb-6 text-center">Licensed, Insured &amp; Trusted</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                `${BUSINESS.license} — State of North Carolina`,
                `BBB Rating: ${BUSINESS.bbb} (not formally accredited)`,
                'Fully insured for residential & commercial work',
                `${BUSINESS.rating}★ average across ${BUSINESS.reviewCount}+ verified reviews`,
                `In business since ${BUSINESS.yearFounded}`,
                '50+ years combined team experience',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cta-gradient py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-white text-3xl sm:text-4xl mb-4">
            Ready to Work with a Team You Can Trust?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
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
