'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import localforage from 'localforage'
import { Budget, SyncStatus } from '../lib/budgetTypes'

const lfStorage = {
  getItem: async (name: string) => {
    return localforage.getItem<string>(name)
  },
  setItem: async (name: string, value: string) => {
    await localforage.setItem(name, value)
  },
  removeItem: async (name: string) => {
    await localforage.removeItem(name)
  }
}

export type BudgetState = {
  budget: Budget
  syncStatus: SyncStatus
  lastSyncedAt?: string
  setField: (field: keyof Budget, value: number) => void
  setBudget: (b: Budget) => void
  setSyncStatus: (s: SyncStatus, ts?: string) => void
}

const defaultBudget: Budget = {
  income: 0,
  monthlyBills: 0,
  food: 0,
  transport: 0,
  subscriptions: 0,
  miscellaneous: 0
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set) => ({
      budget: defaultBudget,
      syncStatus: 'local-only',
      lastSyncedAt: undefined,
      setField: (field, value) =>
        set((state) => ({
          budget: {
            ...state.budget,
            [field]: value
          },
          syncStatus:
            state.syncStatus === 'synced' ? 'sync-pending' : state.syncStatus
        })),
      setBudget: (b) =>
        set(() => ({
          budget: b,
          syncStatus: 'sync-pending'
        })),
      setSyncStatus: (s, ts) =>
        set(() => ({
          syncStatus: s,
          lastSyncedAt: ts ?? undefined
        }))
    }),
    {
      name: 'budgetbox-budget',
      storage: createJSONStorage(() => lfStorage)
    }
  )
)
