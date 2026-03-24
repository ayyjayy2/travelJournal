/**
 * Sync Queue — IndexedDB-backed outbox for offline-first data sync.
 *
 * Every create/update/delete in the app appends an operation here.
 * When back online, processSyncQueue() is called to flush pending ops
 * to a remote backend (once one exists). Until then, ops are marked
 * as synced immediately so the queue stays clean.
 *
 * To wire up a real backend later:
 *   Replace the TODO block in processSyncQueue() with your API calls.
 */

import { getDb } from './db'
import { now } from '../utils/dates'
import { nanoid } from 'nanoid'

// ─── Schema (added in db.js upgrade) ─────────────────────────────────────────
// objectStore 'syncQueue'  keyPath: 'id'
//   indexes: ['status', 'entity', 'createdAt']
//
// Each record:
// {
//   id: string
//   entity: 'trip' | 'journalEntry' | 'photo' | 'foodEntry' | 'mapPin'
//   operation: 'create' | 'update' | 'delete'
//   payload: object   // full record for create/update, { id } for delete
//   status: 'pending' | 'synced' | 'failed'
//   createdAt: string
//   syncedAt: string | null
//   error: string | null
// }

export async function enqueue(entity, operation, payload) {
  const db = await getDb()
  const record = {
    id: nanoid(),
    entity,
    operation,
    payload,
    status: 'pending',
    createdAt: now(),
    syncedAt: null,
    error: null,
  }
  await db.put('syncQueue', record)
  return record
}

export async function getPendingOps() {
  const db = await getDb()
  const all = await db.getAllFromIndex('syncQueue', 'status', 'pending')
  return all.sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export async function getPendingCount() {
  const pending = await getPendingOps()
  return pending.length
}

export async function markSynced(id) {
  const db = await getDb()
  const record = await db.get('syncQueue', id)
  if (!record) return
  await db.put('syncQueue', { ...record, status: 'synced', syncedAt: now() })
}

export async function markFailed(id, error) {
  const db = await getDb()
  const record = await db.get('syncQueue', id)
  if (!record) return
  await db.put('syncQueue', { ...record, status: 'failed', error: String(error) })
}

export async function clearSynced() {
  const db = await getDb()
  const all = await db.getAllFromIndex('syncQueue', 'status', 'synced')
  const tx = db.transaction('syncQueue', 'readwrite')
  await Promise.all(all.map((r) => tx.store.delete(r.id)))
  await tx.done
}

/**
 * processSyncQueue — flush pending ops to backend.
 *
 * Called automatically whenever the app comes back online.
 * Returns { synced: number, failed: number }.
 */
export async function processSyncQueue() {
  const pending = await getPendingOps()
  if (!pending.length) return { synced: 0, failed: 0 }

  let synced = 0
  let failed = 0

  for (const op of pending) {
    try {
      // ─── TODO: replace this block with real API calls when backend is ready ───
      // Example:
      //   if (op.operation === 'create') await api.post(`/${op.entity}`, op.payload)
      //   if (op.operation === 'update') await api.put(`/${op.entity}/${op.payload.id}`, op.payload)
      //   if (op.operation === 'delete') await api.delete(`/${op.entity}/${op.payload.id}`)
      // ──────────────────────────────────────────────────────────────────────────

      // For now: all local data is already in IndexedDB, so mark as synced immediately
      await markSynced(op.id)
      synced++
    } catch (err) {
      await markFailed(op.id, err)
      failed++
    }
  }

  // Clean up old synced records (keep queue tidy)
  await clearSynced()

  return { synced, failed }
}
