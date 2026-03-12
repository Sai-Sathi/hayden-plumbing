# Hayden & Sons Plumbing Inc — Website

Production-ready Next.js website for Hayden & Sons Plumbing Inc, a family-owned plumbing company in Colfax, NC serving Guilford County.

## Tech Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with custom design tokens
- **Framer Motion** for animations (optional, can add inline)
- **Prisma** for database (SQLite dev / Postgres production)
- **Nodemailer** for email notifications
- **Zod** for form validation
- **21st.dev components**: `StaggerTestimonials` (reviews carousel), `Header` (navbar)

## Project Structure

```
hayden-plumbing/
├── app/
│   ├── layout.tsx          # Root layout with JSON-LD schema
│   ├── page.tsx            # Home page
│   ├── services/page.tsx   # Services page
│   ├── about/page.tsx      # About page
│   ├── reviews/page.tsx    # Reviews page
│   ├── service-areas/page.tsx
│   ├── contact/page.tsx    # Contact form
│   └── api/contact/route.ts # API: receive leads, email, DB
├── components/
│   ├── Header.tsx          # Sticky navbar
│   ├── Footer.tsx          # NAP + links
│   ├── MobileCTA.tsx       # Sticky mobile bar
│   └── ui/
│       └── stagger-testimonials.tsx  # 21st.dev testimonial carousel
├── lib/
│   ├── utils.ts            # Business constants + cn()
│   └── data.ts             # All content: services, reviews, areas, team
├── types/index.ts          # TypeScript types
├── prisma/schema.prisma    # Database schema
└── .env.example            # Required environment variables
```

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# 3. (Optional) Set up the database
npx prisma generate
npx prisma db push

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home: hero, trust strip, services, testimonials, how-it-works, about snippet |
| `/services` | All 6 service categories with full descriptions |
| `/about` | Team, timeline, values, credentials |
| `/reviews` | Filterable review cards + aggregate rating |
| `/service-areas` | All Guilford County cities with local SEO copy |
| `/contact` | Contact form, FAQ accordion, click-to-call |
| `/api/contact` | POST: receive leads · GET: fetch leads (admin) |

## Integrating 21st.dev Components

Two 21st.dev components are already integrated:

1. **StaggerTestimonials** (`components/ui/stagger-testimonials.tsx`)
   - Used on Home page (`/`)
   - Accepts `reviews: Review[]` prop
   - Customize testimonial data in `lib/data.ts`

2. **Header navbar pattern** (`components/Header.tsx`)
   - Transparent on hero, blurred dark on scroll
   - Mobile drawer with click-to-call

### Adding more 21st.dev components

Look for these comments throughout the codebase:
```tsx
{/* 21st.dev [component name] goes here */}
```

Examples:
- `/app/layout.tsx` — Chat widget placeholder
- `/app/page.tsx` — Map component placeholder, floating CTA panel
- `/app/service-areas/page.tsx` — Google Maps embed placeholder

## Enabling the Backend

### Database (Prisma)
1. Set `DATABASE_URL` in `.env.local`
2. Run `npx prisma generate && npx prisma db push`
3. Uncomment the Prisma code in `app/api/contact/route.ts`

### Email Notifications
1. Set SMTP credentials in `.env.local`
2. Uncomment the nodemailer code in `app/api/contact/route.ts`

### Fetching Leads
```bash
curl -H "x-api-key: YOUR_ADMIN_API_KEY" https://your-site.com/api/contact
```

## SEO

- **JSON-LD LocalBusiness schema** in `app/layout.tsx`
- **Per-page metadata** (`title`, `description`, Open Graph) on every page
- **NAP consistency**: Business name, address, phone consistent across all pages
- **Local keywords**: "plumber Guilford County NC", "Colfax plumber", "water heater repair Guilford County", etc.

## Customization

All business data lives in two files:
- `lib/utils.ts` — Business name, phone, address, hours
- `lib/data.ts` — Services, reviews, team members, service areas, FAQs

Update these and the whole site updates automatically.

## Deployment

Deploy to **Vercel** for best Next.js compatibility:
1. Push to GitHub
2. Import in Vercel
3. Set environment variables
4. Deploy ✓

For PostgreSQL in production, update `DATABASE_URL` and the Prisma provider to `postgresql`.
# hayden-plumbing
# hayden-plumbing
# hayden-plumbing
