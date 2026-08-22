export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-16">
      <div className="h-3 w-24 animate-pulse bg-muted" />
      <div className="mt-5 h-10 w-80 max-w-full animate-pulse bg-muted" />
      <div className="mt-10 flex flex-wrap gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-10 w-24 animate-pulse bg-muted" />
        ))}
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col border border-border bg-card">
            <div className="aspect-[4/5] animate-pulse bg-muted" />
            <div className="flex flex-col gap-3 p-5">
              <div className="h-2.5 w-16 animate-pulse bg-muted" />
              <div className="h-5 w-40 animate-pulse bg-muted" />
              <div className="mt-2 h-4 w-24 animate-pulse bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
