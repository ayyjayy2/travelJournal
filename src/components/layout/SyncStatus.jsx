import { useSync } from '../../hooks/useSync'

export default function SyncStatus() {
  const { pendingCount, syncing, lastSyncedAt } = useSync()

  if (syncing) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1 text-xs font-hand text-earth-300">
        <span className="animate-spin">⟳</span> Syncing…
      </div>
    )
  }

  if (pendingCount > 0) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1 text-xs font-hand text-earth-400" title={`${pendingCount} change${pendingCount > 1 ? 's' : ''} saved locally`}>
        <span>⏳</span> {pendingCount} pending
      </div>
    )
  }

  if (lastSyncedAt) {
    return (
      <div className="flex items-center gap-1.5 px-3 py-1 text-xs font-hand text-ink-400">
        <span>✓</span> All saved
      </div>
    )
  }

  return null
}
