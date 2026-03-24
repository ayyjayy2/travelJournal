import { useParams, useNavigate, Link } from 'react-router-dom'
import useTripStore from '../store/useTripStore'
import useJournalStore from '../store/useJournalStore'
import EntryForm from '../components/journal/EntryForm'

export default function NewJournalEntry() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const trip = useTripStore((s) => s.trips.find((t) => t.id === tripId))
  const addEntry = useJournalStore((s) => s.addEntry)

  async function handleSave(data) {
    const entry = await addEntry(tripId, data)
    navigate(`/trips/${tripId}/journal/${entry.id}`)
  }

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <p className="text-sm text-stone-500">
          <Link to={`/trips/${tripId}/journal`} className="hover:text-stone-700">
            {trip?.name} / Journal
          </Link> / New Entry
        </p>
        <h1 className="page-title mt-0.5">📝 New Entry</h1>
      </div>

      <div className="card p-6">
        <EntryForm
          tripId={tripId}
          onSave={handleSave}
          onCancel={() => navigate(`/trips/${tripId}/journal`)}
        />
      </div>
    </div>
  )
}
