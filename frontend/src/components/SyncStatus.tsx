'use client'

import { useState } from 'react'
import { useBudgetStore } from '../store/budgetStore'
import { useAuthStore } from '../store/authStore'
import { useOfflineStore } from '../store/offlineStore'
import { syncBudget, fetchLatestBudget } from '../lib/syncApi'

export default function SyncStatus() {
  const { budget, syncStatus, lastSyncedAt, setSyncStatus, setBudget } =
    useBudgetStore()
  const { token, email } = useAuthStore()
  const { isOffline } = useOfflineStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSync = async () => {
    if (!token || !email) {
      setError('Login required to sync')
      return
    }
    if (isOffline) {
      setError('Cannot sync while offline')
      return
    }
    setError(null)
    setLoading(true)

    try {
      const res = await syncBudget(token, email, budget)
      setSyncStatus('synced', res.timestamp)
    } catch (err) {
      setError('Sync failed')
    } finally {
      setLoading(false)
    }
  }

  const handlePull = async () => {
    if (!token || !email) {
      setError('Login required to pull latest')
      return
    }
    if (isOffline) {
      setError('Cannot pull while offline')
      return
    }
    setError(null)
    setLoading(true)

    try {
      const res = await fetchLatestBudget(token, email)
      if (res.budget) {
        setBudget({
          income: Number(res.budget.income),
          monthlyBills: Number(res.budget.monthly_bills),
          food: Number(res.budget.food),
          transport: Number(res.budget.transport),
          subscriptions: Number(res.budget.subscriptions),
          miscellaneous: Number(res.budget.miscellaneous)
        })
        setSyncStatus('synced', res.budget.updated_at)
      }
    } catch (err) {
      setError('Fetch latest failed')
    } finally {
      setLoading(false)
    }
  }

  let label = 'Local only'
  if (syncStatus === 'sync-pending') label = 'Sync pending'
  if (syncStatus === 'synced') label = 'Synced'

  return (
    <div className="flex items-center gap-2 text-xs">
      <span
        className={`rounded-full px-2 py-1 ${
          syncStatus === 'synced'
            ? 'bg-emerald-600'
            : syncStatus === 'sync-pending'
            ? 'bg-amber-500 text-black'
            : 'bg-slate-600'
        }`}
      >
        {label}
      </span>
      {lastSyncedAt && (
        <span className="text-slate-400">
          Last synced: {new Date(lastSyncedAt).toLocaleString()}
        </span>
      )}
      <button
        onClick={handleSync}
        disabled={loading || isOffline}
        className="rounded bg-sky-600 px-2 py-1 text-xs font-semibold hover:bg-sky-500 disabled:opacity-50"
      >
        {loading ? 'Syncing…' : 'Sync'}
      </button>
      <button
        onClick={handlePull}
        disabled={loading || isOffline}
        className="rounded bg-slate-700 px-2 py-1 text-xs hover:bg-slate-600 disabled:opacity-50"
      >
        Pull latest
      </button>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  )
}
