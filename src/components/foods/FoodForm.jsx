import { useState } from 'react'
import PhotoUploader from '../gallery/PhotoUploader'
import PhotoGrid from '../gallery/PhotoGrid'
import usePhotoStore from '../../store/usePhotoStore'

const STATUSES = [
  { value: 'want_to_try', label: '🎯 Want to try' },
  { value: 'tried',       label: '✔️ Tried it'    },
  { value: 'loved',       label: '❤️ Loved it!'   },
  { value: 'disliked',    label: '👎 Not for me'  },
]

// trips — optional array of { id, name, destination }; when provided, renders a trip picker
// tripId / onTripChange — controlled trip selection used when trips is provided
export default function FoodForm({ initialData, tripId, trips, onTripChange, onSave, onCancel }) {
  const [name, setName]             = useState(initialData?.name || '')
  const [description, setDescription] = useState(initialData?.description || '')
  const [status, setStatus]         = useState(initialData?.status || 'tried')
  const [rating, setRating]         = useState(initialData?.rating || 0)
  const [notes, setNotes]           = useState(initialData?.notes || '')
  const [dateTried, setDateTried]   = useState(initialData?.dateTried || '')
  const [photoIds, setPhotoIds]     = useState(initialData?.photoIds || [])

  const allPhotos     = usePhotoStore((s) => s.photos)
  const photoIdSet    = new Set(photoIds)
  const attachedPhotos = allPhotos.filter((p) => photoIdSet.has(p.id))

  const sourceId = initialData?.id || 'food-new'
  const showTriedFields = status === 'tried' || status === 'loved' || status === 'disliked'

  function handlePhotoUploaded(newPhotos) {
    setPhotoIds((ids) => [...ids, ...newPhotos.map((p) => p.id)])
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return
    if (trips && !tripId) return          // trip required when selector is shown
    onSave({
      name: name.trim(),
      description: description.trim() || null,
      status,
      rating: rating || null,
      notes: notes.trim() || null,
      dateTried: dateTried || null,
      photoIds,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onCancel}>
      <div className="card p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <h3 className="section-title mb-4">{initialData ? 'Edit Dish' : '🍽️ Log a Dish'}</h3>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Trip selector — only shown on the diary page */}
          {trips && (
            <div>
              <label className="label">Trip *</label>
              <select
                className="input"
                value={tripId || ''}
                onChange={(e) => onTripChange?.(e.target.value)}
                required
              >
                <option value="">Select a trip…</option>
                {trips.map((t) => (
                  <option key={t.id} value={t.id}>{t.name || t.destination}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="label">Dish Name *</label>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ramen" autoFocus required />
          </div>

          <div>
            <label className="label">Description</label>
            <textarea className="textarea" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What is it?" />
          </div>

          <div>
            <label className="label">Status</label>
            <div className="grid grid-cols-2 gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setStatus(s.value)}
                  className={`px-3 py-2 rounded-lg border text-sm transition-colors text-left ${
                    status === s.value ? 'bg-brand-600 text-white border-brand-600' : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {showTriedFields && (
            <>
              <div>
                <label className="label">Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(rating === n ? 0 : n)}
                      className={`text-2xl transition-colors ${n <= rating ? 'text-earth-400' : 'text-stone-300'}`}
                    >★</button>
                  ))}
                </div>
              </div>

              <div>
                <label className="label">Date Tried</label>
                <input type="date" className="input" value={dateTried} onChange={(e) => setDateTried(e.target.value)} />
              </div>

              <div>
                <label className="label">Notes</label>
                <textarea className="textarea" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What did you think?" />
              </div>
            </>
          )}

          <div>
            <label className="label">Photos</label>
            {attachedPhotos.length > 0 && (
              <div className="mb-2">
                <PhotoGrid photos={attachedPhotos} />
              </div>
            )}
            {tripId ? (
              <PhotoUploader
                tripId={tripId}
                sourceType="food"
                sourceId={sourceId}
                onUploaded={handlePhotoUploaded}
                compact={attachedPhotos.length > 0}
              />
            ) : (
              <p className="text-xs text-stone-400 italic">Select a trip above to attach photos</p>
            )}
          </div>

          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
