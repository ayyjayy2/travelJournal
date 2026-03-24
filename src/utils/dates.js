export const today = () => new Date().toISOString().split('T')[0]

export const now = () => new Date().toISOString()

export const formatDate = (isoDate) => {
  if (!isoDate) return ''
  const d = new Date(isoDate + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export const formatDateShort = (isoDate) => {
  if (!isoDate) return ''
  const d = new Date(isoDate + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export const formatDateRange = (start, end) => {
  if (!start && !end) return 'Undated'
  if (!end) return formatDate(start)
  return `${formatDateShort(start)} – ${formatDate(end)}`
}

export const daysBetween = (start, end) => {
  if (!start || !end) return null
  const a = new Date(start)
  const b = new Date(end)
  return Math.round((b - a) / (1000 * 60 * 60 * 24)) + 1
}
