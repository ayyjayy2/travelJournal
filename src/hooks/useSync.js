import { useEffect, useState, useCallback } from 'react'
import { processSyncQueue, getPendingCount } from '../db/syncQueue'

export function useSync() {
  const [pendingCount, setPendingCount] = useState(0)
  const [syncing, setSyncing] = useState(false)
  const [lastSyncedAt, setLastSyncedAt] = useState(null)

  const refreshCount = useCallback(async () => {
    const count = await getPendingCount()
    setPendingCount(count)
  }, [])

  const flush = useCallback(async () => {
    if (!navigator.onLine || syncing) return
    setSyncing(true)
    try {
      const result = await processSyncQueue()
      if (result.synced > 0) setLastSyncedAt(new Date())
      await refreshCount()
    } finally {
      setSyncing(false)
    }
  }, [syncing, refreshCount])

  useEffect(() => {
    // Check pending count on mount
    refreshCount()

    // Flush whenever we come back online
    const handleOnline = () => flush()
    window.addEventListener('online', handleOnline)

    // Also flush on mount if already online (covers page reload after offline edits)
    if (navigator.onLine) flush()

    return () => window.removeEventListener('online', handleOnline)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return { pendingCount, syncing, lastSyncedAt, flush, refreshCount }
}
