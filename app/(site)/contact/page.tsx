import type { Metadata } from 'next'
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { SectionHeading } from '@/components/section-heading'
import { SHOP, whatsappLink } from '@/lib/shop'

export const metadata: Metadata = {
  title: 'Visit Us',
  description: `Visit Adharsh Jewellers & Works at ${SHOP.addressLines.join(', ')}. Call ${SHOP.phone} or message us on WhatsApp to plan your visit.`,
}

const mapsQuery = encodeURIComponent(
  `${SHOP.name}, ${SHOP.addressLines.join(', ')}`,
)

export default function ContactPage() {
  const whatsapp = whatsappLink(
    `Namaste ${SHOP.shortName}, I would like to visit your shop. Please share directions and timings.`,
  )

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Visit us"
        title="Come see the collection in person"
        description="No payment is taken online. Message or call us to confirm today's gold rate, ask about a piece, or plan a visit to the shop."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        {/* Details + map */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center border border-accent/50 text-accent-foreground">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[0.7rem] tracking-widest-caps text-muted-foreground">
                  Address
                </h2>
                <p className="mt-1.5 leading-relaxed text-foreground">
                  {SHOP.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center border border-accent/50 text-accent-foreground">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[0.7rem] tracking-widest-caps text-muted-foreground">
                  Phone
                </h2>
                <a
                  href={SHOP.phoneHref}
                  className="mt-1.5 block text-foreground transition-colors hover:text-accent-foreground"
                >
                  {SHOP.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center border border-accent/50 text-accent-foreground">
                <Clock className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[0.7rem] tracking-widest-caps text-muted-foreground">
                  Shop hours
                </h2>
                <p className="mt-1.5 leading-relaxed text-foreground">
                  {SHOP.hours}
                </p>
              </div>
            </div>
          </div>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 bg-accent px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-accent-foreground transition-colors hover:bg-accent/90"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Message on WhatsApp
          </a>

          <div className="relative aspect-[16/10] overflow-hidden border border-border bg-secondary">
            <iframe
              title={`Map to ${SHOP.name}`}
              src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Enquiry form */}
        <div className="border border-border bg-card p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-primary">Send an enquiry</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Leave your details and {SHOP.proprietor} will call you back during
            shop hours.
          </p>
          <div className="mt-6">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </div>
  )
}
