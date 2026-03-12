import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { MobileCTA } from '@/components/MobileCTA'
import { BUSINESS } from '@/lib/utils'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.haydenandsonspluming.com'),
  title: {
    default: 'Hayden & Sons Plumbing Inc | Trusted Family Plumbers in Guilford County, NC',
    template: '%s | Hayden & Sons Plumbing Inc',
  },
  description:
    'Family-owned plumbing company in Colfax, NC serving Guilford County since 2006. 5-star rated, licensed & insured. Fast, honest, affordable plumbing — no upsells.',
  keywords: [
    'plumber Guilford County NC',
    'plumbing Colfax NC',
    'Greensboro plumber',
    'High Point plumbing',
    'water heater repair Guilford County',
    'emergency plumber NC',
    'family plumbing company NC',
    'licensed plumber North Carolina',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.haydenandsonspluming.com',
    siteName: 'Hayden & Sons Plumbing Inc',
    title: 'Hayden & Sons Plumbing Inc | Trusted Family Plumbers in Guilford County, NC',
    description:
      'Fast, honest, and affordable plumbing for homes and businesses in Guilford County, NC. 5-star rated, family-owned since 2006.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hayden & Sons Plumbing Inc',
    description: 'Family-owned plumbing in Guilford County, NC. 5 stars, honest pricing, no upsells.',
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://www.haydenandsonspluming.com',
  name: BUSINESS.name,
  image: 'https://www.haydenandsonspluming.com/og-image.jpg',
  description:
    'Family-owned plumbing company in Colfax, NC serving Guilford County since 2006.',
  url: 'https://www.haydenandsonspluming.com',
  telephone: BUSINESS.phoneRaw,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BUSINESS.address,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.zip,
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: BUSINESS.lat,
    longitude: BUSINESS.lng,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: BUSINESS.rating,
    reviewCount: BUSINESS.reviewCount,
    bestRating: 5,
  },
  priceRange: '$$',
  areaServed: 'Guilford County, NC',
  hasCredential: BUSINESS.license,
  foundingDate: String(BUSINESS.yearFounded),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        {/* Sticky mobile call-to-action bar */}
        <MobileCTA />
        {/* 21st.dev chat widget placeholder */}
        {/* <ChatWidget phoneNumber={BUSINESS.phoneRaw} /> */}
      </body>
    </html>
  )
}
