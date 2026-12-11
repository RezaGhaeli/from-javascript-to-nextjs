// The ONE place where the app talks to our Express API (item-api).
// Every other file imports { api } from here.
const API_URL = import.meta.env.VITE_API_URL

if (!API_URL) {
  throw new Error('Missing VITE_API_URL: check client/.env, then restart npm run dev.')
}

// api('/api/items')                                    GET, no log in needed
// api('/api/items', { method: 'POST', body, token })   with the user's log in token
// Always gives back { data, error }: error is a message, or null if it worked.
export async function api(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  try {
    const res = await fetch(API_URL + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
    const data = res.status === 204 ? null : await res.json()   // 204 = done, no body
    if (!res.ok) return { data: null, error: data?.error?.message || `Error ${res.status}` }
    return { data, error: null }
  } catch {
    return { data: null, error: 'Cannot reach the API. Is it running? (npm run dev in item-api)' }
  }
}
