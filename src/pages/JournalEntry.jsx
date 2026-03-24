import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import useTripStore from '../store/useTripStore'
import useJournalStore from '../store/useJournalStore'
import usePhotoStore from '../store/usePhotoStore'
import { MOODS } from '../components/journal/MoodPicker'
import EntryForm from '../components/journal/EntryForm'
import PhotoGrid from '../components/gallery/PhotoGrid'
import { formatDate } from '../utils/dates'

export default function JournalEntry() {
  const { tripId, entryId } = useParams()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)

  const trip = useTripStore((s) => s.trips.find((t) => t.id === tripId))
  const entry = useJournalStore((s) => s.entries.find((e) => e.id === entryId))
  const updateEntry = useJournalStore((s) => s.updateEntry)
  const removeEntry = useJournalStore((s) => s.removeEntry)
  const allPhotos = usePhotoStore((s) => s.photos)

  if (!entry) return <div className="p-6 text-stone-500">Entry not found</div>

  const mood = MOODS.find((m) => m.value === entry.mood)
  const photoIds = new Set(entry.photoIds)
  const photos = allPhotos.filter((p) => photoIds.has(p.id))

  async function handleSave(data) {
    await updateEntry(entryId, data)
    setEditing(false)
  }

  async function handleDelete() {
    if (!confirm('Delete this entry?')) return
    await removeEntry(entryId)
    navigate(`/trips/${tripId}/journal`)
  }

  if (editing) {
    return (
      <div className="p-6 max-w-2xl">
        <h1 className="page-title mb-6">✏️ Edit Entry</h1>
        <div className="card p-6">
          <EntryForm
            tripId={tripId}
            entryId={entryId}
            initialData={entry}
            onSave={handleSave}
            onCancel={() => setEditing(false)}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-2xl">
      <p className="text-sm text-stone-500 mb-4">
        <Link to={`/trips/${tripId}`} className="hover:text-stone-700">{trip?.name}</Link>
        {' / '}
        <Link to={`/trips/${tripId}/journal`} className="hover:text-stone-700">Journal</Link>
      </p>

      <div className="card p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-sm text-stone-400">{formatDate(entry.date)}</p>
            {entry.title && <h1 className="page-title mt-0.5">{entry.title}</h1>}
            {entry.location && (
              <p className="text-sm text-stone-500 flex items-center gap-1 mt-1">
                <span>📍</span>{entry.location}
              </p>
            )}
          </div>
          {mood && <span className="text-3xl">{mood.emoji}</span>}
        </div>

        {entry.body && (
          <div className="text-stone-700 whitespace-pre-wrap font-serif leading-relaxed mb-6">
            {entry.body}
          </div>
        )}

        {photos.length > 0 && (
          <div className="mt-6">
            <p className="label mb-2">Photos</p>
            <PhotoGrid photos={photos} />
          </div>
        )}

        <div className="flex gap-3 mt-6 pt-4 border-t border-stone-100">
          <button onClick={() => setEditing(true)} className="btn-secondary">✏️ Edit</button>
          <button onClick={handleDelete} className="btn-ghost text-red-400 hover:text-red-600">🗑️ Delete</button>
        </div>
      </div>
    </div>
  )
}
