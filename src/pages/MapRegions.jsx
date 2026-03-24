import useTripStore from '../store/useTripStore'
import RegionMap from '../components/maps/RegionMap'

export default function MapRegions() {
  const trips = useTripStore((s) => s.trips)

  // Gather all visited country codes across all trips
  const allCodes = [...new Set(trips.flatMap((t) => t.highlightedRegions || []))]

  const countryTrips = {}
  trips.forEach((trip) => {
    (trip.highlightedRegions || []).forEach((code) => {
      if (!countryTrips[code]) countryTrips[code] = []
      countryTrips[code].push(trip.name || trip.destination)
    })
  })

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="page-title">🗺️ World Map</h1>
        <p className="text-stone-500 text-sm mt-1">
          {allCodes.length} {allCodes.length === 1 ? 'country' : 'countries'} visited
        </p>
      </div>

      <div className="card p-4">
        <RegionMap visitedCodes={allCodes} height="calc(100vh - 220px)" />
      </div>

      {allCodes.length > 0 && (
        <div className="mt-6">
          <h2 className="section-title mb-3">Countries visited</h2>
          <div className="flex flex-wrap gap-2">
            {allCodes.map((code) => (
              <div key={code} className="badge bg-brand-100 text-brand-700">
                <span>✅</span>
                <span>{code}</span>
                <span className="text-brand-500 text-xs">({countryTrips[code].join(', ')})</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
