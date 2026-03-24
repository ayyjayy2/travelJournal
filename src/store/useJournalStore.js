import { create } from 'zustand'
import { saveJournalEntry, deleteJournalEntry } from '../db/journalRepository'
import { enqueue } from '../db/syncQueue'
import { now, today } from '../utils/dates'
import { newId } from '../utils/ids'

const tryEnqueue = (...args) => enqueue(...args).catch(() => {})

const useJournalStore = create((set, get) => ({
  entries: [],

  hydrate(entries) {
    set({ entries })
  },

  entriesForTrip(tripId) {
    return get().entries
      .filter((e) => e.tripId === tripId)
      .sort((a, b) => b.date.localeCompare(a.date))
  },

  async addEntry(tripId, data) {
    const entry = {
      id: newId(),
      tripId,
      date: data.date || today(),
      title: data.title || null,
      body: data.body || '',
      mood: data.mood || null,
      photoIds: data.photoIds || [],
      location: data.location || null,
      createdAt: now(),
      updatedAt: now(),
    }
    await saveJournalEntry(entry)
    set((s) => ({ entries: [entry, ...s.entries] }))
    tryEnqueue('journalEntry', 'create', entry)
    return entry
  },

  async updateEntry(id, changes) {
    const existing = get().entries.find((e) => e.id === id)
    if (!existing) return
    const updated = { ...existing, ...changes, updatedAt: now() }
    await saveJournalEntry(updated)
    set((s) => ({ entries: s.entries.map((e) => (e.id === id ? updated : e)) }))
    tryEnqueue('journalEntry', 'update', updated)
    return updated
  },

  async removeEntry(id) {
    await deleteJournalEntry(id)
    set((s) => ({ entries: s.entries.filter((e) => e.id !== id) }))
    tryEnqueue('journalEntry', 'delete', { id })
  },
}))

export default useJournalStore
