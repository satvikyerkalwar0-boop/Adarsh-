'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Phone, X } from 'lucide-react'
import { SHOP } from '@/lib/shop'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/collections', label: 'Collections' },
  { href: '/about', label: 'Our Story' },
  { href: '/contact', label: 'Visit Us' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-sm">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-6 px-5">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex size-11 items-center justify-center rounded-full border border-accent/70 font-serif text-[0.7rem] tracking-widest-caps text-primary">
            {SHOP.monogram}
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-lg text-primary">Adharsh</span>
            <span className="mt-1 text-[0.6rem] tracking-widest-caps text-muted-foreground">
              Jewellers &amp; Works
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {LINKS.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative py-1 text-[0.72rem] tracking-widest-caps transition-colors',
                  active
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary',
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-0.5 left-0 h-px w-full bg-accent" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SHOP.phoneHref}
            className="hidden items-center gap-2 border border-accent/60 px-4 py-2.5 text-[0.7rem] tracking-widest-caps text-primary transition-colors hover:bg-accent/15 sm:flex"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            {SHOP.phone}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center text-primary md:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="flex flex-col border-t border-border bg-card px-5 py-2 md:hidden"
          aria-label="Mobile"
        >
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-border/60 py-4 text-[0.72rem] tracking-widest-caps text-primary last:border-0"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SHOP.phoneHref}
            className="py-4 text-[0.72rem] tracking-widest-caps text-muted-foreground"
          >
            Call {SHOP.phone}
          </a>
        </nav>
      )}
    </header>
  )
}
