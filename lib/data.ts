import type { Service, Review, ServiceArea, TeamMember, FAQ } from '@/types'

// ─── Services ─────────────────────────────────────────────────────────────────

export const SERVICES: Service[] = [
  {
    id: '1',
    slug: 'emergency-plumbing',
    title: 'Emergency Plumbing',
    shortDescription: 'Burst pipes, sewage backups, no water? We respond fast to protect your home or business.',
    fullDescription: 'Plumbing emergencies don\'t wait for business hours. Our team responds quickly to burst pipes, sudden leaks, sewage backups, and any urgent plumbing situation threatening your property. We diagnose the problem fast and give you clear options before touching a thing.',
    icon: 'AlertTriangle',
    issues: ['Burst or frozen pipes', 'Sewage backups', 'No hot water', 'Flooding from plumbing failures', 'Broken shut-off valves'],
    category: 'emergency',
    featured: true,
  },
  {
    id: '2',
    slug: 'water-heaters',
    title: 'Water Heater Services',
    shortDescription: 'Repair, replacement, or new installation — tank and tankless — done right the first time.',
    fullDescription: 'From repairing your existing water heater to full replacement or a new tankless upgrade, we handle all major brands and types. We\'ll walk you through your options honestly — no pushing you toward the most expensive solution if a simpler fix will do the job.',
    icon: 'Flame',
    issues: ['No hot water', 'Rusty or discolored water', 'Strange noises from the tank', 'Leaking water heater', 'Pilot light issues', 'Tankless system installation'],
    category: 'water-heater',
    featured: true,
  },
  {
    id: '3',
    slug: 'leak-detection',
    title: 'Leak Detection & Pipe Repair',
    shortDescription: 'Hidden leaks waste water and damage your property. We find them fast and fix them right.',
    fullDescription: 'A slow leak behind a wall or under a slab can cause thousands in damage before you notice. We use proven leak detection methods to pinpoint problems quickly and explain exactly what needs to be done — and why — before we start any work.',
    icon: 'Droplets',
    issues: ['High unexplained water bills', 'Damp walls or ceilings', 'Low water pressure', 'Slab leaks', 'Corroded or aging pipes', 'Pinhole leaks'],
    category: 'residential',
    featured: true,
  },
  {
    id: '4',
    slug: 'fixture-installation',
    title: 'Fixture Installation & Upgrades',
    shortDescription: 'New sinks, faucets, toilets, and more — installed professionally and built to last.',
    fullDescription: 'Whether you\'re renovating a bathroom, upgrading a kitchen sink, or replacing a running toilet, we handle fixture installation with care and precision. We\'ll make sure everything works perfectly and leave the job site clean.',
    icon: 'Wrench',
    issues: ['Dripping faucets', 'Running toilets', 'New sink installation', 'Shower/tub fixture replacement', 'Garbage disposal install', 'Outdoor hose bib replacement'],
    category: 'residential',
    featured: true,
  },
  {
    id: '5',
    slug: 'drain-cleaning',
    title: 'Drain Cleaning & Clog Removal',
    shortDescription: 'Slow or backed-up drains cleaned thoroughly — not just temporarily cleared.',
    fullDescription: 'Store-bought drain cleaners are hard on pipes and rarely solve the real problem. We use professional equipment to clear clogs completely — kitchen drains, bathroom drains, main line clogs, and everything in between — and can inspect your drains to catch issues before they become emergencies.',
    icon: 'Waves',
    issues: ['Slow-draining sinks or tubs', 'Recurring clogs', 'Main sewer line blockages', 'Drain odors', 'Multiple clogged drains at once', 'Tree root intrusion'],
    category: 'residential',
    featured: false,
  },
  {
    id: '6',
    slug: 'commercial-plumbing',
    title: 'Commercial Plumbing',
    shortDescription: 'Reliable commercial plumbing services for businesses, offices, and multi-unit properties.',
    fullDescription: 'Downtime costs money. We provide reliable commercial plumbing for restaurants, office buildings, retail spaces, and multi-unit properties across Guilford County. With 50+ years of combined experience in both commercial and residential work, we understand the demands of commercial systems.',
    icon: 'Building2',
    issues: ['Commercial water heater service', 'Restroom fixture repair and install', 'Grease trap service', 'Backflow prevention', 'Water line replacement', 'Tenant buildout plumbing'],
    category: 'commercial',
    featured: true,
  },
]

