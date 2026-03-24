import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import useTripStore from '../store/useTripStore'
import useLanguageStore from '../store/useLanguageStore'
import usePhotoStore from '../store/usePhotoStore'
import PhotoUploader from '../components/gallery/PhotoUploader'
import PhotoGrid from '../components/gallery/PhotoGrid'
import { getPhrases } from '../data/phrasesByCountry'

// ─── Phrase card with copy-to-clipboard ──────────────────────────────────────
function PhraseCard({ phrase, romanization, translation }) {
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(phrase).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div className="flex items-start justify-between gap-3 p-3 rounded-lg hover:bg-stone-50 group">
      <div className="min-w-0">
        <p className="font-medium text-stone-900">{phrase}</p>
        {romanization && <p className="text-xs text-brand-600 mt-0.5 italic">{romanization}</p>}
        <p className="text-sm text-stone-500 mt-0.5">{translation}</p>
      </div>
      <button
        onClick={copy}
        title="Copy phrase"
        className="btn-ghost text-xs opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5"
      >
        {copied ? '✓' : '📋'}
      </button>
    </div>
  )
}

// ─── Add / Edit vocab form ────────────────────────────────────────────────────
function VocabForm({ tripId, initialData, onSave, onCancel }) {
  const [word, setWord]               = useState(initialData?.word || '')
  const [translation, setTranslation] = useState(initialData?.translation || '')
  const [pronunciation, setPronunciation] = useState(initialData?.pronunciation || '')
  const [context, setContext]         = useState(initialData?.context || '')
  const [photoIds, setPhotoIds]       = useState(initialData?.photoIds || [])

  const allPhotos      = usePhotoStore((s) => s.photos)
  const attachedPhotos = allPhotos.filter((p) => new Set(photoIds).has(p.id))
  const sourceId       = initialData?.id || 'lang-new'

  function handlePhotoUploaded(newPhotos) {
    setPhotoIds((ids) => [...ids, ...newPhotos.map((p) => p.id)])
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!word.trim()) return
    onSave({ word: word.trim(), translation: translation.trim() || null, pronunciation: pronunciation.trim() || null, context: context.trim() || null, photoIds })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onCancel}>
      <div className="card p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <h3 className="section-title mb-4">{initialData ? 'Edit Word' : '📝 Add a Word'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Word or Phrase *</label>
            <input className="input" value={word} onChange={(e) => setWord(e.target.value)} placeholder="e.g. ありがとう" autoFocus required />
          </div>
          <div>
            <label className="label">Translation</label>
            <input className="input" value={translation} onChange={(e) => setTranslation(e.target.value)} placeholder="e.g. Thank you" />
          </div>
          <div>
            <label className="label">Pronunciation / Romanization</label>
            <input className="input" value={pronunciation} onChange={(e) => setPronunciation(e.target.value)} placeholder="e.g. Arigatou" />
          </div>
          <div>
            <label className="label">Context / Notes</label>
            <textarea className="textarea" rows={2} value={context} onChange={(e) => setContext(e.target.value)} placeholder="Where did you hear it? How is it used?" />
          </div>
          <div>
            <label className="label">Photos</label>
            {attachedPhotos.length > 0 && <div className="mb-2"><PhotoGrid photos={attachedPhotos} /></div>}
            <PhotoUploader
              tripId={tripId}
              sourceType="language"
              sourceId={sourceId}
              onUploaded={handlePhotoUploaded}
              compact={attachedPhotos.length > 0}
            />
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── Vocab entry card ─────────────────────────────────────────────────────────
function VocabCard({ entry, onEdit, onDelete }) {
  const allPhotos = usePhotoStore((s) => s.photos)
  const photos    = allPhotos.filter((p) => new Set(entry.photoIds).has(p.id))

  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-stone-900 text-lg leading-tight">{entry.word}</p>
          {entry.pronunciation && (
            <p className="text-xs text-brand-600 italic mt-0.5">{entry.pronunciation}</p>
          )}
          {entry.translation && (
            <p className="text-sm text-stone-600 mt-1">{entry.translation}</p>
          )}
          {entry.context && (
            <p className="text-xs text-stone-400 mt-1 italic">"{entry.context}"</p>
          )}
        </div>
        <div className="flex gap-0.5 shrink-0">
          <button onClick={() => onEdit(entry)} className="btn-ghost text-xs p-1" title="Edit">✏️</button>
          <button
            onClick={() => { if (confirm(`Delete "${entry.word}"?`)) onDelete(entry.id) }}
            className="btn-ghost text-xs p-1 text-red-400 hover:text-red-600"
            title="Delete"
          >🗑️</button>
        </div>
      </div>
      {photos.length > 0 && (
        <div className="mt-3">
          <PhotoGrid photos={photos} />
        </div>
      )}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Language() {
  const { tripId } = useParams()
  const trip       = useTripStore((s) => s.trips.find((t) => t.id === tripId))
  const allEntries = useLanguageStore((s) => s.entries)
  const addEntry   = useLanguageStore((s) => s.addEntry)
  const updateEntry = useLanguageStore((s) => s.updateEntry)
  const removeEntry = useLanguageStore((s) => s.removeEntry)

  const [showForm, setShowForm]       = useState(false)
  const [editingEntry, setEditingEntry] = useState(null)
  const [activeCategory, setActiveCategory] = useState(0)

  const entries    = allEntries.filter((e) => e.tripId === tripId)
  const categories = getPhrases(trip?.countryCode)

  async function handleAdd(data) {
    await addEntry(tripId, data)
    setShowForm(false)
  }

  async function handleEdit(data) {
    await updateEntry(editingEntry.id, data)
    setEditingEntry(null)
  }

  if (!trip) return <div className="p-6 text-stone-500">Trip not found</div>

  return (
    <div className="p-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-stone-500">
            <Link to={`/trips/${tripId}`} className="hover:text-stone-700">{trip.name}</Link> / Language
          </p>
          <h1 className="page-title mt-0.5">🗣️ Language</h1>
        </div>
      </div>

      {/* Basic Phrases */}
      {categories.length > 0 ? (
        <div className="card p-5 mb-8">
          <h2 className="section-title mb-4">Basic Phrases</h2>

          {/* Category tabs */}
          <div className="flex gap-2 flex-wrap mb-4">
            {categories.map((cat, i) => (
              <button
                key={cat.category}
                onClick={() => setActiveCategory(i)}
                className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${
                  activeCategory === i
                    ? 'bg-stone-800 text-white border-stone-800'
                    : 'border-stone-200 text-stone-600 hover:border-stone-400'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {/* Phrases list */}
          <div className="divide-y divide-stone-100">
            {categories[activeCategory]?.phrases.map((p) => (
              <PhraseCard key={p.phrase} {...p} />
            ))}
          </div>
        </div>
      ) : (
        <div className="card p-5 mb-8">
          <h2 className="section-title mb-2">Basic Phrases</h2>
          <p className="text-sm text-stone-400 italic">
            No preset phrases for "{trip.destination}" yet — but you can still log words you pick up below.
          </p>
        </div>
      )}

      {/* Vocab I Learned */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">Words I Learned</h2>
          <button onClick={() => setShowForm(true)} className="btn-primary">+ Add Word</button>
        </div>

        {entries.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-4xl mb-3">📖</p>
            <p className="section-title mb-1">Nothing logged yet</p>
            <p className="text-stone-500 text-sm mb-5">
              Pick up a word or phrase on your travels and save it here.
            </p>
            <button onClick={() => setShowForm(true)} className="btn-primary">Add your first word</button>
          </div>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <VocabCard
                key={entry.id}
                entry={entry}
                onEdit={setEditingEntry}
                onDelete={removeEntry}
              />
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <VocabForm
          tripId={tripId}
          onSave={handleAdd}
          onCancel={() => setShowForm(false)}
        />
      )}
      {editingEntry && (
        <VocabForm
          tripId={tripId}
          initialData={editingEntry}
          onSave={handleEdit}
          onCancel={() => setEditingEntry(null)}
        />
      )}
    </div>
  )
}
