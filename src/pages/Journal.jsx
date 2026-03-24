import { useParams, Link } from 'react-router-dom'
import useTripStore from '../store/useTripStore'
import useJournalStore from '../store/useJournalStore'
import EntryCard from '../components/journal/EntryCard'

export default function Journal() {
  const { tripId } = useParams()
  const trip = useTripStore((s) => s.trips.find((t) => t.id === tripId))
  const allEntries = useJournalStore((s) => s.entries)

  const entries = allEntries
    .filter((e) => e.tripId === tripId)
    .sort((a, b) => b.date.localeCompare(a.date))

  const grouped = entries.reduce((acc, entry) => {
    if (!acc[entry.date]) acc[entry.date] = []
    acc[entry.date].push(entry)
    return acc
  }, {})

  const sortedDates = Object.keys(grouped).sort((a, b) => b.localeCompare(a))

  return (
    <div className="p-6 max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-stone-500">
            <Link to={`/trips/${tripId}`} className="hover:text-stone-700">
              {trip?.name || trip?.destination}
            </Link> / Journal
          </p>
          <h1 className="page-title mt-0.5">📓 Journal</h1>
        </div>
        <Link to={`/trips/${tripId}/journal/new`} className="btn-primary">+ New Entry</Link>
      </div>

      {entries.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-5xl mb-4">📓</p>
          <h2 className="section-title mb-2">No entries yet</h2>
          <p className="text-stone-500 text-sm mb-6">Start capturing your memories.</p>
          <Link to={`/trips/${tripId}/journal/new`} className="btn-primary">Write your first entry</Link>
        </div>
      ) : (
        <div className="space-y-8">
          {sortedDates.map((date) => (
            <div key={date}>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-px flex-1 bg-stone-200" />
                <span className="text-xs font-medium text-stone-500 uppercase tracking-wide">{date}</span>
                <div className="h-px flex-1 bg-stone-200" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {grouped[date].map((entry) => (
                  <EntryCard key={entry.id} entry={entry} tripId={tripId} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