// ─── Reviews ──────────────────────────────────────────────────────────────────

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Michael T.',
    location: 'Greensboro, NC',
    rating: 5,
    content: 'Called on a Monday morning with a burst pipe emergency. They were at my house within two hours, explained exactly what happened and what it would cost to fix, and had everything back to normal by noon. Incredibly professional — I\'d recommend them to anyone in the area.',
    date: '2024-09-12',
    platform: 'Google',
    tags: ['Emergency'],
    imgSrc: 'https://i.pravatar.cc/150?img=11',
  },
  {
    id: '2',
    author: 'Sandra L.',
    location: 'Colfax, NC',
    rating: 5,
    content: 'Our water heater died on a Thursday evening. I called Hayden & Sons first thing Friday and they had a new one installed by midday. Fair price, no pressure to upgrade to anything I didn\'t need. Will absolutely call them again.',
    date: '2024-08-03',
    platform: 'Google',
    tags: ['Water Heater'],
    imgSrc: 'https://i.pravatar.cc/150?img=5',
  },
  {
    id: '3',
    author: 'David R.',
    location: 'High Point, NC',
    rating: 5,
    content: 'I\'ve dealt with a lot of contractors who talk around problems. These guys were the total opposite — they explained exactly what was causing our low water pressure, showed me the damaged section, and fixed it for a very reasonable price. Honest people doing honest work.',
    date: '2024-07-19',
    platform: 'Yelp',
    tags: ['Leak Repair'],
    imgSrc: 'https://i.pravatar.cc/150?img=33',
  },
  {
    id: '4',
    author: 'Jennifer M.',
    location: 'Summerfield, NC',
    rating: 5,
    content: 'Had a slow drain that three other companies couldn\'t fully fix. Hayden & Sons came out, found a tree root intrusion in the line, and took care of it properly. The technician was courteous, clean, and explained everything step by step. Five stars, no question.',
    date: '2024-06-28',
    platform: 'Angi',
    tags: ['Drain Cleaning'],
    imgSrc: 'https://i.pravatar.cc/150?img=25',
  },
  {
    id: '5',
    author: 'Robert K.',
    location: 'Greensboro, NC',
    rating: 5,
    content: 'We use Hayden & Sons for our restaurant — they\'re always responsive, reasonably priced, and get it right the first time. As a business owner, I can\'t afford repeated service calls. These guys don\'t waste my time or money. Highly recommended for commercial work.',
    date: '2024-05-14',
    platform: 'Google',
    tags: ['Commercial'],
    imgSrc: 'https://i.pravatar.cc/150?img=15',
  },
  {
    id: '6',
    author: 'Patricia W.',
    location: 'Oak Ridge, NC',
    rating: 5,
    content: 'I was worried about getting ripped off — I know nothing about plumbing. The technician took time to explain what was wrong, what options I had, and what each would cost. I never felt pressured. That kind of honesty is hard to find. They\'ve earned a customer for life.',
    date: '2024-04-07',
    platform: 'HomeAdvisor',
    tags: ['General Repair'],
    imgSrc: 'https://i.pravatar.cc/150?img=43',
  },
  {
    id: '7',
    author: 'James B.',
    location: 'Guilford County, NC',
    rating: 5,
    content: 'Had a leaky toilet that had been damaging my floor for months before I realized it. They found the source quickly, explained the damage, and gave me a clear repair plan. The work was done professionally and they were respectful of my home the entire time.',
    date: '2024-03-22',
    platform: 'Google',
    tags: ['Fixture Install', 'Leak Repair'],
    imgSrc: 'https://i.pravatar.cc/150?img=52',
  },
  {
    id: '8',
    author: 'Linda C.',
    location: 'Pleasant Garden, NC',
    rating: 5,
    content: 'From the first phone call to the finished job, everything was smooth. They showed up on time, were polite and professional, explained what they were doing, and cleaned up after themselves. More importantly, the price matched the estimate exactly. No surprises.',
    date: '2024-02-14',
    platform: 'Yelp',
    tags: ['General Repair'],
    imgSrc: 'https://i.pravatar.cc/150?img=47',
  },
]

// ─── Service Areas ─────────────────────────────────────────────────────────────

