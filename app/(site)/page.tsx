import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin, MessageCircle, Phone, Clock } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { SectionHeading } from '@/components/section-heading'
import { getCategories, getProducts } from '@/lib/queries'
import { SHOP, whatsappLink } from '@/lib/shop'

export default async function HomePage() {
  const [featured, categories] = await Promise.all([
    getProducts({ featuredOnly: true, limit: 6 }),
    getCategories(),
  ])

  const heroWhatsapp = whatsappLink(
    `Namaste ${SHOP.shortName}, I would like to know more about your gold jewellery.`,
  )

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0">
          <Image
            src="/hero-gold-jewellery.png"
            alt="Fine hallmarked gold necklace and earrings on deep maroon velvet"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto flex min-h-[82svh] w-full max-w-6xl flex-col justify-center gap-8 px-5 py-24">
          <span className="flex items-center gap-3 text-[0.65rem] tracking-widest-caps text-accent">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            Allapalli, Dist. Gadchiroli
          </span>
          <h1 className="max-w-2xl text-balance font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">
            Hallmarked gold ornaments, crafted in our own workshop
          </h1>
          <p className="max-w-xl text-pretty leading-relaxed text-primary-foreground/80">
            {SHOP.name} brings you gold jewellery made and finished by hand under
            the care of {SHOP.proprietor}. Browse the collection online and visit
            the shop to see each piece in person.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/collections"
              className="group inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-accent-foreground transition-colors hover:bg-accent/90"
            >
              View collections
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <a
              href={heroWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-primary-foreground/30 px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-primary-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Brand intro */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 sm:grid-cols-3">
          {[
            {
              title: 'Hallmarked purity',
              body: 'Every ornament carries a certified hallmark, so you know exactly what you are buying.',
            },
            {
              title: 'Made in our workshop',
              body: 'Designs are crafted and finished by hand in our own karkhana, not mass produced.',
            },
            {
              title: 'A shop you can visit',
              body: 'See, hold and try each piece in person at our shop in Allapalli before you decide.',
            },
          ].map((item) => (
            <div key={item.title} className="flex flex-col gap-2">
              <h2 className="font-serif text-xl text-primary">{item.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Browse by category"
            title="Find the ornament for your occasion"
            description="From everyday gold to bridal sets, explore our collection by category."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/collections?category=${category.slug}`}
                className="group flex items-center justify-between border border-border bg-card px-6 py-7 transition-colors hover:border-accent"
              >
                <span className="font-serif text-xl text-primary">
                  {category.name}
                </span>
                <ArrowRight
                  className="size-4 text-accent-foreground/50 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto w-full max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Featured pieces"
              title="Selected from our collection"
            />
            <Link
              href="/collections"
              className="group inline-flex items-center gap-2 text-[0.72rem] tracking-widest-caps text-primary transition-colors hover:text-accent-foreground"
            >
              See all
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-dashed border-border bg-card p-12 text-center">
              <p className="font-serif text-xl text-primary">
                New pieces are on the way
              </p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                Our featured collection is being photographed and added. In the
                meantime, message us on WhatsApp and we will share what is
                currently available in the shop.
              </p>
              <a
                href={heroWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 border border-accent/60 px-6 py-3 text-[0.72rem] tracking-widest-caps text-primary transition-colors hover:bg-accent/15"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
          <Image
            src="/craft-workshop.png"
            alt="A goldsmith finishing a piece of gold jewellery by hand at the workshop bench"
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Our story"
            title="Gold made with a craftsman's hand"
            description="Adharsh Jewellers & Works is a family jewellery shop where ornaments are made and finished in our own workshop. We believe good jewellery is honest in its weight, its purity and its price."
          />
          <Link
            href="/about"
            className="group inline-flex w-fit items-center gap-2 border border-accent/60 px-6 py-3 text-[0.72rem] tracking-widest-caps text-primary transition-colors hover:bg-accent/15"
          >
            Read our story
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      {/* Visit / contact */}
      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Visit us"
              title="Come see the collection in person"
              className="[&_h2]:text-primary-foreground [&_span]:text-accent"
            />
            <p className="max-w-md leading-relaxed text-primary-foreground/75">
              Prices shown online are indicative and change with the daily gold
              rate. Visit the shop or message us to confirm today&apos;s price and
              availability.
            </p>
            <div className="flex flex-col gap-4 text-sm">
              <p className="flex items-start gap-3 text-primary-foreground/85">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  {SHOP.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <a
                href={SHOP.phoneHref}
                className="flex items-center gap-3 text-primary-foreground/85 transition-colors hover:text-accent"
              >
                <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
                {SHOP.phone}
              </a>
              <p className="flex items-start gap-3 text-primary-foreground/85">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{SHOP.hours}</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={heroWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-accent-foreground transition-colors hover:bg-accent/90"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Message on WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-primary-foreground/30 px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-primary-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Contact &amp; directions
              </Link>
            </div>
          </div>

          <div className="relative min-h-64 overflow-hidden lg:min-h-full">
            <Image
              src="/store-interior.png"
              alt="Warm interior of the Adharsh Jewellers shop with lit gold display cabinets"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  )
}
