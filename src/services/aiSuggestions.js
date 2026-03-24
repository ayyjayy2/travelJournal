const CACHE_PREFIX = 'ai_food_'
const API_KEY_KEY  = 'anthropic_api_key'

export function getApiKey()      { return localStorage.getItem(API_KEY_KEY) || '' }
export function setApiKey(k)     { localStorage.setItem(API_KEY_KEY, k.trim()) }
export function clearApiKey()    { localStorage.removeItem(API_KEY_KEY) }

export function getCachedSuggestions(destination) {
  const raw = localStorage.getItem(CACHE_PREFIX + destination.toLowerCase().trim())
  if (!raw) return null
  try { return JSON.parse(raw) } catch { return null }
}

export async function generateDishSuggestions(destination) {
  const apiKey = getApiKey()
  if (!apiKey) throw new Error('NO_API_KEY')

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
      'anthropic-dangerous-direct-browser-calls': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: `List 8-10 must-try local dishes and street foods for a traveler visiting ${destination}.
Return ONLY a raw JSON array — no markdown, no explanation. Each item must have exactly two keys:
"name": dish name (string)
"description": one sentence under 100 characters explaining what it is`,
      }],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    if (response.status === 401) throw new Error('INVALID_KEY')
    throw new Error(err?.error?.message || `API error ${response.status}`)
  }

  const data = await response.json()
  const text = data.content[0].text.trim()

  // Strip optional markdown fences
  const json = text.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim()
  const suggestions = JSON.parse(json)

  localStorage.setItem(
    CACHE_PREFIX + destination.toLowerCase().trim(),
    JSON.stringify(suggestions),
  )

  return suggestions
}
