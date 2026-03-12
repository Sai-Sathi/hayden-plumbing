import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPhone(phone: string): string {
  return phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')
}

export const BUSINESS = {
  name: 'Hayden & Sons Plumbing Inc',
  shortName: 'Hayden & Sons',
  phone: '(336) 337-8027',
  phoneRaw: '+13363378027',
  address: '705 Lakedale Rd',
  city: 'Colfax',
  state: 'NC',
  zip: '27235',
  fullAddress: '705 Lakedale Rd, Colfax, NC 27235',
  email: 'info@haydenandsonspluming.com',
  hours: 'Mon–Fri: 8 AM – 5 PM',
  hoursShort: 'Open today · Closes 5 PM',
  rating: 5.0,
  reviewCount: 69,
  yearFounded: 2006,
  license: 'Plumbing Class I – NC',
  bbb: 'A+',
  lat: 36.0641,
  lng: -79.9503,
} as const
