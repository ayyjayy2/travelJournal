import { useState } from 'react'
import MoodPicker from './MoodPicker'
import PhotoUploader from '../gallery/PhotoUploader'
import PhotoGrid from '../gallery/PhotoGrid'
import usePhotoStore from '../../store/usePhotoStore'
import { today } from '../../utils/dates'

export default function EntryForm({ tripId, entryId, initialData, onSave, onCancel }) {
  const [date, setDate] = useState(initialData?.date || today())
  const [title, setTitle] = useState(initialData?.title || '')
  const [body, setBody] = useState(initialData?.body || '')
  const [mood, setMood] = useState(initialData?.mood || null)
  const [location, setLocation] = useState(initialData?.location || '')
  const [photoIds, setPhotoIds] = useState(initialData?.photoIds || [])

  const allPhotos = usePhotoStore((s) => s.photos)
  const photoIdSet = new Set(photoIds)
  const attachedPhotos = allPhotos.filter((p) => photoIdSet.has(p.id))

  function handlePhotoUploaded(newPhotos) {
    setPhotoIds((ids) => [...ids, ...newPhotos.map((p) => p.id)])
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!body.trim() && !photoIds.length) return
    onSave({ date, title: title.trim() || null, body, mood, location: location.trim() || null, photoIds })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Date</label>
          <input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label className="label">Location (optional)</label>
          <input className="input" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Where were you?" />
        </div>
      </div>

      <div>
        <label className="label">Title (optional)</label>
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Give this entry a headline…" />
      </div>

      <div>
        <label className="label">How are you feeling?</label>
        <MoodPicker value={mood} onChange={setMood} />
      </div>

      <div>
        <label className="label">Entry *</label>
        <textarea
          className="textarea"
          rows={8}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write about your day…"
        />
      </div>

      <div>
        <label className="label">Photos</label>
        {attachedPhotos.length > 0 && (
          <div className="mb-3">
            <PhotoGrid photos={attachedPhotos} />
          </div>
        )}
        <PhotoUploader
          tripId={tripId}
          sourceType="journal"
          sourceId={entryId || 'pending'}
          onUploaded={handlePhotoUploaded}
          compact={attachedPhotos.length > 0}
        />
      </div>

      <div className="flex gap-3 justify-end pt-2">
        {onCancel && <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>}
        <button type="submit" className="btn-primary">Save Entry</button>
      </div>
    </form>
  )
}
