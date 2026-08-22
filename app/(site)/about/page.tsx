import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ShieldCheck, Hammer, HandHeart } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { SHOP } from '@/lib/shop'

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'Adharsh Jewellers & Works is a family gold jewellery shop in Allapalli, Dist. Gadchiroli, crafting hallmarked ornaments by hand in our own workshop.',
}

const values = [
  {
    icon: ShieldCheck,
    title: 'Honest purity',
    body: 'Every ornament is hallmarked, so its gold purity is certified and never in doubt.',
  },
  {
    icon: Hammer,
    title: 'Made by hand',
    body: 'Designs are crafted and finished in our own workshop rather than bought as factory stock.',
  },
  {
    icon: HandHeart,
    title: 'Treated like family',
    body: 'Most of our customers return over the years — we would rather earn trust than a quick sale.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <SectionHeading
            as="h1"
            eyebrow="Our story"
            title="A family name behind every ornament"
            description={`${SHOP.name} is a family jewellery shop in Allapalli, run with care by ${SHOP.proprietor}. What began as a small workshop has grown into a trusted name for hallmarked gold in the region.`}
          />
          <p className="text-pretty leading-relaxed text-foreground">
            We make and finish jewellery in our own karkhana, which means we can
            stand behind the weight, the purity and the price of everything we
            sell. When you buy from us, you are buying from the people who made
            it.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden border border-border bg-secondary">
          <Image
            src="/craft-workshop.png"
            alt="A goldsmith finishing a piece of gold jewellery by hand at the workshop bench"
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="flex flex-col gap-4">
              <span className="flex size-11 items-center justify-center border border-accent/50 text-accent-foreground">
                <value.icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-xl text-primary">{value.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Craft narrative */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2">
        <div className="relative order-last aspect-[4/3] overflow-hidden border border-border bg-secondary lg:order-first">
          <Image
            src="/store-interior.png"
            alt="Warm interior of the Adharsh Jewellers shop with lit gold display cabinets"
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="The workshop"
            title="From raw gold to a finished piece"
            description="Bangles, chains, rings, earrings and full bridal sets take shape here — shaped, soldered, polished and hallmarked before they reach the display."
          />
          <p className="text-pretty leading-relaxed text-foreground">
            Because we craft in-house, we can also take up custom orders and
            repairs. Bring us an idea or an old ornament, and we will tell you
            honestly what can be done.
          </p>
          <Link
            href="/collections"
            className="group inline-flex w-fit items-center gap-2 bg-accent px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Explore the collection
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="border-t border-border bg-primary text-primary-foreground">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-5 py-16 text-center">
          <h2 className="max-w-2xl text-balance font-serif text-3xl leading-tight sm:text-4xl">
            Come meet us in Allapalli
          </h2>
          <p className="max-w-xl text-pretty leading-relaxed text-primary-foreground/75">
            We would love to show you our work in person. Visit the shop or get in
            touch to plan your visit.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Contact &amp; directions
          </Link>
        </div>
      </section>
    </>
  )
}
