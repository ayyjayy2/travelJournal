import { create } from 'zustand'
import { savePhoto, deletePhoto, deleteManyPhotos } from '../db/photoRepository'
import { enqueue } from '../db/syncQueue'
import { now } from '../utils/dates'
import { newId } from '../utils/ids'

const tryEnqueue = (...args) => enqueue(...args).catch(() => {})

const usePhotoStore = create((set, get) => ({
  photos: [],

  hydrate(photos) {
    set({ photos })
  },

  getPhotosByIds(ids) {
    const map = new Map(get().photos.map((p) => [p.id, p]))
    return ids.map((id) => map.get(id)).filter(Boolean)
  },

  getPhotosByTrip(tripId) {
    return get().photos.filter((p) => p.tripId === tripId)
  },

  getPhotosBySource(sourceType, sourceId) {
    return get().photos.filter(
      (p) => p.sourceType === sourceType && p.sourceId === sourceId
    )
  },

  async addPhoto({ tripId, sourceType, sourceId, blob, thumbnail, filename, mimeType, caption }) {
    const photo = {
      id: newId(),
      tripId,
      sourceType,
      sourceId,
      blob,
      thumbnailBlob: thumbnail,
      filename,
      mimeType,
      caption: caption || null,
      dateTaken: now(),
      tags: [],
      createdAt: now(),
    }
    await savePhoto(photo)
    set((s) => ({ photos: [photo, ...s.photos] }))
    // Enqueue metadata only — blobs are not serialisable for a future REST API
    tryEnqueue('photo', 'create', {
      id: photo.id, tripId, sourceType, sourceId, filename, mimeType,
      caption: photo.caption, dateTaken: photo.dateTaken, createdAt: photo.createdAt,
    })
    return photo
  },

  async updatePhoto(id, changes) {
    const existing = get().photos.find((p) => p.id === id)
    if (!existing) return
    const updated = { ...existing, ...changes }
    await savePhoto(updated)
    set((s) => ({ photos: s.photos.map((p) => (p.id === id ? updated : p)) }))
    tryEnqueue('photo', 'update', { id, ...changes })
  },

  async removePhoto(id) {
    await deletePhoto(id)
    set((s) => ({ photos: s.photos.filter((p) => p.id !== id) }))
    tryEnqueue('photo', 'delete', { id })
  },

  async removeManyPhotos(ids) {
    await deleteManyPhotos(ids)
    const idSet = new Set(ids)
    set((s) => ({ photos: s.photos.filter((p) => !idSet.has(p.id)) }))
    ids.forEach((id) => tryEnqueue('photo', 'delete', { id }))
  },
}))

export default usePhotoStore
