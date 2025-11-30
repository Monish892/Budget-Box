'use client'

import { create } from 'zustand'

type OfflineState = {
  isOffline: boolean
  setOffline: (offline: boolean) => void
}

export const useOfflineStore = create<OfflineState>((set) => ({
  isOffline: false,
  setOffline: (offline) => set({ isOffline: offline })
}))
