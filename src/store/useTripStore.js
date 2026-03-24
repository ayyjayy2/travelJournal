import { create } from 'zustand'
import { saveTrip, deleteTrip } from '../db/tripRepository'
import { enqueue } from '../db/syncQueue'
import { now } from '../utils/dates'
import { newId } from '../utils/ids'

const tryEnqueue = (...args) => enqueue(...args).catch(() => {})

const useTripStore = create((set, get) => ({
  trips: [],
  activeTripId: null,

  hydrate(trips) {
    set({ trips })
    if (trips.length > 0 && !get().activeTripId) {
      const sorted = [...trips].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      set({ activeTripId: sorted[0].id })
    }
  },

  // Plain function instead of a JS getter — getters break after Zustand's state spread
  getActiveTrip() {
    const { trips, activeTripId } = get()
    return trips.find((t) => t.id === activeTripId) || null
  },

  setActiveTrip(id) {
    set({ activeTripId: id })
  },

  async addTrip(data) {
    const trip = {
      id: newId(),
      name: data.name || data.destination,
      destination: data.destination,
      countryCode: data.countryCode || null,
      countryName: data.countryName || null,
      startDate: data.startDate || null,
      endDate: data.endDate || null,
      coverPhotoId: null,
      highlightedRegions: data.countryCode ? [data.countryCode] : [],
      createdAt: now(),
      updatedAt: now(),
    }
    await saveTrip(trip)
    set((s) => ({ trips: [...s.trips, trip], activeTripId: trip.id }))
    tryEnqueue('trip', 'create', trip)
    return trip
  },

  async updateTrip(id, changes) {
    const updated = { ...get().trips.find((t) => t.id === id), ...changes, updatedAt: now() }
    await saveTrip(updated)
    set((s) => ({ trips: s.trips.map((t) => (t.id === id ? updated : t)) }))
    tryEnqueue('trip', 'update', updated)
  },

  async removeTrip(id) {
    await deleteTrip(id)
    set((s) => {
      const trips = s.trips.filter((t) => t.id !== id)
      const activeTripId = s.activeTripId === id ? (trips[0]?.id || null) : s.activeTripId
      return { trips, activeTripId }
    })
    tryEnqueue('trip', 'delete', { id })
  },
}))

export default useTripStore
