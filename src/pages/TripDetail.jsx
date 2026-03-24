import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import useTripStore from '../store/useTripStore'
import useJournalStore from '../store/useJournalStore'
import usePhotoStore from '../store/usePhotoStore'
import useFoodStore from '../store/useFoodStore'
import useMapStore from '../store/useMapStore'
import useLanguageStore from '../store/useLanguageStore'
import { formatDateRange, daysBetween } from '../utils/dates'

export default function TripDetail() {
  const { tripId } = useParams()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const trip = useTripStore((s) => s.trips.find((t) => t.id === tripId))
  const removeTrip = useTripStore((s) => s.removeTrip)

  const allEntries = useJournalStore((s) => s.entries)
  const allPhotos = usePhotoStore((s) => s.photos)
  const allFoods = useFoodStore((s) => s.entries)
  const allPins = useMapStore((s) => s.pins)
  const allLangEntries = useLanguageStore((s) => s.entries)

  if (!trip) {
    return (
      <div className="p-6 text-center text-stone-500">
        <p className="text-4xl mb-3">🔍</p>
        <p>Trip not found</p>
        <Link to="/" className="btn-primary mt-4 inline-flex">Back to Home</Link>
      </div>
    )
  }

  const entries = allEntries.filter((e) => e.tripId === tripId).sort((a, b) => b.date.localeCompare(a.date))
  const photos = allPhotos.filter((p) => p.tripId === tripId)
  const foods = allFoods.filter((f) => f.tripId === tripId)
  const pins        = allPins.filter((p) => p.tripId === tripId)
  const langEntries = allLangEntries.filter((e) => e.tripId === tripId)

  const days = daysBetween(trip.startDate, trip.endDate)

  async function handleDelete() {
    if (!confirm(`Delete "${trip.name}"? This can't be undone.`)) return
    await removeTrip(tripId)
    navigate('/')
  }

  return (
    <div className="p-6 max-w-3xl">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="page-title">{trip.name || trip.destination}</h1>
            <p className="text-stone-500 flex items-center gap-1 mt-1">
              <span>📍</span>{trip.destination}
            </p>
            <p className="text-stone-400 text-sm mt-0.5">
              {formatDateRange(trip.startDate, trip.endDate)}
              {days && ` · ${days} day${days > 1 ? 's' : ''}`}
            </p>
          </div>
          {/* Settings menu */}
          <div className="relative shrink-0" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="btn-ghost p-2 rounded-full"
              title="Trip settings"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-full mt-1 w-44 card py-1 z-50 shadow-lg">
                <button
                  onClick={() => { setMenuOpen(false); handleDelete() }}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                >
                  🗑️ Delete trip
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick nav cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {[
          { to: `/trips/${tripId}/journal`, icon: '📓', label: 'Journal', count: entries.length, unit: 'entries' },
          { to: `/trips/${tripId}/map/pins`, icon: '📍', label: 'Map Pins', count: pins.length, unit: 'pins' },
          { to: `/trips/${tripId}/foods`, icon: '🍽️', label: 'Foods', count: foods.length, unit: 'dishes' },
          { to: `/trips/${tripId}/language`, icon: '🗣️', label: 'Language', count: langEntries.length, unit: 'words' },
          { to: `/gallery?trip=${tripId}`, icon: '📷', label: 'Photos', count: photos.length, unit: 'photos' },
        ].map((item) => (
          <Link key={item.to} to={item.to} className="card p-4 text-center hover:shadow-md transition-shadow">
            <p className="text-3xl">{item.icon}</p>
            <p className="font-semibold text-stone-900 mt-2">{item.label}</p>
            <p className="text-xs text-stone-400 mt-0.5">{item.count} {item.unit}</p>
          </Link>
        ))}
      </div>

      {/* Recent journal entries */}
      {entries.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="section-title">Recent Entries</h2>
            <Link to={`/trips/${tripId}/journal`} className="text-sm text-brand-600 hover:text-brand-700">View all →</Link>
          </div>
          <div className="space-y-2">
            {entries.slice(0, 3).map((entry) => (
              <Link key={entry.id} to={`/trips/${tripId}/journal/${entry.id}`} className="card p-4 block hover:shadow-md transition-shadow">
                <p className="text-xs text-stone-400">{entry.date}</p>
                <p className="font-medium text-stone-900 mt-0.5">
                  {entry.title || (entry.body ? entry.body.substring(0, 60) + '…' : 'Untitled entry')}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div className="flex flex-wrap gap-3">
        <Link to={`/trips/${tripId}/journal/new`} className="btn-primary">+ Journal Entry</Link>
        <Link to={`/trips/${tripId}/map/pins`} className="btn-secondary">📍 Add Pin</Link>
        <Link to={`/trips/${tripId}/foods`} className="btn-secondary">🍽️ Log Food</Link>
      </div>
    </div>
  )
}
