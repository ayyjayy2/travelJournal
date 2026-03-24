import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import usePhotoStore from '../store/usePhotoStore'
import useTripStore from '../store/useTripStore'
import PhotoGrid from '../components/gallery/PhotoGrid'
import PhotoUploader from '../components/gallery/PhotoUploader'

const SOURCE_LABELS = {
  all: 'All Photos',
  journal: 'Journal',
  food: 'Food',
  pin: 'Pins',
  manual: 'Uploaded',
}

export default function Gallery() {
  const [searchParams] = useSearchParams()
  const tripFilter = searchParams.get('trip')

  const photos = usePhotoStore((s) => s.photos)
  const trips = useTripStore((s) => s.trips)
  const activeTripId = useTripStore((s) => s.activeTripId)

  const [sourceFilter, setSourceFilter] = useState('all')
  const [selectedTrip, setSelectedTrip] = useState(tripFilter || '')

  let filtered = photos
  if (selectedTrip) filtered = filtered.filter((p) => p.tripId === selectedTrip)
  if (sourceFilter !== 'all') filtered = filtered.filter((p) => p.sourceType === sourceFilter)
  const sorted = [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="page-title">📷 Gallery</h1>
          <p className="text-stone-500 text-sm mt-1">{photos.length} photos across all trips</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {/* Trip filter */}
        <select
          className="input w-auto"
          value={selectedTrip}
          onChange={(e) => setSelectedTrip(e.target.value)}
        >
          <option value="">All Trips</option>
          {trips.map((t) => <option key={t.id} value={t.id}>{t.name || t.destination}</option>)}
        </select>

        {/* Source filter */}
        <div className="flex gap-1 flex-wrap">
          {Object.entries(SOURCE_LABELS).map(([k, label]) => (
            <button
              key={k}
              onClick={() => setSourceFilter(k)}
              className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                sourceFilter === k ? 'bg-stone-800 text-white border-stone-800' : 'border-stone-200 text-stone-600 hover:border-stone-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Upload */}
      <div className="mb-6">
        <PhotoUploader
          tripId={selectedTrip || activeTripId}
          sourceType="manual"
          sourceId="gallery"
          compact={photos.length > 0}
        />
      </div>

      <PhotoGrid photos={sorted} emptyMessage="No photos yet — add some from any trip page, journal entry, or food log" />
    </div>
  )
}
