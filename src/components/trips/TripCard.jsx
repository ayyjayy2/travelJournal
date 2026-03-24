import { Link } from 'react-router-dom'
import { formatDateRange, daysBetween } from '../../utils/dates'

export default function TripCard({ trip }) {
  const days = daysBetween(trip.startDate, trip.endDate)

  return (
    <Link to={`/trips/${trip.id}`} className="card block p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-stone-900 text-lg">{trip.name || trip.destination}</h3>
          <p className="text-sm text-stone-500 flex items-center gap-1 mt-0.5">
            <span>📍</span>{trip.destination}
          </p>
          <p className="text-xs text-stone-400 mt-1">
            {formatDateRange(trip.startDate, trip.endDate)}
            {days && ` · ${days} day${days > 1 ? 's' : ''}`}
          </p>
        </div>
        <span className="text-3xl">{trip.countryCode ? '🌍' : '✈️'}</span>
      </div>
    </Link>
  )
}
