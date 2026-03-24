import { Link } from 'react-router-dom'
import useTripStore from '../store/useTripStore'
import useJournalStore from '../store/useJournalStore'
import usePhotoStore from '../store/usePhotoStore'
import useFoodStore from '../store/useFoodStore'
import TripCard from '../components/trips/TripCard'

export default function Home() {
  const trips = useTripStore((s) => s.trips)
  const entries = useJournalStore((s) => s.entries)
  const photos = usePhotoStore((s) => s.photos)
  const foods = useFoodStore((s) => s.entries)

  const sortedTrips = [...trips].sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  return (
    <div className="p-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="page-title">✈️ My Travel Journal</h1>
          <p className="text-stone-500 text-sm mt-1">Every journey deserves to be remembered</p>
        </div>
        <Link to="/trips/new" className="btn-primary">
          + New Trip
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Trips', value: trips.length, icon: '✈️' },
          { label: 'Journal Entries', value: entries.length, icon: '📓' },
          { label: 'Photos', value: photos.length, icon: '📷' },
          { label: 'Foods Tried', value: foods.filter((f) => f.status === 'tried' || f.status === 'loved').length, icon: '🍜' },
        ].map((stat) => (
          <div key={stat.label} className="card p-4 text-center">
            <p className="text-2xl">{stat.icon}</p>
            <p className="text-2xl font-bold text-stone-900 mt-1">{stat.value}</p>
            <p className="text-xs text-stone-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Trips */}
      {trips.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-5xl mb-4">🌍</p>
          <h2 className="section-title mb-2">Where have you been?</h2>
          <p className="text-stone-500 text-sm mb-6">Start your travel journal by creating your first trip.</p>
          <Link to="/trips/new" className="btn-primary">Create your first trip</Link>
        </div>
      ) : (
        <>
          <h2 className="section-title mb-4">Your Trips</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {sortedTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
