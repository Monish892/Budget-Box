'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { login } from '../../lib/syncApi'
import { useAuthStore } from '../../store/authStore'
import OfflineIndicator from '../../components/OfflineIndicator'

export default function LoginPage() {
  const [email, setEmail] = useState('hire-me@anshumat.org')
  const [password, setPassword] = useState('HireMe@2025!')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { setAuth } = useAuthStore()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await login(email, password)
      setAuth(res.token, res.email)
      router.push('/')
    } catch (err: any) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <OfflineIndicator />
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-xl">
        <h1 className="mb-2 text-2xl font-semibold text-sky-400">BudgetBox</h1>
        <p className="mb-4 text-xs text-slate-400">
          Login with demo credentials to sync. App still works fully offline
          without login (data stays on this device).
        </p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs text-slate-300">Email</label>
            <input
              type="email"
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-sky-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs text-slate-300">Password</label>
            <input
              type="password"
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-sky-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-md bg-sky-600 py-2 text-sm font-semibold hover:bg-sky-500 disabled:opacity-50"
          >
            {loading ? 'Logging in…' : 'Login'}
          </button>
        </form>
        <p className="mt-4 text-[11px] text-slate-500">
          Demo login: <br />
          Email: <code>hire-me@anshumat.org</code>
          <br />
          Password: <code>HireMe@2025!</code>
        </p>
      </div>
    </main>
  )
}
