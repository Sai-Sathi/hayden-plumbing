import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// ─── Validation Schema ─────────────────────────────────────────────────────────

const LeadSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phone: z.string().min(7, 'Valid phone required'),
  email: z.string().email().optional().or(z.literal('')),
  address: z.string().optional(),
  city: z.string().optional(),
  preferredDate: z.string().optional(),
  issueType: z.string().min(1, 'Issue type is required'),
  description: z.string().optional(),
})

// ─── POST /api/contact ─────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = LeadSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 },
      )
    }

    const lead = parsed.data

    // ── 1. Store in database ────────────────────────────────────────────────
    // Uncomment and configure Prisma to enable database storage.
    //
    // import { PrismaClient } from '@prisma/client'
    // const prisma = new PrismaClient()
    //
    // const savedLead = await prisma.lead.create({
    //   data: {
    //     name: lead.name,
    //     phone: lead.phone,
    //     email: lead.email || null,
    //     address: lead.address || null,
    //     city: lead.city || null,
    //     preferredDate: lead.preferredDate || null,
    //     issueType: lead.issueType,
    //     description: lead.description || null,
    //     status: 'new',
    //   },
    // })

    // ── 2. Send email notification ──────────────────────────────────────────
    // Uncomment and configure nodemailer or your preferred email provider.
    //
    // import nodemailer from 'nodemailer'
    //
    // const transporter = nodemailer.createTransport({
    //   host: process.env.SMTP_HOST,        // e.g. smtp.gmail.com
    //   port: Number(process.env.SMTP_PORT) || 587,
    //   secure: false,
    //   auth: {
    //     user: process.env.SMTP_USER,
    //     pass: process.env.SMTP_PASS,
    //   },
    // })
    //
    // await transporter.sendMail({
    //   from: `"Hayden & Sons Website" <${process.env.SMTP_FROM}>`,
    //   to: process.env.NOTIFY_EMAIL || 'info@haydenandsonspluming.com',
    //   subject: `New Service Request — ${lead.issueType} — ${lead.name}`,
    //   text: `
    //     New service request from the website:
    //
    //     Name: ${lead.name}
    //     Phone: ${lead.phone}
    //     Email: ${lead.email || 'Not provided'}
    //     City: ${lead.city || 'Not provided'}
    //     Address: ${lead.address || 'Not provided'}
    //     Preferred Date: ${lead.preferredDate || 'Not provided'}
    //     Issue Type: ${lead.issueType}
    //     Description: ${lead.description || 'Not provided'}
    //   `,
    // })

    // ── 3. Log to console (development fallback) ───────────────────────────
    console.log('[Contact Form Submission]', JSON.stringify(lead, null, 2))

    return NextResponse.json({ success: true, message: 'Request received successfully.' })
  } catch (error) {
    console.error('[Contact API Error]', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// ─── GET /api/contact — Protected leads endpoint ───────────────────────────────

export async function GET(request: NextRequest) {
  // Simple API key auth — store ADMIN_API_KEY in .env
  const apiKey = request.headers.get('x-api-key')
  if (!apiKey || apiKey !== process.env.ADMIN_API_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Fetch leads from database:
  // const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } })
  // return NextResponse.json({ leads })

  // Placeholder response:
  return NextResponse.json({
    message: 'Configure Prisma and uncomment the query above to fetch leads.',
    leads: [],
  })
}
