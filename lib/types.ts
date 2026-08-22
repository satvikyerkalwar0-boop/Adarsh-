export type Category = {
  id: string
  name: string
  slug: string
  sort_order: number
}

export type ProductImage = {
  id: string
  product_id: string
  url: string
  alt: string | null
  is_primary: boolean
  sort_order: number
}

export type Product = {
  id: string
  product_code: string
  name: string
  category_id: string | null
  price: number | null
  description: string | null
  availability: 'available' | 'sold' | 'made_to_order'
  is_hidden: boolean
  is_featured: boolean
  sort_order: number
  created_at: string
  product_images: ProductImage[]
  categories: Pick<Category, 'id' | 'name' | 'slug'> | null
}

export type Enquiry = {
  id: string
  product_id: string | null
  product_name_snapshot: string | null
  product_code_snapshot: string | null
  full_name: string
  phone: string
  email: string | null
  preferred_date: string | null
  preferred_time: string | null
  message: string | null
  status: string
  created_at: string
}

export function primaryImage(product: Pick<Product, 'product_images'>) {
  const images = product.product_images ?? []
  return (
    images.find((i) => i.is_primary) ??
    [...images].sort((a, b) => a.sort_order - b.sort_order)[0] ??
    null
  )
}
