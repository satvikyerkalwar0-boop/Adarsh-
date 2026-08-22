export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10">
      <div className="h-3 w-48 animate-pulse bg-muted" />
      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div className="aspect-[4/5] animate-pulse border border-border bg-muted" />
        <div className="flex flex-col gap-6">
          <div className="h-2.5 w-20 animate-pulse bg-muted" />
          <div className="h-10 w-64 max-w-full animate-pulse bg-muted" />
          <div className="h-3 w-24 animate-pulse bg-muted" />
          <div className="h-px w-full bg-border" />
          <div className="h-8 w-40 animate-pulse bg-muted" />
          <div className="h-24 w-full animate-pulse bg-muted" />
          <div className="h-12 w-48 animate-pulse bg-muted" />
        </div>
      </div>
    </div>
  )
}
