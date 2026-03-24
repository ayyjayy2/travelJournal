import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import PinForm from './PinForm'

const CATEGORY_ICONS = {
  place:         '📍',
  food:          '🍽️',
  accommodation: '🏨',
  transport:     '🚉',
  activity:      '🎯',
  other:         '📌',
}

function makeIcon(emoji) {
  return L.divIcon({
    html: `<span style="font-size:22px;line-height:1">${emoji}</span>`,
    className: '',
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  })
}

async function geocode(query) {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`,
    { headers: { 'User-Agent': 'TravelJournal/1.0' } },
  )
  const data = await res.json()
  if (!data.length) return null
  const d = data[0]
  // boundingbox: [south, north, west, east]
  const bb = d.boundingbox
  return {
    lat: parseFloat(d.lat),
    lng: parseFloat(d.lon),
    bounds: bb ? [[parseFloat(bb[0]), parseFloat(bb[2])], [parseFloat(bb[1]), parseFloat(bb[3])]] : null,
    display: d.display_name,
  }
}

export default function PinMap({ pins = [], destination, onPinAdded, height = '500px' }) {
  const containerRef  = useRef(null)
  const mapRef        = useRef(null)
  const markersRef    = useRef({})
  const [newPinLatLng, setNewPinLatLng] = useState(null)

  // Search bar state
  const [query, setQuery]       = useState('')
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState(null)

  // ── Init map ──────────────────────────────────────────────
  useEffect(() => {
    if (mapRef.current) return

    const map = L.map(containerRef.current, {
      center: [20, 0],
      zoom: 3,
      zoomControl: true,
    })

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap © CARTO',
      subdomains: 'abcd',
    }).addTo(map)

    map.on('dblclick', (e) => {
      L.DomEvent.preventDefault(e)
      setNewPinLatLng(e.latlng)
    })

    mapRef.current = map
    return () => { map.remove(); mapRef.current = null }
  }, [])

  // ── Auto-zoom to destination on mount ────────────────────
  useEffect(() => {
    if (!destination || !mapRef.current) return

    // Always frame the destination — pins sit within it
    geocode(destination).then((result) => {
      if (result && mapRef.current) {
        if (result.bounds) {
          mapRef.current.fitBounds(result.bounds, { padding: [30, 30], animate: false })
        } else {
          mapRef.current.setView([result.lat, result.lng], 8)
        }
      }
    }).catch(() => {})
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destination]) // intentionally only on mount

  // ── Sync pins to map markers ──────────────────────────────
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    const currentIds = new Set(pins.map((p) => p.id))

    Object.keys(markersRef.current).forEach((id) => {
      if (!currentIds.has(id)) {
        markersRef.current[id].remove()
        delete markersRef.current[id]
      }
    })

    pins.forEach((pin) => {
      const emoji = CATEGORY_ICONS[pin.category] || '📍'
      const icon  = makeIcon(emoji)

      if (markersRef.current[pin.id]) {
        markersRef.current[pin.id].setLatLng([pin.lat, pin.lng]).setIcon(icon)
      } else {
        const marker = L.marker([pin.lat, pin.lng], { icon })
          .addTo(map)
          .bindPopup(`
            <strong>${pin.title}</strong>
            ${pin.notes ? `<br/><span style="font-size:12px">${pin.notes}</span>` : ''}
            <br/><em style="font-size:11px;color:#888">${emoji} ${pin.category}</em>
          `)
        markersRef.current[pin.id] = marker
      }
    })
  }, [pins])

  // ── Search handler ────────────────────────────────────────
  async function handleSearch(e) {
    e.preventDefault()
    if (!query.trim() || !mapRef.current) return
    setSearching(true)
    setSearchError(null)
    try {
      const result = await geocode(query.trim())
      if (result) {
        if (result.bounds) {
          mapRef.current.fitBounds(result.bounds, { padding: [30, 30], animate: true, duration: 1.0 })
        } else {
          mapRef.current.flyTo([result.lat, result.lng], 13, { duration: 1.0 })
        }
      } else {
        setSearchError('Location not found')
      }
    } catch {
      setSearchError('Search failed — check your connection')
    } finally {
      setSearching(false)
    }
  }

  function handlePinSaved(data) {
    if (newPinLatLng && onPinAdded) {
      onPinAdded({ ...data, lat: newPinLatLng.lat, lng: newPinLatLng.lng })
    }
    setNewPinLatLng(null)
  }

  return (
    <div className="relative">
      {/* Search bar — floats above map */}
      <form
        onSubmit={handleSearch}
        className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] flex gap-2 w-full max-w-sm px-2"
      >
        <input
          className="input flex-1 shadow-md text-sm"
          style={{ backgroundColor: 'var(--color-paper-50)' }}
          type="text"
          placeholder="Search a location…"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setSearchError(null) }}
        />
        <button
          type="submit"
          disabled={searching}
          className="btn-primary px-3 py-2 text-sm"
          style={{ minWidth: '2.5rem' }}
        >
          {searching ? '…' : '🔍'}
        </button>
      </form>

      {searchError && (
        <p className="absolute top-14 left-1/2 -translate-x-1/2 z-[1000] text-xs bg-white/90 text-red-500 px-3 py-1 rounded-full shadow">
          {searchError}
        </p>
      )}

      <div ref={containerRef} style={{ height }} className="w-full rounded-xl" />
      <p className="text-xs text-stone-400 mt-1 text-center">Double-click the map to add a pin</p>

      {newPinLatLng && (
        <PinForm
          lat={newPinLatLng.lat}
          lng={newPinLatLng.lng}
          onSave={handlePinSaved}
          onCancel={() => setNewPinLatLng(null)}
        />
      )}
    </div>
  )
}
