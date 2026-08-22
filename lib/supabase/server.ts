import { createClient as createSupabaseClient } from '@supabase/supabase-js'

/**
 * Public, anon-key client used for reading the catalogue.
 * RLS restricts this to non-hidden products and their images.
 */
export function createClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } },
  )
}

/**
 * Service-role client. Server-only: never import this from a client component.
 * Bypasses RLS, so every caller must be behind the admin passcode check
 * (or be a deliberately public write like the enquiry form).
 */
export function createAdminClient() {
  return createSupabaseClient(
    process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } },
  )
}
