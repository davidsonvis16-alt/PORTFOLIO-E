// Grey blocks in the shape of the page, shown while it loads, so the real
// page lands in the same places instead of popping in.
const bar = "block animate-pulse bg-soft";

function Header() {
  return (
    <header className="sticky top-0 z-20 shrink-0 border-b border-line bg-white/95">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-2 px-3 sm:gap-6 sm:px-6">
        <span className={`${bar} h-9 w-[92px]`} />
        <span className={`${bar} h-8 w-24 rounded-full`} />
        <span className={`${bar} ml-auto h-9 w-24 rounded-full`} />
      </div>
    </header>
  );
}

export function PageSkeleton({ cards = false }: { cards?: boolean }) {
  return (
    <div className="flex min-h-svh flex-col" aria-busy="true" aria-label="Loading">
      <Header />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-10">
        <span className={`${bar} h-3.5 w-32`} />
        <span className={`${bar} mt-3 h-10 w-64 sm:h-14 sm:w-80`} />
        {cards ? (
          <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            <span className={`${bar} h-32`} />
            <span className={`${bar} h-24`} />
            <span className={`${bar} h-24`} />
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
            <span className={`${bar} h-[min(60svh,640px)]`} />
            <div className="space-y-6">
              <span className={`${bar} h-28`} />
              <span className={`${bar} h-40`} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export function InboxSkeleton() {
  return (
    <div className="flex h-svh flex-col overflow-hidden" aria-busy="true" aria-label="Loading">
      <Header />
      <main className="mx-auto grid min-h-0 w-full flex-1 max-w-[1200px] lg:grid-cols-[360px_minmax(0,1fr)] lg:border-x lg:border-line">
        <div className="border-r border-line px-4 pt-5">
          <span className={`${bar} h-8 w-28`} />
          <span className={`${bar} mt-4 h-10 rounded-full`} />
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-3 border-b border-line py-3.5">
              <span className={`${bar} h-[46px] w-[46px] rounded-full`} />
              <span className="flex-1 space-y-2">
                <span className={`${bar} h-3.5 w-2/3`} />
                <span className={`${bar} h-3 w-1/2`} />
              </span>
            </div>
          ))}
        </div>
        <div className="hidden bg-soft/60 lg:block" />
      </main>
    </div>
  );
}
