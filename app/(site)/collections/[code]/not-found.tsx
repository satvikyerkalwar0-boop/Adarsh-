import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { SHOP, whatsappLink } from '@/lib/shop'

export default function NotFound() {
  const whatsapp = whatsappLink(
    `Namaste ${SHOP.shortName}, I was looking at a piece on your website that I could not find. Can you help?`,
  )
  return (
    <div className="mx-auto flex min-h-[60svh] w-full max-w-3xl flex-col items-center justify-center px-5 py-20 text-center">
      <span className="text-[0.65rem] tracking-widest-caps text-accent-foreground/70">
        Piece not found
      </span>
      <h1 className="mt-4 text-balance font-serif text-3xl text-primary sm:text-4xl">
        We couldn&apos;t find that ornament
      </h1>
      <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
        It may have been sold or is no longer listed. Browse the rest of the
        collection, or message us and we&apos;ll help you find something similar.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/collections"
          className="inline-flex items-center bg-accent px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-accent-foreground transition-colors hover:bg-accent/90"
        >
          View collections
        </Link>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-accent/60 px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-primary transition-colors hover:bg-accent/15"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          Ask on WhatsApp
        </a>
      </div>
    </div>
  )
}
