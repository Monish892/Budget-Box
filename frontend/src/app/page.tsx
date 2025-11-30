'use client'

import { useRouter } from 'next/navigation'
import Navbar from '../components/Navbar'
import BudgetForm from '../components/BudgetForm'
import Dashboard from '../components/Dashboard'
import OfflineIndicator from '../components/OfflineIndicator'

export default function HomePage() {
  const router = useRouter()

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
      <OfflineIndicator />
      <Navbar />
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">
              Your monthly budget, always available.
            </h1>
            <p className="text-sm text-slate-400">
              Works offline, auto-saves every keystroke to your browser. Sync to
              cloud when you&apos;re back online.
            </p>
          </div>

          <button
            onClick={() => router.push('/login')}
            className="self-start rounded-md border border-sky-600 bg-slate-950 px-3 py-2 text-xs font-semibold text-sky-300 hover:bg-slate-900"
          >
            Login / Switch account
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <BudgetForm />
          <Dashboard />
        </div>
      </div>
    </main>
  )
}
