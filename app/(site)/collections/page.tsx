import type { Metadata } from 'next'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { SectionHeading } from '@/components/section-heading'
import { getCategories, getProducts } from '@/lib/queries'
import { SHOP, whatsappLink } from '@/lib/shop'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Collections',
  description:
    'Browse hallmarked gold jewellery from Adharsh Jewellers & Works — necklaces, bangles, rings, earrings and bridal sets. Filter by category and enquire online.',
}

type Props = {
  searchParams: Promise<{ category?: string }>
}

export default async function CollectionsPage({ searchParams }: Props) {
  const { category = 'all' } = await searchParams
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ categorySlug: category }),
  ])

  const filters = [{ id: 'all', name: 'All', slug: 'all' }, ...categories]
  const whatsapp = whatsappLink(
    `Namaste ${SHOP.shortName}, I would like to see your available gold jewellery.`,
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16">
      <SectionHeading
        as="h1"
        eyebrow="The collection"
        title="Hallmarked gold jewellery"
        description="Each piece is made and finished in our own workshop. Prices are indicative and change with the daily gold rate — enquire to confirm the current price."
      />

      {/* Category filters */}
      {categories.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {filters.map((filter) => {
            const active = filter.slug === category || (category === 'all' && filter.slug === 'all')
            return (
              <Link
                key={filter.id}
                href={
                  filter.slug === 'all'
                    ? '/collections'
                    : `/collections?category=${filter.slug}`
                }
                role="tab"
                aria-selected={active}
                className={cn(
                  'border px-5 py-2.5 text-[0.7rem] tracking-widest-caps transition-colors',
                  active
                    ? 'border-accent bg-accent/15 text-primary'
                    : 'border-border bg-card text-muted-foreground hover:border-accent hover:text-primary',
                )}
              >
                {filter.name}
              </Link>
            )
          })}
        </div>
      )}

      {/* Products */}
      {products.length > 0 ? (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-dashed border-border bg-card p-12 text-center">
          <p className="font-serif text-2xl text-primary">
            {categories.length > 0 && category !== 'all'
              ? 'No pieces in this category yet'
              : 'The collection is being added'}
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            We are photographing and listing our ornaments. Message us on
            WhatsApp and we will share what is currently available in the shop.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            {category !== 'all' && (
              <Link
                href="/collections"
                className="inline-flex items-center border border-border px-6 py-3 text-[0.7rem] tracking-widest-caps text-primary transition-colors hover:border-accent"
              >
                View all
              </Link>
            )}
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-accent/60 px-6 py-3 text-[0.7rem] tracking-widest-caps text-primary transition-colors hover:bg-accent/15"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
