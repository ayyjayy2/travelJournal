import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import useTripStore from '../store/useTripStore'
import useFoodStore from '../store/useFoodStore'
import FoodCard from '../components/foods/FoodCard'
import FoodForm from '../components/foods/FoodForm'
import FoodSuggestions from '../components/foods/FoodSuggestions'

const STATUS_ORDER = ['want_to_try', 'tried', 'loved', 'disliked']

export default function Foods() {
  const { tripId } = useParams()
  const trip = useTripStore((s) => s.trips.find((t) => t.id === tripId))
  const allEntries = useFoodStore((s) => s.entries)
  const addEntry = useFoodStore((s) => s.addEntry)
  const updateEntry = useFoodStore((s) => s.updateEntry)
  const removeEntry = useFoodStore((s) => s.removeEntry)

  const [showForm, setShowForm] = useState(false)
  const [editingEntry, setEditingEntry] = useState(null)
  const [filter, setFilter] = useState('all')

  const entries = allEntries.filter((e) => e.tripId === tripId)
  const existingNames = entries.map((e) => e.name)

  let filtered = filter === 'all' ? entries : entries.filter((e) => e.status === filter)
  const sorted = [...filtered].sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status))

  const triedCount = entries.filter((e) => e.status === 'tried' || e.status === 'loved').length

  async function handleAdd(data) {
    await addEntry(tripId, { ...data, countryCode: trip?.countryCode, isCustom: true })
    setShowForm(false)
  }

  async function handleSuggestAdd(suggestion) {
    await addEntry(tripId, {
      name: suggestion.name,
      description: suggestion.description,
      countryCode: trip?.countryCode,
      status: 'want_to_try',
      isSuggested: true,
    })
  }

  async function handleEdit(data) {
    await updateEntry(editingEntry.id, data)
    setEditingEntry(null)
  }

  async function handleStatusChange(id, status) {
    await updateEntry(id, { status, dateTried: status !== 'want_to_try' ? new Date().toISOString().split('T')[0] : null })
  }

  return (
    <div className="p-6 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-stone-500">
            <Link to={`/trips/${tripId}`} className="hover:text-stone-700">{trip?.name}</Link> / Foods
          </p>
          <h1 className="page-title mt-0.5">🍽️ Foods</h1>
          <p className="text-stone-500 text-sm mt-1">{triedCount} of {entries.length} dishes tried</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary">+ Add Dish</button>
      </div>

      {(trip?.destination || trip?.countryCode) && (
        <div className="mb-6">
          <FoodSuggestions
            destination={trip.destination}
            countryCode={trip.countryCode}
            existingNames={existingNames}
            onAdd={handleSuggestAdd}
          />
        </div>
      )}

      {entries.length > 0 && (
        <div className="flex gap-1 flex-wrap mb-4">
          {[['all', 'All'], ['want_to_try', '🎯 Want to try'], ['tried', '✔️ Tried'], ['loved', '❤️ Loved'], ['disliked', '👎 Disliked']].map(([k, label]) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                filter === k ? 'bg-stone-800 text-white border-stone-800' : 'border-stone-200 text-stone-600 hover:border-stone-400'
              }`}
            >
              {label} ({k === 'all' ? entries.length : entries.filter((e) => e.status === k).length})
            </button>
          ))}
        </div>
      )}

      {sorted.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-5xl mb-4">🍜</p>
          <h2 className="section-title mb-2">Nothing here yet</h2>
          <p className="text-stone-500 text-sm mb-6">
            {trip?.countryCode
              ? 'Check the local dish suggestions above, or add your own.'
              : 'Add dishes you want to try or have tried on this trip.'}
          </p>
          <button onClick={() => setShowForm(true)} className="btn-primary">Add a dish</button>
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((entry) => (
            <FoodCard
              key={entry.id}
              entry={entry}
              onStatusChange={handleStatusChange}
              onEdit={(e) => setEditingEntry(e)}
              onDelete={removeEntry}
            />
          ))}
        </div>
      )}

      {showForm && <FoodForm onSave={handleAdd} onCancel={() => setShowForm(false)} />}
      {editingEntry && <FoodForm initialData={editingEntry} onSave={handleEdit} onCancel={() => setEditingEntry(null)} />}
    </div>
  )
}
