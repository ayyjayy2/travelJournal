import { useState } from 'react'

const CATEGORIES = ['place', 'food', 'accommodation', 'transport', 'activity', 'other']
const ICONS = { place: '📍', food: '🍽️', accommodation: '🏨', transport: '🚉', activity: '🎯', other: '📌' }

export default function PinForm({ lat, lng, initialData, onSave, onCancel }) {
  const [title, setTitle] = useState(initialData?.title || '')
  const [notes, setNotes] = useState(initialData?.notes || '')
  const [category, setCategory] = useState(initialData?.category || 'place')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onSave({ title: title.trim(), notes: notes.trim() || null, category })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onCancel}>
      <div className="card p-6 w-full max-w-md mx-4" onClick={(e) => e.stopPropagation()}>
        <h3 className="section-title mb-4">
          {initialData ? 'Edit Pin' : '📍 New Pin'}
          {lat && <span className="text-xs text-stone-400 font-normal ml-2">{lat.toFixed(4)}, {lng.toFixed(4)}</span>}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Title *</label>
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Fushimi Inari Shrine"
              autoFocus
              required
            />
          </div>

          <div>
            <label className="label">Category</label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                    category === c
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'border-stone-200 text-stone-600 hover:border-brand-300'
                  }`}
                >
                  {ICONS[c]} {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="label">Notes</label>
            <textarea
              className="textarea"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any notes about this place…"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save Pin</button>
          </div>
        </form>
      </div>
    </div>
  )
}
