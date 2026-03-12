'use client'

import Link from 'next/link'
import { Phone, CalendarCheck } from 'lucide-react'
import { BUSINESS } from '@/lib/utils'

export function MobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#0B172E]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 flex gap-3">
      <a
        href={`tel:${BUSINESS.phoneRaw}`}
        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-white font-display font-semibold text-sm ring-pulse"
      >
        <Phone className="w-4 h-4" />
        Call Now
      </a>
      <Link
        href="/contact"
        className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-white/20 text-white font-display font-semibold text-sm hover:bg-white/10 transition-colors"
      >
        <CalendarCheck className="w-4 h-4" />
        Request Service
      </Link>
    </div>
  )
}
