import { useState } from 'react'
import { getFoodSuggestions } from '../../data/foodsByCountry'
import {
  getApiKey,
  setApiKey,
  getCachedSuggestions,
  generateDishSuggestions,
} from '../../services/aiSuggestions'

export default function FoodSuggestions({ destination, countryCode, existingNames, onAdd }) {
  const staticList = getFoodSuggestions(countryCode).filter(
    (s) => !existingNames.includes(s.name),
  )
  const cached = destination ? getCachedSuggestions(destination) : null

  const [aiSuggestions, setAiSuggestions] = useState(cached)
  const [loading, setLoading]             = useState(false)
  const [error, setError]                 = useState(null)
  const [showKeyInput, setShowKeyInput]   = useState(false)
  const [keyDraft, setKeyDraft]           = useState(getApiKey())

  const hasApiKey    = !!getApiKey()
  const displayList  = aiSuggestions
    ? aiSuggestions.filter((s) => !existingNames.includes(s.name))
    : staticList
  const isAiResult   = !!aiSuggestions

  if (!destination && !countryCode) return null
  // Hide only when there's nothing to show AND no destination to generate from
  if (!displayList.length && !loading && !destination) return null

  async function handleGenerate() {
    if (!destination) return
    setError(null)
    setLoading(true)
    try {
      const results = await generateDishSuggestions(destination)
      setAiSuggestions(results)
      setShowKeyInput(false)
    } catch (err) {
      if (err.message === 'NO_API_KEY' || err.message === 'INVALID_KEY') {
        setShowKeyInput(true)
        setError(err.message === 'INVALID_KEY' ? 'Invalid API key — please check and try again.' : null)
      } else {
        setError(err.message || 'Could not generate suggestions.')
      }
    } finally {
      setLoading(false)
    }
  }

  function handleSaveKey(e) {
    e.preventDefault()
    if (!keyDraft.trim()) return
    setApiKey(keyDraft.trim())
    setShowKeyInput(false)
    handleGenerate()
  }

  return (
    <div className="card p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <h4 className="font-medium text-stone-700 text-sm">
            {isAiResult ? '✨ AI-generated dishes to try' : '✨ Local dishes to try'}
          </h4>
          {isAiResult && (
            <span className="text-xs bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded font-medium">AI</span>
          )}
        </div>

        {destination && !loading && (
          <button
            onClick={() => {
              if (hasApiKey || aiSuggestions) handleGenerate()
              else setShowKeyInput(true)
            }}
            className="text-xs text-brand-600 hover:text-brand-700 font-medium"
          >
            {aiSuggestions ? 'Regenerate' : 'Generate with AI'}
          </button>
        )}
      </div>

      {/* API key setup */}
      {showKeyInput && (
        <form onSubmit={handleSaveKey} className="mb-3 p-3 bg-stone-50 rounded-lg space-y-2">
          <p className="text-xs text-stone-600">
            Enter your{' '}
            <span className="font-medium">Anthropic API key</span> to generate personalized dish suggestions.
            It's stored locally on your device only.
          </p>
          <div className="flex gap-2">
            <input
              className="input flex-1 text-sm font-mono"
              type="password"
              placeholder="sk-ant-..."
              value={keyDraft}
              onChange={(e) => setKeyDraft(e.target.value)}
              autoFocus
            />
            <button type="submit" className="btn-primary text-sm">Save & Generate</button>
            <button type="button" onClick={() => setShowKeyInput(false)} className="btn-secondary text-sm">Cancel</button>
          </div>
          {error && <p className="text-xs text-red-500">{error}</p>}
        </form>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex items-center gap-2 py-4 text-sm text-stone-500">
          <svg className="animate-spin h-4 w-4 text-brand-500" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          Generating suggestions for {destination}…
        </div>
      )}

      {/* Error (non-key errors) */}
      {error && !showKeyInput && (
        <p className="text-xs text-red-500 mb-3">{error}</p>
      )}

      {/* Empty state — destination known but no suggestions yet */}
      {!loading && displayList.length === 0 && !showKeyInput && (
        <p className="text-sm text-stone-400 italic py-2">
          No suggestions yet — click "Generate with AI" to get dish ideas for {destination}.
        </p>
      )}

      {/* Dish list */}
      {!loading && displayList.length > 0 && (
        <div className="space-y-1">
          {displayList.map((s) => (
            <div key={s.name} className="flex items-start gap-3 p-2 rounded-lg hover:bg-stone-50 group">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-stone-800">{s.name}</p>
                <p className="text-xs text-stone-500">{s.description}</p>
              </div>
              <button
                onClick={() => onAdd({ name: s.name, description: s.description, isSuggested: true })}
                className="btn-ghost text-xs opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
              >
                + Add
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Footer note */}
      {isAiResult && !loading && (
        <p className="text-xs text-stone-400 mt-3 pt-2 border-t border-stone-100">
          Generated by Claude · cached locally
        </p>
      )}
    </div>
  )
}
