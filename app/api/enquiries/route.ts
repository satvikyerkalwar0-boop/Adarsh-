import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { SHOP } from '@/lib/shop'

const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 4
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

function clean(value: unknown, max: number) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim().slice(0, max)
  return trimmed.length ? trimmed : null
}

export async function POST(request: Request) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many enquiries just now. Please try again in a minute.' },
      { status: 429 },
    )
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const fullName = clean(body.fullName, 80)
  const phone = clean(body.phone, 20)

  if (!fullName || !phone) {
    return NextResponse.json(
      { error: 'Please enter your name and phone number.' },
      { status: 400 },
    )
  }
  if (phone.replace(/\D/g, '').length < 10) {
    return NextResponse.json(
      { error: 'Please enter a valid phone number.' },
      { status: 400 },
    )
  }

  const supabase = createAdminClient()

  // Trust only the product id; re-read the name and code from the database.
  const productId = clean(body.productId, 40)
  let productName: string | null = null
  let productCode: string | null = null

  if (productId) {
    const { data } = await supabase
      .from('products')
      .select('name, product_code')
      .eq('id', productId)
      .maybeSingle()
    productName = data?.name ?? null
    productCode = data?.product_code ?? null
  }

  const record = {
    product_id: productId,
    product_name_snapshot: productName,
    product_code_snapshot: productCode,
    full_name: fullName,
    phone,
    email: clean(body.email, 120),
    preferred_date: clean(body.preferredDate, 10),
    preferred_time: clean(body.preferredTime, 60),
    message: clean(body.message, 800),
  }

  const { data: inserted, error } = await supabase
    .from('enquiries')
    .insert(record)
    .select('id')
    .single()

  if (error) {
    console.log('[v0] enquiry insert failed', error.message)
    return NextResponse.json(
      { error: 'Could not save your enquiry. Please call the shop instead.' },
      { status: 500 },
    )
  }

  await notifyOwner(record)

  return NextResponse.json({ ok: true, id: inserted.id })
}

async function notifyOwner(record: {
  full_name: string
  phone: string
  email: string | null
  product_name_snapshot: string | null
  product_code_snapshot: string | null
  preferred_date: string | null
  preferred_time: string | null
  message: string | null
}) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.OWNER_EMAIL
  if (!apiKey || !to) return

  const rows = [
    ['Name', record.full_name],
    ['Phone', record.phone],
    ['Email', record.email ?? '-'],
    [
      'Item',
      record.product_name_snapshot
        ? `${record.product_name_snapshot} (${record.product_code_snapshot})`
        : 'General enquiry',
    ],
    ['Preferred date', record.preferred_date ?? '-'],
    ['Preferred time', record.preferred_time ?? '-'],
    ['Message', record.message ?? '-'],
  ]

  try {
    const { Resend } = await import('resend')
    const resend = new Resend(apiKey)
    await resend.emails.send({
      from: 'Adharsh Jewellers <onboarding@resend.dev>',
      to,
      subject: `New enquiry from ${record.full_name} (${record.phone})`,
      html: `
        <div style="font-family:Georgia,serif;color:#2b1a1e">
          <h2 style="color:#4a1420;margin:0 0 4px">New enquiry</h2>
          <p style="margin:0 0 16px;color:#7a6a63">${SHOP.name}</p>
          <table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
            ${rows
              .map(
                ([label, value]) =>
                  `<tr><td style="color:#7a6a63;border-bottom:1px solid #eee">${label}</td><td style="border-bottom:1px solid #eee">${escapeHtml(String(value))}</td></tr>`,
              )
              .join('')}
          </table>
        </div>
      `,
    })
  } catch (error) {
    console.log('[v0] owner notification failed', error)
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
