import Link from 'next/link'
import { MapPin, Phone, Clock } from 'lucide-react'
import { SHOP } from '@/lib/shop'

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 md:grid-cols-3">
        <div>
          <span className="flex size-12 items-center justify-center rounded-full border border-accent/70 font-serif text-xs tracking-widest-caps text-accent">
            {SHOP.monogram}
          </span>
          <h2 className="mt-5 font-serif text-2xl">{SHOP.name}</h2>
          <p className="mt-2 text-sm text-primary-foreground/70">
            Prop. {SHOP.proprietor}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            Hallmarked gold ornaments, made and finished in our own workshop.
          </p>
        </div>

        <div className="flex flex-col gap-4 text-sm">
          <h3 className="text-[0.7rem] tracking-widest-caps text-accent">Visit the shop</h3>
          <p className="flex items-start gap-3 text-primary-foreground/80">
            <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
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
            className="flex items-center gap-3 text-primary-foreground/80 transition-colors hover:text-accent"
          >
            <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
            {SHOP.phone}
          </a>
          <p className="flex items-start gap-3 text-primary-foreground/80">
            <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            <span className="leading-relaxed">{SHOP.hours}</span>
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <h3 className="text-[0.7rem] tracking-widest-caps text-accent">Explore</h3>
          {[
            { href: '/collections', label: 'All collections' },
            { href: '/about', label: 'Our story' },
            { href: '/contact', label: 'Book a visit' },
            { href: '/admin/login', label: 'Shop owner login' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-primary-foreground/80 transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SHOP.name}. All rights reserved.
          </p>
          <p>Prices shown are indicative and vary with the daily gold rate.</p>
        </div>
      </div>
    </footer>
  )
}
