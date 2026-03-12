'use client'

import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Review } from '@/types'

const SQRT_5000 = Math.sqrt(5000)

interface TestimonialCardProps {
  position: number
  review: Review & { tempId: number | string }
  handleMove: (steps: number) => void
  cardSize: number
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  position,
  review,
  handleMove,
  cardSize,
}) => {
  const isCenter = position === 0

  return (
    <div
      onClick={() => handleMove(position)}
      className={cn(
        'absolute left-1/2 top-1/2 cursor-pointer border-2 p-8 transition-all duration-500 ease-in-out',
        isCenter
          ? 'z-10 bg-primary text-white border-primary'
          : 'z-0 bg-card text-card-foreground border-border hover:border-accent/50',
      )}
      style={{
        width: cardSize,
        height: cardSize,
        clipPath: `polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)`,
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.5) * position}px)
          translateY(${isCenter ? -65 : position % 2 ? 15 : -15}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter
          ? '0px 8px 0px 4px rgba(27,58,107,0.2)'
          : '0px 0px 0px 0px transparent',
      }}
    >
      <span
        className="absolute block origin-top-right rotate-45 bg-border"
        style={{ right: -2, top: 48, width: SQRT_5000, height: 2 }}
      />
      <img
        src={review.imgSrc || `https://i.pravatar.cc/150?u=${review.id}`}
        alt={review.author}
        className="mb-4 h-14 w-12 bg-muted object-cover object-top"
        style={{ boxShadow: isCenter ? '3px 3px 0px rgba(255,255,255,0.2)' : '3px 3px 0px rgba(0,0,0,0.1)' }}
      />
      {/* Star rating */}
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={cn('text-sm', isCenter ? 'text-yellow-300' : 'text-yellow-400')}>
            ★
          </span>
        ))}
      </div>
      <h3
        className={cn(
          'text-sm sm:text-base font-medium leading-relaxed line-clamp-4',
          isCenter ? 'text-white' : 'text-foreground',
        )}
      >
        &ldquo;{review.content}&rdquo;
      </h3>
      <div className="absolute bottom-8 left-8 right-8">
        <p className={cn('text-sm font-semibold', isCenter ? 'text-white' : 'text-foreground')}>
          {review.author}
        </p>
        {review.location && (
          <p className={cn('text-xs mt-0.5', isCenter ? 'text-white/60' : 'text-muted-foreground')}>
            {review.location} · {review.platform}
          </p>
        )}
      </div>
    </div>
  )
}

interface StaggerTestimonialsProps {
  reviews: Review[]
}

/**
 * StaggerTestimonials — 21st.dev stagger carousel adapted for Hayden & Sons.
 * Drop in reviews data and it handles the rest.
 */
export const StaggerTestimonials: React.FC<StaggerTestimonialsProps> = ({ reviews }) => {
  const [cardSize, setCardSize] = useState(365)
  const [list, setList] = useState(
    reviews.map((r, i) => ({ ...r, tempId: i })),
  )

  const handleMove = (steps: number) => {
    const newList = [...list]
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift()
        if (!item) return
        newList.push({ ...item, tempId: Math.random() })
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop()
        if (!item) return
        newList.unshift({ ...item, tempId: Math.random() })
      }
    }
    setList(newList)
  }

  useEffect(() => {
    const update = () => {
      const { matches } = window.matchMedia('(min-width: 640px)')
      setCardSize(matches ? 365 : 290)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <div className="relative w-full overflow-hidden bg-muted/30 rounded-2xl" style={{ height: 600 }}>
      {list.map((review, index) => {
        const position =
          list.length % 2
            ? index - (list.length + 1) / 2
            : index - list.length / 2
        return (
          <TestimonialCard
            key={review.tempId}
            review={review}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        )
      })}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          onClick={() => handleMove(-1)}
          className="flex h-14 w-14 items-center justify-center text-2xl bg-white border-2 border-border hover:bg-primary hover:text-white hover:border-primary transition-colors rounded-none"
          aria-label="Previous testimonial"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={() => handleMove(1)}
          className="flex h-14 w-14 items-center justify-center text-2xl bg-white border-2 border-border hover:bg-primary hover:text-white hover:border-primary transition-colors rounded-none"
          aria-label="Next testimonial"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  )
}
