import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'

const GEOJSON_URL = 'https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson'
const CACHE_KEY = 'tj_world_geojson'

async function loadGeoJSON() {
  // Try IndexedDB-backed cache (via localStorage for small metadata + IDB for blob) —
  // but GeoJSON is ~2MB so we use a simple localStorage string cache with a version tag.
  try {
    const cached = localStorage.getItem(CACHE_KEY)
    if (cached) return JSON.parse(cached)
  } catch (_) {}

  // Fetch from network
  const res = await fetch(GEOJSON_URL)
  if (!res.ok) throw new Error('GeoJSON fetch failed')
  const json = await res.json()

  // Persist to localStorage for offline use next time
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(json))
  } catch (_) {
    // Storage quota exceeded — skip caching, still render
  }

  return json
}

function applyStyle(feature, visited) {
  const code = feature.properties['ISO_A2']
  const isVisited = visited.has(code)
  return {
    fillColor: isVisited ? '#378f70' : '#e5e7eb',
    fillOpacity: isVisited ? 0.7 : 0.4,
    color: '#fff',
    weight: 0.5,
  }
}

export default function RegionMap({ visitedCodes = [], height = '500px' }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const layerRef = useRef(null)
  const [mapError, setMapError] = useState(null)

  useEffect(() => {
    if (mapRef.current) return
    const map = L.map(containerRef.current, {
      center: [20, 0],
      zoom: 2,
      minZoom: 1,
      maxZoom: 8,
      zoomControl: true,
    })

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap © CARTO',
      subdomains: 'abcd',
    }).addTo(map)

    mapRef.current = map

    const visited = new Set(visitedCodes)
    loadGeoJSON()
      .then((geojson) => {
        const layer = L.geoJSON(geojson, {
          style: (f) => applyStyle(f, visited),
          onEachFeature: (feature, layer) => {
            const code = feature.properties['ISO_A2']
            const name = feature.properties['ADMIN']
            layer.bindTooltip(`${visited.has(code) ? '✅ ' : ''}${name}`, { sticky: true })
          },
        }).addTo(map)
        layerRef.current = layer
      })
      .catch(() => {
        setMapError("Could not load country borders — map will work again when you're back online.")
      })

    return () => {
      map.remove()
      mapRef.current = null
      layerRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!layerRef.current) return
    const visited = new Set(visitedCodes)
    layerRef.current.setStyle((f) => applyStyle(f, visited))
  }, [visitedCodes])

  return (
    <div className="relative w-full" style={{ height }}>
      <div ref={containerRef} className="w-full h-full rounded-xl" />
      {mapError && (
        <div className="absolute inset-x-0 top-3 flex justify-center pointer-events-none">
          <div className="bg-amber-100 text-amber-800 text-xs px-3 py-2 rounded-lg shadow-sm max-w-xs text-center">
            📵 {mapError}
          </div>
        </div>
      )}
    </div>
  )
}
