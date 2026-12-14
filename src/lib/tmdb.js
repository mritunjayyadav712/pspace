const TMDB_BASE_URL = 'https://api.themoviedb.org/3'
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

export function getTmdbToken() {
  return (import.meta.env.VITE_TMDB_TOKEN || '').trim()
}

export function hasValidTmdbToken() {
  const token = getTmdbToken()
  return Boolean(token && token !== 'your_long_bearer_token_here')
}

export function getTmdbPosterUrl(posterPath) {
  if (!posterPath) return ''
  return `${TMDB_IMAGE_BASE_URL}${posterPath}`
}

async function tmdbFetch(path, signal) {
  const token = getTmdbToken()
  if (!hasValidTmdbToken()) {
    throw new Error('Add a valid VITE_TMDB_TOKEN in .env to enable TMDB search.')
  }

  const response = await fetch(`${TMDB_BASE_URL}${path}`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
    signal,
  })

  if (!response.ok) {
    let detail = `TMDB request failed (${response.status})`
    try {
      const body = await response.json()
      if (body?.status_message) detail = body.status_message
    } catch {
      // Ignore JSON parse failure on non-JSON error responses
    }
    throw new Error(detail)
  }

  return response.json()
}

function normalizeTmdbResult(entry, fallbackMediaType = 'movie') {
  const mediaType = entry.media_type || fallbackMediaType
  const releaseDate = entry.release_date || entry.first_air_date || ''
  return {
    id: entry.id,
    mediaType,
    title: entry.title || entry.name || 'Untitled',
    year: releaseDate ? releaseDate.slice(0, 4) : '',
    overview: entry.overview || '',
    posterPath: entry.poster_path || '',
    posterUrl: getTmdbPosterUrl(entry.poster_path),
    link: `https://www.themoviedb.org/${mediaType}/${entry.id}`,
    voteAverage:
      typeof entry.vote_average === 'number' && entry.vote_average > 0
        ? entry.vote_average.toFixed(1)
        : null,
  }
}

export async function searchTmdbMulti(query, signal) {
  const trimmed = (query || '').trim()
  if (!trimmed) return []

  const data = await tmdbFetch(
    `/search/multi?query=${encodeURIComponent(trimmed)}&include_adult=false&language=en-US&page=1`,
    signal
  )

  return (data.results || [])
    .filter((entry) => entry.media_type === 'movie' || entry.media_type === 'tv')
    .slice(0, 8)
    .map((entry) => normalizeTmdbResult(entry))
}

export async function fetchTrendingMovie(signal) {
  const data = await tmdbFetch('/trending/movie/week?language=en-US', signal)
  const results = data.results || []
  const pick = results.find((m) => m.poster_path) || results[0]
  return pick ? normalizeTmdbResult(pick, 'movie') : null
}
