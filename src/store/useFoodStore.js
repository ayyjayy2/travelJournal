import { create } from 'zustand'
import { saveFoodEntry, deleteFoodEntry } from '../db/foodRepository'
import { enqueue } from '../db/syncQueue'
import { now } from '../utils/dates'
import { newId } from '../utils/ids'

const tryEnqueue = (...args) => enqueue(...args).catch(() => {})

const useFoodStore = create((set, get) => ({
  entries: [],

  hydrate(entries) {
    set({ entries })
  },

  entriesForTrip(tripId) {
    return get().entries.filter((e) => e.tripId === tripId)
  },

  async addEntry(tripId, data) {
    const entry = {
      id: newId(),
      tripId,
      countryCode: data.countryCode || null,
      name: data.name,
      description: data.description || null,
      status: data.status || 'want_to_try',
      rating: data.rating || null,
      photoIds: data.photoIds || [],
      notes: data.notes || null,
      dateTried: data.dateTried || null,
      isSuggested: data.isSuggested || false,
      isCustom: data.isCustom || false,
      createdAt: now(),
      updatedAt: now(),
    }
    await saveFoodEntry(entry)
    set((s) => ({ entries: [entry, ...s.entries] }))
    tryEnqueue('foodEntry', 'create', entry)
    return entry
  },

  async updateEntry(id, changes) {
    const existing = get().entries.find((e) => e.id === id)
    if (!existing) return
    const updated = { ...existing, ...changes, updatedAt: now() }
    await saveFoodEntry(updated)
    set((s) => ({ entries: s.entries.map((e) => (e.id === id ? updated : e)) }))
    tryEnqueue('foodEntry', 'update', updated)
    return updated
  },

  async removeEntry(id) {
    await deleteFoodEntry(id)
    set((s) => ({ entries: s.entries.filter((e) => e.id !== id) }))
    tryEnqueue('foodEntry', 'delete', { id })
  },
}))

export default useFoodStore
