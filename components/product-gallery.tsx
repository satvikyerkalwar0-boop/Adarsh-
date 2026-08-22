'use client'

import { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import type { ProductImage } from '@/lib/types'

type Props = {
  images: ProductImage[]
  fallbackAlt: string
}

export function ProductGallery({ images, fallbackAlt }: Props) {
  const ordered = [...images].sort((a, b) => {
    if (a.is_primary !== b.is_primary) return a.is_primary ? -1 : 1
    return a.sort_order - b.sort_order
  })
  const [active, setActive] = useState(0)

  if (ordered.length === 0) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center border border-border bg-secondary text-xs tracking-widest-caps text-muted-foreground">
        No photo yet
      </div>
    )
  }

  const current = ordered[active] ?? ordered[0]

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[4/5] overflow-hidden border border-border bg-secondary">
        <Image
          src={current.url || '/placeholder.svg'}
          alt={current.alt || fallbackAlt}
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 90vw"
          className="object-cover"
        />
      </div>

      {ordered.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {ordered.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View image ${index + 1}`}
              aria-current={index === active}
              className={cn(
                'relative aspect-square overflow-hidden border bg-secondary transition-colors',
                index === active
                  ? 'border-accent'
                  : 'border-border hover:border-accent/60',
              )}
            >
              <Image
                src={image.url || '/placeholder.svg'}
                alt={image.alt || `${fallbackAlt} thumbnail ${index + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
