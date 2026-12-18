export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-3" aria-label="CloudDesk home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-lg font-bold text-white">
              C
            </span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              CloudDesk
            </span>
          </a>
          <span className="hidden text-sm text-slate-500 sm:block">
            IT support, made clear.
          </span>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}
