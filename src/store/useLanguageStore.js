import { create } from 'zustand'
import { saveLanguageEntry, deleteLanguageEntry } from '../db/languageRepository'
import { enqueue } from '../db/syncQueue'
import { now } from '../utils/dates'
import { newId } from '../utils/ids'

const tryEnqueue = (...args) => enqueue(...args).catch(() => {})

const useLanguageStore = create((set, get) => ({
  entries: [],

  hydrate(entries) {
    set({ entries })
  },

  async addEntry(tripId, data) {
    const entry = {
      id: newId(),
      tripId,
      word: data.word,
      translation: data.translation || null,
      pronunciation: data.pronunciation || null,
      context: data.context || null,
      photoIds: data.photoIds || [],
      createdAt: now(),
      updatedAt: now(),
    }
    await saveLanguageEntry(entry)
    set((s) => ({ entries: [entry, ...s.entries] }))
    tryEnqueue('languageEntry', 'create', entry)
    return entry
  },

  async updateEntry(id, changes) {
    const existing = get().entries.find((e) => e.id === id)
    if (!existing) return
    const updated = { ...existing, ...changes, updatedAt: now() }
    await saveLanguageEntry(updated)
    set((s) => ({ entries: s.entries.map((e) => (e.id === id ? updated : e)) }))
    tryEnqueue('languageEntry', 'update', updated)
    return updated
  },

  async removeEntry(id) {
    await deleteLanguageEntry(id)
    set((s) => ({ entries: s.entries.filter((e) => e.id !== id) }))
    tryEnqueue('languageEntry', 'delete', { id })
  },
}))

export default useLanguageStore
