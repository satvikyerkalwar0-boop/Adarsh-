import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, MessageCircle } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { ProductCard } from '@/components/product-card'
import { ProductGallery } from '@/components/product-gallery'
import { getProductByCode, getProducts } from '@/lib/queries'
import { AVAILABILITY_LABELS, SHOP, formatPrice, whatsappLink } from '@/lib/shop'

type Props = {
  params: Promise<{ code: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params
  const product = await getProductByCode(code)
  if (!product) {
    return { title: 'Piece not found' }
  }
  return {
    title: product.name,
    description:
      product.description?.slice(0, 155) ??
      `${product.name} — hallmarked gold jewellery from ${SHOP.name}. Enquire online or visit the shop in Allapalli.`,
  }
}

export default async function ProductPage({ params }: Props) {
  const { code } = await params
  const product = await getProductByCode(code)
  if (!product) notFound()

  const related = (
    await getProducts({
      categorySlug: product.categories?.slug,
      limit: 4,
    })
  )
    .filter((p) => p.id !== product.id)
    .slice(0, 3)

  const whatsapp = whatsappLink(
    `Namaste ${SHOP.shortName}, I am interested in "${product.name}" (${product.product_code}). Is it available?`,
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-[0.68rem] tracking-widest-caps text-muted-foreground"
      >
        <Link href="/collections" className="transition-colors hover:text-primary">
          Collections
        </Link>
        {product.categories && (
          <>
            <ChevronRight className="size-3" aria-hidden="true" />
            <Link
              href={`/collections?category=${product.categories.slug}`}
              className="transition-colors hover:text-primary"
            >
              {product.categories.name}
            </Link>
          </>
        )}
        <ChevronRight className="size-3" aria-hidden="true" />
        <span className="text-primary">{product.product_code}</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <ProductGallery images={product.product_images ?? []} fallbackAlt={product.name} />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            {product.categories && (
              <span className="text-[0.65rem] tracking-widest-caps text-accent-foreground/70">
                {product.categories.name}
              </span>
            )}
            <h1 className="text-balance font-serif text-3xl leading-tight text-primary sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-[0.7rem] tracking-widest-caps text-muted-foreground">
              Code {product.product_code}
            </p>
          </div>

          <div className="gold-rule h-px w-full" aria-hidden="true" />

          <div className="flex flex-wrap items-center gap-4">
            <p className="font-serif text-2xl text-primary">
              {formatPrice(product.price)}
            </p>
            <span
              className={
                product.availability === 'available'
                  ? 'border border-accent/60 px-3 py-1 text-[0.62rem] tracking-widest-caps text-accent-foreground'
                  : 'bg-primary px-3 py-1 text-[0.62rem] tracking-widest-caps text-primary-foreground'
              }
            >
              {AVAILABILITY_LABELS[product.availability]}
            </span>
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Price is indicative and varies with the daily gold rate. No payment is
            taken online — enquire or visit to confirm today&apos;s price.
          </p>

          {product.description && (
            <p className="text-pretty leading-relaxed text-foreground">
              {product.description}
            </p>
          )}

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 bg-accent px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-accent-foreground transition-colors hover:bg-accent/90"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Enquire on WhatsApp
          </a>

          {/* Enquiry form */}
          <div className="mt-4 border border-border bg-card p-6 sm:p-8">
            <h2 className="font-serif text-xl text-primary">
              Enquire about this piece
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Leave your details and {SHOP.proprietor} will call you back during
              shop hours to confirm the price and arrange a visit.
            </p>
            <div className="mt-6">
              <EnquiryForm
                productId={product.id}
                productName={product.name}
                productCode={product.product_code}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-border pt-14">
          <h2 className="font-serif text-2xl text-primary">You may also like</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
