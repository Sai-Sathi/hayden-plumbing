'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Phone, ArrowRight, Star, ExternalLink } from 'lucide-react'
import { BUSINESS, cn } from '@/lib/utils'
import { REVIEWS } from '@/lib/data'
import type { ReviewTag } from '@/types'

const ALL_TAGS: ReviewTag[] = [
  'Water Heater',
  'Emergency',
  'Commercial',
  'Leak Repair',
  'Drain Cleaning',
  'Fixture Install',
  'General Repair',
]

const PLATFORMS = [
  { name: 'Google', color: '#4285F4' },
  { name: 'Yelp', color: '#D32323' },
  { name: 'Angi', color: '#FF6153' },
  { name: 'HomeAdvisor', color: '#F4A301' },
]

export default function ReviewsPage() {
  const [activeTag, setActiveTag] = useState<ReviewTag | null>(null)

  const filtered = activeTag
    ? REVIEWS.filter((r) => r.tags.includes(activeTag))
    : REVIEWS

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient pt-36 pb-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-label text-accent mb-4">What Customers Say</p>
          <h1 className="font-display font-bold text-white text-4xl sm:text-5xl lg:text-6xl mb-6">
            5-Star Rated Across Guilford County
          </h1>
          {/* Aggregate rating */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/10 border border-white/20 rounded-2xl px-8 py-5 backdrop-blur-sm">
            <div className="text-center">
              <p className="font-display font-bold text-white text-5xl">{BUSINESS.rating}</p>
              <div className="flex gap-1 justify-center mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
            <div className="w-px h-12 bg-white/20 hidden sm:block" />
            <div className="text-left">
              <p className="text-white font-display font-semibold text-xl">{BUSINESS.reviewCount}+ Reviews</p>
              <p className="text-white/60 text-sm mt-1">Across Google, Yelp, Angi & HomeAdvisor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Review platforms */}
      <section className="bg-primary py-6 px-4">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-6">
          {PLATFORMS.map((p) => (
            <div key={p.name} className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-white font-medium text-sm">{p.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Filter tags */}
      <section className="pt-14 pb-6 px-4 bg-background">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm text-muted-foreground mb-4 font-medium">Filter by service type:</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTag(null)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all border',
                !activeTag
                  ? 'bg-primary text-white border-primary'
                  : 'border-border text-muted-foreground hover:border-primary hover:text-primary',
              )}
            >
              All Reviews
            </button>
            {ALL_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all border',
                  activeTag === tag
                    ? 'bg-primary text-white border-primary'
                    : 'border-border text-muted-foreground hover:border-primary hover:text-primary',
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews grid */}
      <section className="section pt-8 bg-background">
        <div className="container-content max-w-5xl">
          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">No reviews match this filter.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filtered.map((review) => (
                <div key={review.id} className="card p-7 flex flex-col">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-5">
                    <img
                      src={review.imgSrc || `https://i.pravatar.cc/150?u=${review.id}`}
                      alt={review.author}
                      className="w-12 h-12 rounded-full object-cover shrink-0"
                    />
                    <div className="flex-1">
                      <p className="font-display font-bold text-foreground">{review.author}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">
                        {review.location} · {review.platform}
                      </p>
                      <div className="flex gap-0.5 mt-1">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <time className="text-xs text-muted-foreground/60 shrink-0">
                      {new Date(review.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </time>
                  </div>

                  <p className="text-foreground leading-relaxed text-sm flex-1 italic">
                    &ldquo;{review.content}&rdquo;
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {review.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cta-gradient py-20 px-4 mt-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-white text-3xl sm:text-4xl mb-3">
            Ready for 5-Star Service?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Join your neighbors who trust Hayden &amp; Sons for honest, reliable plumbing in Guilford County.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${BUSINESS.phoneRaw}`} className="btn-accent ring-pulse">
              <Phone className="w-4 h-4" />
              {BUSINESS.phone}
            </a>
            <Link href="/contact" className="btn-ghost border border-white/30 text-white hover:bg-white/10 rounded-xl px-7 py-3.5">
              Request Your Visit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
