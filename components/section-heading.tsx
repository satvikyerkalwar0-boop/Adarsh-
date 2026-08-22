import { cn } from '@/lib/utils'

type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  as = 'h2',
}: Props) {
  const Title = as
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow && (
        <span className="flex items-center gap-3 text-[0.65rem] tracking-widest-caps text-accent-foreground/70">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <Title className="text-balance font-serif text-3xl leading-tight text-primary sm:text-4xl">
        {title}
      </Title>
      {description && (
        <p
          className={cn(
            'max-w-2xl text-pretty leading-relaxed text-muted-foreground',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