export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: '1',
    city: 'Colfax',
    county: 'Guilford',
    state: 'NC',
    slug: 'colfax',
    description: 'Our home base. We\'re your neighbors in Colfax, NC — a fast call and we\'re there. From residential repairs to emergency calls, Hayden & Sons is the plumber Colfax trusts.',
  },
  {
    id: '2',
    city: 'Greensboro',
    county: 'Guilford',
    state: 'NC',
    slug: 'greensboro',
    description: 'Greensboro\'s largest city deserves reliable plumbing service. Hayden & Sons provides residential and commercial plumbing throughout Greensboro, NC — from water heater replacement to full drain cleaning.',
  },
  {
    id: '3',
    city: 'High Point',
    county: 'Guilford',
    state: 'NC',
    slug: 'high-point',
    description: 'Serving homeowners and businesses in High Point, NC with the same honest, no-upsell approach we\'ve built our reputation on since 2006.',
  },
  {
    id: '4',
    city: 'Summerfield',
    county: 'Guilford',
    state: 'NC',
    slug: 'summerfield',
    description: 'Summerfield homeowners know they can count on Hayden & Sons for fast, fair plumbing service — whether it\'s a simple leak or a full water heater replacement.',
  },
  {
    id: '5',
    city: 'Oak Ridge',
    county: 'Guilford',
    state: 'NC',
    slug: 'oak-ridge',
    description: 'From Oak Ridge neighborhoods to commercial properties, we provide dependable plumbing service with the kind of care and honesty that keeps customers calling us back.',
  },
  {
    id: '6',
    city: 'Pleasant Garden',
    county: 'Guilford',
    state: 'NC',
    slug: 'pleasant-garden',
    description: 'A trusted choice for Pleasant Garden plumbing — fast response, clear pricing, and work done right the first time.',
  },
  {
    id: '7',
    city: 'Stokesdale',
    county: 'Guilford',
    state: 'NC',
    slug: 'stokesdale',
    description: 'Stokesdale residents and small businesses trust Hayden & Sons for quality plumbing without the runaround. We explain what\'s wrong and fix it right.',
  },
  {
    id: '8',
    city: 'Gibsonville',
    county: 'Guilford',
    state: 'NC',
    slug: 'gibsonville',
    description: 'Serving Gibsonville with fast, professional plumbing service. From burst pipes to routine maintenance — your local plumber is just a call away.',
  },
]

// ─── Team ──────────────────────────────────────────────────────────────────────

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Jeffrey Lane Hayden',
    title: 'President',
    role: 'Founder & Lead Plumber',
    bio: 'Jeff founded Hayden & Sons in 2006 with a straightforward philosophy: treat every customer\'s home like your own, never oversell, and stand behind your work. With decades of field experience, Jeff leads the team and still takes pride in showing up to complex jobs personally.',
  },
  {
    name: 'Matthew Hayden',
    title: 'Vice President',
    role: 'Operations & Field Supervisor',
    bio: 'Matt grew up learning the trade and brings the next generation of Hayden craftsmanship to every job. He oversees daily operations, coordinates the crew, and ensures every job is done to the family\'s standards.',
  },
  {
    name: 'Cynthia Hayden',
    title: 'Secretary/Treasurer',
    role: 'Office Manager & Customer Relations',
    bio: 'Cynthia keeps everything running smoothly behind the scenes. From scheduling to billing, she ensures customers have a clear, stress-free experience from the first call to the final invoice.',
  },
]

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export const FAQS: FAQ[] = [
  {
    question: 'Do you offer free estimates?',
    answer: 'Yes — we provide upfront estimates before any work begins. We explain what\'s needed, what it costs, and why. No hidden fees, no surprises.',
  },
  {
    question: 'Are you licensed and insured?',
    answer: 'Absolutely. Hayden & Sons Plumbing Inc is fully licensed (Plumbing Class I – NC) and insured for your protection and ours.',
  },
  {
    question: 'What areas do you serve?',
    answer: 'We serve Guilford County, NC and surrounding areas, including Greensboro, High Point, Colfax, Summerfield, Oak Ridge, and more.',
  },
  {
    question: 'Do you handle commercial plumbing?',
    answer: 'Yes. We work with restaurants, offices, retail spaces, and multi-unit residential properties. Our team has 50+ years of combined commercial and residential experience.',
  },
  {
    question: 'What if I have a plumbing emergency after hours?',
    answer: 'Call us at (336) 337-8027. We\'ll do our best to assist you and get your situation addressed as quickly as possible.',
  },
  {
    question: 'Do you offer warranties on your work?',
    answer: 'We stand behind everything we do. Ask about warranty coverage when you call — it varies by job type and parts used.',
  },
]
