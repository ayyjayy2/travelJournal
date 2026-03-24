import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useTripStore from '../store/useTripStore'
import { destinationToCountryCode } from '../utils/countryCodeLookup'

export default function NewTrip() {
  const navigate = useNavigate()
  const addTrip = useTripStore((s) => s.addTrip)

  const [name, setName] = useState('')
  const [destination, setDestination] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!destination.trim()) return
    setSaving(true)
    setError(null)
    try {
      const countryCode = destinationToCountryCode(destination)
      const trip = await addTrip({
        name: name.trim() || destination.trim(),
        destination: destination.trim(),
        countryCode,
        startDate: startDate || null,
        endDate: endDate || null,
      })
      navigate(`/trips/${trip.id}`)
    } catch (err) {
      setError('Something went wrong saving your trip. Please try again.')
      setSaving(false)
    }
  }

  return (
    <div className="p-6 max-w-lg">
      <div className="mb-6">
        <h1 className="page-title">✈️ New Trip</h1>
        <p className="text-stone-500 text-sm mt-1">Set up your next adventure</p>
      </div>

      <div className="card p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label">Destination *</label>
            <input
              className="input"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Kyoto, Japan"
              autoFocus
              required
            />
            <p className="text-xs text-stone-400 mt-1">We'll auto-detect the country for food suggestions & map highlighting</p>
          </div>

          <div>
            <label className="label">Trip Name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={destination || 'e.g. Japan Spring 2026'}
            />
            <p className="text-xs text-stone-400 mt-1">Leave blank to use the destination name</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Start Date</label>
              <input type="date" className="input" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div>
              <label className="label">End Date</label>
              <input type="date" className="input" value={endDate} onChange={(e) => setEndDate(e.target.value)} min={startDate} />
            </div>
          </div>

          <p className="text-xs text-stone-400">Dates are optional — you can fill them in later</p>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>
          )}

          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={saving || !destination.trim()} className="btn-primary disabled:opacity-50">
              {saving ? 'Creating…' : 'Create Trip'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
