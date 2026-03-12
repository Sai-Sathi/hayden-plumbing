'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Phone, Menu, X, ChevronDown, Droplets } from 'lucide-react'
import { cn, BUSINESS } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'Contact', href: '/contact' },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-[#0B172E]/95 backdrop-blur-md shadow-[0_2px_24px_rgba(0,0,0,0.35)]'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/20 border border-accent/40 group-hover:bg-accent/30 transition-colors">
              <Droplets className="w-5 h-5 text-accent" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-white text-base leading-none">
                Hayden &amp; Sons
              </span>
              <span className="text-accent text-[10px] font-medium tracking-widest uppercase">
                Plumbing Inc
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white/80 hover:text-white font-medium text-sm transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="text-right">
              <p className="text-accent text-[10px] font-semibold tracking-widest uppercase">
                Mon – Fri · 8am–5pm
              </p>
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="font-display font-bold text-white text-lg leading-tight hover:text-accent transition-colors"
              >
                {BUSINESS.phone}
              </a>
            </div>
            <Link
              href="/contact"
              className="btn-accent text-sm px-5 py-2.5 ring-pulse"
            >
              Request Service
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300 bg-[#0B172E]/98 backdrop-blur-md border-t border-white/10',
          isMobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <nav className="px-4 py-6 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              className="py-3 px-4 rounded-xl text-white/80 hover:text-white hover:bg-white/10 font-medium text-base transition-all"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              className="btn-accent text-center"
            >
              <Phone className="w-4 h-4" />
              Call {BUSINESS.phone}
            </a>
            <Link href="/contact" onClick={() => setIsMobileOpen(false)} className="btn-outline text-center border-white text-white hover:bg-white hover:text-primary">
              Request Service
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
