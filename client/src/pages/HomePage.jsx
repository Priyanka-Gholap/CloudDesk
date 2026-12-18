import { useEffect, useState } from 'react'
import HealthStatus from '../components/HealthStatus.jsx'
import AppLayout from '../layouts/AppLayout.jsx'
import { fetchHealth } from '../services/api.js'

export default function HomePage() {
  const [health, setHealth] = useState({ state: 'loading' })

  useEffect(() => {
    let active = true

    fetchHealth()
      .then((result) => {
        if (active) {
          setHealth({
            state: 'connected',
            message: result.message || 'API connected',
          })
        }
      })
      .catch(() => {
        if (active) {
          setHealth({
            state: 'unavailable',
            message: 'API unavailable — check that the server is running',
          })
        }
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <AppLayout>
      <section className="mx-auto grid min-h-[calc(100vh-74px)] max-w-6xl content-center gap-12 px-6 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
            IT support, one ticket at a time
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-6xl">
            Keep your team moving with{' '}
            <span className="text-brand-600">CloudDesk.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            A clearer way to manage IT support and incidents. Your workspace is
            being prepared.
          </p>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Development status</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900">
            Your foundation is ready to grow.
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            The frontend is configured and can reach the CloudDesk API health
            endpoint.
          </p>
          <div className="mt-6 border-t border-slate-100 pt-5">
            <HealthStatus state={health.state} message={health.message} />
          </div>
        </aside>
      </section>
    </AppLayout>
  )
}
