import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import useTripStore from '../store/useTripStore'
import useMapStore from '../store/useMapStore'
import PinMap from '../components/maps/PinMap'

const CATEGORY_ICONS = {
  food: '🍽️', accommodation: '🏨', activity: '🎯', transport: '🚉', other: '📌',
}

export default function MapPins() {
  const { tripId } = useParams()
  const trip      = useTripStore((s) => s.trips.find((t) => t.id === tripId))
  const allPins   = useMapStore((s) => s.pins)
  const addPin    = useMapStore((s) => s.addPin)
  const removePin = useMapStore((s) => s.removePin)

  const [savedId, setSavedId] = useState(null) // briefly highlights newly saved pin

  const pins = allPins.filter((p) => p.tripId === tripId)

  async function handlePinAdded(data) {
    const pin = await addPin(tripId, data)
    // Flash a "saved" indicator for 2 seconds
    setSavedId(pin.id)
    setTimeout(() => setSavedId(null), 2000)
  }

  function handleDelete(pin) {
    if (!confirm(`Delete "${pin.title}"? This can't be undone.`)) return
    removePin(pin.id)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <p className="text-sm text-stone-500">
          <Link to={`/trips/${tripId}`} className="hover:text-stone-700">{trip?.name}</Link> / Pin Map
        </p>
        <h1 className="page-title mt-0.5">📍 Pin Map</h1>
        <p className="text-stone-500 text-sm mt-1">{pins.length} pin{pins.length !== 1 ? 's' : ''} · Double-click the map to add</p>
      </div>

      <PinMap
        pins={pins}
        destination={trip?.destination}
        onPinAdded={handlePinAdded}
        height="calc(100vh - 220px)"
      />

      {pins.length > 0 && (
        <div className="mt-6">
          <h2 className="section-title mb-3">All Pins</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {pins.map((pin) => (
              <div
                key={pin.id}
                className={`card p-4 flex items-start gap-3 transition-colors ${
                  savedId === pin.id ? 'ring-2 ring-brand-400' : ''
                }`}
              >
                <span className="text-xl">{CATEGORY_ICONS[pin.category] || '📍'}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-stone-900">{pin.title}</p>
                    {savedId === pin.id && (
                      <span className="text-xs text-brand-600 font-medium">✓ Saved</span>
                    )}
                  </div>
                  {pin.notes && <p className="text-xs text-stone-500 mt-0.5">{pin.notes}</p>}
                  <p className="text-xs text-stone-400 mt-1">{pin.lat.toFixed(4)}, {pin.lng.toFixed(4)}</p>
                </div>
                <button
                  onClick={() => handleDelete(pin)}
                  className="btn-ghost text-red-400 hover:text-red-600 text-xs"
                  title="Delete pin"
                >🗑️</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
