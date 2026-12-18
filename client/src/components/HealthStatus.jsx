export default function HealthStatus({ state, message }) {
  const styles = {
    loading: 'bg-slate-100 text-slate-700',
    connected: 'bg-emerald-50 text-emerald-700',
    unavailable: 'bg-amber-50 text-amber-800',
  }
  const labels = {
    loading: 'Checking API',
    connected: 'API connected',
    unavailable: 'API unavailable',
  }

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${styles[state]}`}
      role="status"
      aria-live="polite"
    >
      <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
      {message || labels[state]}
    </div>
  )
}
