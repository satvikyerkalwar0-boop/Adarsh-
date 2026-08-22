'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { SHOP, whatsappLink } from '@/lib/shop'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.log('[v0] Site error:', error.message)
  }, [error])

  const whatsapp = whatsappLink(
    `Namaste ${SHOP.shortName}, I had trouble loading your website. Can you help?`,
  )

  return (
    <div className="mx-auto flex min-h-[60svh] w-full max-w-3xl flex-col items-center justify-center px-5 py-20 text-center">
      <span className="text-[0.65rem] tracking-widest-caps text-accent-foreground/70">
        Something went wrong
      </span>
      <h1 className="mt-4 text-balance font-serif text-3xl text-primary sm:text-4xl">
        We couldn&apos;t load this page
      </h1>
      <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
        Please try again in a moment. If it keeps happening, reach us on WhatsApp
        or by phone and we&apos;ll help you right away.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center bg-accent px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-accent-foreground transition-colors hover:bg-accent/90"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex items-center border border-border px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-primary transition-colors hover:border-accent"
        >
          Go home
        </Link>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-accent/60 px-7 py-3.5 text-[0.72rem] tracking-widest-caps text-primary transition-colors hover:bg-accent/15"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp us
        </a>
      </div>
    </div>
  )
}
