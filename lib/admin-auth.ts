import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export const ADMIN_COOKIE = 'ajp_admin'

function signingKey() {
  return (
    process.env.SUPABASE_JWT_SECRET ??
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    'ajp-dev-only-key'
  )
}

/** Opaque token derived from the passcode — the passcode itself never lands in a cookie. */
export function adminToken() {
  return createHmac('sha256', signingKey())
    .update(`admin:${process.env.ADMIN_PASSCODE ?? ''}`)
    .digest('hex')
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return timingSafeEqual(bufA, bufB)
}

export function checkPasscode(input: string) {
  const expected = process.env.ADMIN_PASSCODE
  if (!expected) return false
  return safeEqual(input, expected)
}

export async function isAdmin() {
  const store = await cookies()
  const value = store.get(ADMIN_COOKIE)?.value
  if (!value) return false
  return safeEqual(value, adminToken())
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect('/admin/login')
}
