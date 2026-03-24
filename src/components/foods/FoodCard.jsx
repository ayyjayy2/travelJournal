const STATUS_STYLES = {
  want_to_try: { label: 'Want to try', color: 'bg-blue-100 text-blue-700', icon: '🎯' },
  tried: { label: 'Tried it', color: 'bg-stone-100 text-stone-600', icon: '✔️' },
  loved: { label: 'Loved it!', color: 'bg-brand-100 text-brand-700', icon: '❤️' },
  disliked: { label: 'Not for me', color: 'bg-red-100 text-red-600', icon: '👎' },
}

const STARS = (n) => '★'.repeat(n) + '☆'.repeat(5 - n)

export default function FoodCard({ entry, onStatusChange, onEdit, onDelete }) {
  const s = STATUS_STYLES[entry.status] || STATUS_STYLES.want_to_try

  return (
    <div className="card p-4 flex items-start gap-3">
      <div className="text-2xl leading-none mt-0.5">{s.icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-semibold text-stone-900">{entry.name}</h4>
            {entry.description && <p className="text-xs text-stone-500 mt-0.5 line-clamp-2">{entry.description}</p>}
          </div>
          <div className="flex gap-1 flex-shrink-0">
            <button onClick={() => onEdit?.(entry)} className="btn-ghost text-xs p-1">✏️</button>
            <button onClick={() => onDelete?.(entry.id)} className="btn-ghost text-xs p-1 text-red-400 hover:text-red-600">🗑️</button>
          </div>
        </div>

        {entry.notes && <p className="text-sm text-stone-600 mt-2 italic">"{entry.notes}"</p>}
        {entry.rating && <p className="text-xs text-earth-500 mt-1">{STARS(entry.rating)}</p>}

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className={`badge ${s.color}`}>{s.label}</span>
          {entry.isSuggested && <span className="badge bg-purple-100 text-purple-700">✨ Local pick</span>}
          {entry.dateTried && <span className="text-xs text-stone-400">{entry.dateTried}</span>}
        </div>

        {/* Quick status change */}
        <div className="flex gap-1 mt-2 flex-wrap">
          {Object.entries(STATUS_STYLES).map(([k, v]) => (
            <button
              key={k}
              onClick={() => onStatusChange?.(entry.id, k)}
              className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${
                entry.status === k ? 'bg-stone-800 text-white border-stone-800' : 'border-stone-200 text-stone-500 hover:border-stone-400'
              }`}
            >
              {v.icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
