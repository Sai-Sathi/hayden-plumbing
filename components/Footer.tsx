import Link from 'next/link'
import { Phone, MapPin, Clock, Droplets, Star, Shield, Award } from 'lucide-react'
import { BUSINESS } from '@/lib/utils'

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About Us', href: '/about' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'Request Service', href: '/contact' },
]

const SERVICE_LINKS = [
  { label: 'Emergency Plumbing', href: '/services#emergency-plumbing' },
  { label: 'Water Heater Services', href: '/services#water-heaters' },
  { label: 'Leak Detection & Repair', href: '/services#leak-detection' },
  { label: 'Fixture Installation', href: '/services#fixture-installation' },
  { label: 'Drain Cleaning', href: '/services#drain-cleaning' },
  { label: 'Commercial Plumbing', href: '/services#commercial-plumbing' },
]

export function Footer() {
  return (
    <footer className="bg-[#060C17] text-white/80">
      {/* Pre-footer CTA band */}
      <div className="bg-cta-gradient py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <p className="font-display font-bold text-white text-2xl sm:text-3xl">
              Ready for 5-Star Plumbing Service?
            </p>
            <p className="text-white/80 mt-1">
              Call us or request service online — we respond fast.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-accent ring-pulse">
              <Phone className="w-4 h-4" />
              {BUSINESS.phone}
            </a>
            <Link href="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-primary">
              Request Service
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/20 border border-accent/40">
                <Droplets className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base leading-none">Hayden &amp; Sons</p>
                <p className="text-accent text-[10px] tracking-widest uppercase">Plumbing Inc</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-white/60">
              Family-owned and operated in Guilford County, NC since 2006. We treat you like family and do not upsell you on things you do not need.
            </p>
            {/* Trust badges */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs">
                <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                <span className="text-white/60">5.0 Rating · {BUSINESS.reviewCount}+ Reviews</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Shield className="w-3.5 h-3.5 text-accent" />
                <span className="text-white/60">{BUSINESS.license}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Award className="w-3.5 h-3.5 text-accent" />
                <span className="text-white/60">BBB Rating: {BUSINESS.bbb}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white text-sm tracking-widest uppercase mb-5">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-white text-sm tracking-widest uppercase mb-5">
              Our Services
            </h3>
            <ul className="flex flex-col gap-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / NAP */}
          <div>
            <h3 className="font-display font-semibold text-white text-sm tracking-widest uppercase mb-5">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest mb-0.5">Phone</p>
                  <a href={`tel:${BUSINESS.phoneRaw}`} className="text-sm text-white hover:text-accent transition-colors font-medium">
                    {BUSINESS.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest mb-0.5">Address</p>
                  <address className="text-sm text-white/60 not-italic">
                    {BUSINESS.address}<br />
                    {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
                  </address>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest mb-0.5">Hours</p>
                  <p className="text-sm text-white/60">Mon – Fri: 8:00 AM – 5:00 PM</p>
                  <p className="text-xs text-accent mt-0.5">Emergency? Call anytime.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            {BUSINESS.license} · Serving Guilford County, NC &amp; Surrounding Areas
          </p>
        </div>
      </div>
    </footer>
  )
}
