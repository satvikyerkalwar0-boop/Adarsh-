import { createClient } from '@/lib/supabase/server'
import type { Category, Product } from '@/lib/types'

const PRODUCT_SELECT = `
  id, product_code, name, category_id, price, description, availability,
  is_hidden, is_featured, sort_order, created_at,
  product_images ( id, product_id, url, alt, is_primary, sort_order ),
  categories ( id, name, slug )
`

export async function getCategories(): Promise<Category[]> {
  const supabase = createClient()
  const { data } = await supabase
    .from('categories')
    .select('id, name, slug, sort_order')
    .order('sort_order')
  return data ?? []
}

export async function getProducts(options?: {
  categorySlug?: string
  featuredOnly?: boolean
  limit?: number
}): Promise<Product[]> {
  const supabase = createClient()
  let query = supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('is_hidden', false)
    .order('sort_order')

  if (options?.featuredOnly) query = query.eq('is_featured', true)
  if (options?.limit) query = query.limit(options.limit)

  const { data, error } = await query
  if (error) {
    console.log('[v0] getProducts error', error.message)
    return []
  }

  const products = (data ?? []) as unknown as Product[]
  if (!options?.categorySlug || options.categorySlug === 'all') return products
  return products.filter((p) => p.categories?.slug === options.categorySlug)
}

export async function getProductByCode(code: string): Promise<Product | null> {
  const supabase = createClient()
  const { data } = await supabase
    .from('products')
    .select(PRODUCT_SELECT)
    .eq('product_code', code)
    .eq('is_hidden', false)
    .maybeSingle()
  return (data as unknown as Product) ?? null
}

export async function getSiteContent(): Promise<Record<string, string>> {
  const supabase = createClient()
  const { data } = await supabase.from('site_content').select('key, value')
  return Object.fromEntries((data ?? []).map((r) => [r.key, r.value]))
}
