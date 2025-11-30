'use client'

import { useEffect } from 'react'
import { useOfflineStore } from '../store/offlineStore'

export default function OfflineIndicator() {
  const { isOffline, setOffline } = useOfflineStore()

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine)

    update()
    window.addEventListener('online', update)
    window.addEventListener('offline', update)

    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [setOffline])

  if (!isOffline) return null

  return (
    <div className="fixed top-2 right-2 rounded-md bg-amber-500 px-3 py-1 text-xs font-semibold text-black shadow">
      Offline mode – changes saved locally
    </div>
  )
}
