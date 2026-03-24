import { create } from 'zustand'
import { saveMapPin, deleteMapPin } from '../db/mapRepository'
import { enqueue } from '../db/syncQueue'
import { now } from '../utils/dates'
import { newId } from '../utils/ids'

const tryEnqueue = (...args) => enqueue(...args).catch(() => {})

const useMapStore = create((set, get) => ({
  pins: [],

  hydrate(pins) {
    set({ pins })
  },

  pinsForTrip(tripId) {
    return get().pins.filter((p) => p.tripId === tripId)
  },

  async addPin(tripId, data) {
    const pin = {
      id: newId(),
      tripId,
      lat: data.lat,
      lng: data.lng,
      title: data.title || 'Untitled Pin',
      notes: data.notes || null,
      category: data.category || 'place',
      photoIds: data.photoIds || [],
      linkedEntryId: data.linkedEntryId || null,
      createdAt: now(),
      updatedAt: now(),
    }
    await saveMapPin(pin)
    set((s) => ({ pins: [...s.pins, pin] }))
    tryEnqueue('mapPin', 'create', pin)
    return pin
  },

  async updatePin(id, changes) {
    const existing = get().pins.find((p) => p.id === id)
    if (!existing) return
    const updated = { ...existing, ...changes, updatedAt: now() }
    await saveMapPin(updated)
    set((s) => ({ pins: s.pins.map((p) => (p.id === id ? updated : p)) }))
    tryEnqueue('mapPin', 'update', updated)
  },

  async removePin(id) {
    await deleteMapPin(id)
    set((s) => ({ pins: s.pins.filter((p) => p.id !== id) }))
    tryEnqueue('mapPin', 'delete', { id })
  },
}))

export default useMapStore
