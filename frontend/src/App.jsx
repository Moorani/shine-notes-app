import { useEffect, useState } from 'react'

function App() {
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function checkBackend() {
      try {
        const response = await fetch('/api/health', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Backend connection failed')
        }

        const data = await response.json()

        setStatus(
          data.status === 'success' ? 'connected' : 'disconnected'
        )
      } catch (error) {
        if (error.name !== 'AbortError') {
          setStatus('disconnected')
        }
      }
    }

    checkBackend()

    return () => controller.abort()
  }, [])

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-lg text-center">
        <p className="text-sm font-medium text-emerald-400">
          10Pearls SHINE Internship Project
        </p>

        <h1 className="mt-4 text-5xl font-bold text-white">
          Notes App
        </h1>

        <p className="mt-4 text-slate-400">
          A secure, full-stack personal notes management application.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 text-left">
          <h2 className="mb-5 font-semibold text-white">
            System Status
          </h2>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">Frontend</span>
              <span className="text-emerald-400">Running</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Backend</span>

              <span
                className={
                  status === 'connected'
                    ? 'text-emerald-400'
                    : status === 'loading'
                      ? 'text-amber-400'
                      : 'text-red-400'
                }
              >
                {status === 'connected'
                  ? 'Connected'
                  : status === 'loading'
                    ? 'Checking...'
                    : 'Disconnected'}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">Database</span>
              <span className="text-amber-400">Pending setup</span>
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Phase 1 — Project Foundation
        </p>
      </div>
    </main>
  )
}

export default App
