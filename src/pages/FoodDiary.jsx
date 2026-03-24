import { useState } from 'react'
import { Link } from 'react-router-dom'
import useFoodStore from '../store/useFoodStore'
import useTripStore from '../store/useTripStore'
import usePhotoStore from '../store/usePhotoStore'
import FoodForm from '../components/foods/FoodForm'
import FoodSuggestions from '../components/foods/FoodSuggestions'
import PhotoGrid from '../components/gallery/PhotoGrid'

const STARS = (n) => '★'.repeat(n) + '☆'.repeat(5 - n)

const STATUS_INFO = {
  loved:    { label: 'Loved it!',   emoji: '❤️', bg: 'bg-brand-50'  },
  tried:    { label: 'Tried it',    emoji: '✔️', bg: 'bg-stone-50'  },
  disliked: { label: 'Not for me',  emoji: '👎', bg: 'bg-red-50'    },
  want_to_try: { label: 'Want to try', emoji: '🎯', bg: 'bg-blue-50' },
}

export default function FoodDiary() {
  const allEntries = useFoodStore((s) => s.entries)
  const addEntry   = useFoodStore((s) => s.addEntry)
  const updateEntry = useFoodStore((s) => s.updateEntry)
  const removeEntry = useFoodStore((s) => s.removeEntry)
  const trips      = useTripStore((s) => s.trips)
  const activeTripId = useTripStore((s) => s.activeTripId)
  const allPhotos  = usePhotoStore((s) => s.photos)

  const [filter, setFilter] = useState('all')
  const [tripFilter, setTripFilter] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingEntry, setEditingEntry] = useState(null)
  // Trip to attach new entries to — defaults to the active trip
  const [newEntryTripId, setNewEntryTripId] = useState(activeTripId || '')

  const tripMap = Object.fromEntries(trips.map((t) => [t.id, t]))

  // Trip used for suggestions: whichever trip is selected in the filter, else the active trip
  const suggestionTripId = tripFilter || activeTripId || ''
  const suggestionTrip   = tripMap[suggestionTripId]
  const suggestionExistingNames = allEntries
    .filter((e) => e.tripId === suggestionTripId)
    .map((e) => e.name)

  const filtered = allEntries
    .filter((e) => filter === 'all' || e.status === filter)
    .filter((e) => !tripFilter || e.tripId === tripFilter)
    .sort((a, b) => {
      const d = (a.dateTried || '').localeCompare(b.dateTried || '')
      return d !== 0 ? -d : b.createdAt.localeCompare(a.createdAt)
    })

  async function handleAdd(data) {
    if (!newEntryTripId) return
    const trip = tripMap[newEntryTripId]
    await addEntry(newEntryTripId, {
      ...data,
      countryCode: trip?.countryCode || null,
      isCustom: true,
    })
    setShowForm(false)
  }

  async function handleSuggestAdd(suggestion) {
    if (!suggestionTripId) return
    const trip = tripMap[suggestionTripId]
    await addEntry(suggestionTripId, {
      name: suggestion.name,
      description: suggestion.description,
      countryCode: trip?.countryCode || null,
      status: 'want_to_try',
      isSuggested: true,
    })
  }

  async function handleEdit(data) {
    await updateEntry(editingEntry.id, data)
    setEditingEntry(null)
  }

  function openAdd() {
    setNewEntryTripId(activeTripId || trips[0]?.id || '')
    setShowForm(true)
  }

  return (
    <div className="p-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">🍜 Food Diary</h1>
          <p className="text-stone-500 text-sm mt-1">{allEntries.length} dishes across all trips</p>
        </div>
        <button onClick={openAdd} className="btn-primary">+ Log a Dish</button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select className="input w-auto" value={tripFilter} onChange={(e) => setTripFilter(e.target.value)}>
          <option value="">All Trips</option>
          {trips.map((t) => <option key={t.id} value={t.id}>{t.name || t.destination}</option>)}
        </select>

        <div className="flex gap-1 flex-wrap">
          {[['all', 'All'], ['loved', '❤️ Loved'], ['tried', '✔️ Tried'], ['disliked', '👎 Disliked'], ['want_to_try', '🎯 Want to try']].map(([k, label]) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                filter === k ? 'bg-stone-800 text-white border-stone-800' : 'border-stone-200 text-stone-600 hover:border-stone-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Suggestions for selected / active trip */}
      {suggestionTrip && (
        <div className="mb-6">
          <FoodSuggestions
            destination={suggestionTrip.destination}
            countryCode={suggestionTrip.countryCode}
            existingNames={suggestionExistingNames}
            onAdd={handleSuggestAdd}
          />
        </div>
      )}

      {/* List */}
      {filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-5xl mb-4">🍽️</p>
          <h2 className="section-title mb-2">Nothing here yet</h2>
          <p className="text-stone-500 text-sm mb-6">Log your first dish to get started.</p>
          <button onClick={openAdd} className="btn-primary">Log a dish</button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((entry) => {
            const trip = tripMap[entry.tripId]
            const info = STATUS_INFO[entry.status] || STATUS_INFO.tried
            const entryPhotoIds = new Set(entry.photoIds || [])
            const photos = allPhotos.filter((p) => entryPhotoIds.has(p.id))

            return (
              <div key={entry.id} className={`card p-4 ${info.bg}`}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl leading-none mt-0.5">{info.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-stone-900">{entry.name}</h4>
                        {entry.description && (
                          <p className="text-xs text-stone-500 mt-0.5">{entry.description}</p>
                        )}
                      </div>
                      <div className="text-right shrink-0 flex items-start gap-1">
                        <div>
                          {trip && (
                            <Link to={`/trips/${entry.tripId}/foods`} className="text-xs text-brand-600 hover:text-brand-700 font-medium block">
                              {trip.name || trip.destination}
                            </Link>
                          )}
                          {entry.dateTried && (
                            <p className="text-xs text-stone-400 mt-0.5">{entry.dateTried}</p>
                          )}
                        </div>
                        <div className="flex gap-0.5 ml-1">
                          <button
                            onClick={() => setEditingEntry(entry)}
                            className="btn-ghost text-xs p-1"
                            title="Edit"
                          >✏️</button>
                          <button
                            onClick={() => { if (confirm(`Delete "${entry.name}"?`)) removeEntry(entry.id) }}
                            className="btn-ghost text-xs p-1 text-red-400 hover:text-red-600"
                            title="Delete"
                          >🗑️</button>
                        </div>
                      </div>
                    </div>

                    {entry.rating > 0 && (
                      <p className="text-earth-500 text-sm mt-1">{STARS(entry.rating)}</p>
                    )}
                    {entry.notes && (
                      <p className="text-sm text-stone-600 mt-1 italic">"{entry.notes}"</p>
                    )}

                    {/* Photos */}
                    {photos.length > 0 && (
                      <div className="mt-3">
                        <PhotoGrid photos={photos} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {showForm && (
        <FoodForm
          trips={trips}
          tripId={newEntryTripId}
          onTripChange={setNewEntryTripId}
          onSave={handleAdd}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Edit form */}
      {editingEntry && (
        <FoodForm
          initialData={editingEntry}
          tripId={editingEntry.tripId}
          onSave={handleEdit}
          onCancel={() => setEditingEntry(null)}
        />
      )}
    </div>
  )
}
