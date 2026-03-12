// ─── Core Domain Types ────────────────────────────────────────────────────────

export interface Service {
  id: string
  slug: string
  title: string
  shortDescription: string
  fullDescription: string
  icon: string
  issues: string[]
  category: 'residential' | 'commercial' | 'water-heater' | 'emergency'
  featured: boolean
}

export interface Review {
  id: string
  author: string
  location?: string
  rating: number
  content: string
  date: string
  platform: 'Google' | 'Yelp' | 'HomeAdvisor' | 'Angi'
  tags: ReviewTag[]
  imgSrc?: string
}

export type ReviewTag =
  | 'Water Heater'
  | 'Emergency'
  | 'Commercial'
  | 'Leak Repair'
  | 'Drain Cleaning'
  | 'Fixture Install'
  | 'General Repair'

export interface ServiceArea {
  id: string
  city: string
  county: string
  state: string
  slug: string
  description: string
  zipCodes?: string[]
}

export interface TeamMember {
  name: string
  title: string
  role: string
  bio: string
}

export interface Lead {
  id?: number
  name: string
  phone: string
  email?: string
  address?: string
  city?: string
  preferredDate?: string
  issueType: string
  description?: string
  createdAt?: Date
  status?: 'new' | 'contacted' | 'resolved'
}

export interface FAQ {
  question: string
  answer: string
}

// ─── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

// ─── SEO ──────────────────────────────────────────────────────────────────────

export interface PageSEO {
  title: string
  description: string
  keywords?: string[]
  ogImage?: string
}
