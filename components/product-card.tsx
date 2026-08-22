import Image from 'next/image'
import Link from 'next/link'
import { AVAILABILITY_LABELS, formatPrice } from '@/lib/shop'
import { primaryImage, type Product } from '@/lib/types'

export function ProductCard({ product }: { product: Product }) {
  const image = primaryImage(product)

  return (
    <Link
      href={`/collections/${product.product_code}`}
      className="group flex flex-col border border-border bg-card transition-colors hover:border-accent"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        {image ? (
          <Image
            src={image.url || '/placeholder.svg'}
            alt={image.alt || product.name}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs tracking-widest-caps text-muted-foreground">
            No photo
          </div>
        )}
        {product.availability !== 'available' && (
          <span className="absolute left-0 top-4 bg-primary px-3 py-1.5 text-[0.6rem] tracking-widest-caps text-primary-foreground">
            {AVAILABILITY_LABELS[product.availability]}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-5">
        <p className="text-[0.6rem] tracking-widest-caps text-muted-foreground">
          {product.categories?.name ?? product.product_code}
        </p>
        <h3 className="mt-1 font-serif text-lg leading-snug text-primary">
          {product.name}
        </h3>
        <p className="mt-auto pt-4 text-sm text-foreground">
          {formatPrice(product.price)}
        </p>
      </div>
    </Link>
  )
}
