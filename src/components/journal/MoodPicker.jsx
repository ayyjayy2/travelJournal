const MOODS = [
  { value: 'amazing', emoji: '🤩', label: 'Amazing' },
  { value: 'good', emoji: '😊', label: 'Good' },
  { value: 'neutral', emoji: '😐', label: 'Neutral' },
  { value: 'tired', emoji: '😴', label: 'Tired' },
  { value: 'difficult', emoji: '😤', label: 'Difficult' },
]

export default function MoodPicker({ value, onChange }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {MOODS.map((m) => (
        <button
          key={m.value}
          type="button"
          onClick={() => onChange(value === m.value ? null : m.value)}
          className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl border transition-colors text-sm ${
            value === m.value
              ? 'border-brand-400 bg-brand-50 text-brand-700'
              : 'border-stone-200 hover:border-stone-300 text-stone-600'
          }`}
        >
          <span className="text-xl">{m.emoji}</span>
          <span className="text-xs">{m.label}</span>
        </button>
      ))}
    </div>
  )
}

export { MOODS }
