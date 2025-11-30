'use client'

import { useAuthStore } from '../store/authStore'
import SyncStatus from './SyncStatus'

export default function Navbar() {
  const { email, logout } = useAuthStore()

  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-sky-400">BudgetBox</span>
        <span className="text-xs text-slate-500">Offline-first budgeting</span>
      </div>
      <div className="flex items-center gap-4">
        <SyncStatus />
        {email && (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>{email}</span>
            <button
              onClick={logout}
              className="rounded border border-slate-700 px-2 py-1 text-[11px] hover:bg-slate-800"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
