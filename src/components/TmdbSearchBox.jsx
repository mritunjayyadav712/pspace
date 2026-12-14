import { useEffect, useState } from 'react'
import { hasValidTmdbToken, searchTmdbMulti } from '../lib/tmdb'

export default function TmdbSearchBox({ onSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedTitle, setSelectedTitle] = useState('')

  const tokenConfigured = hasValidTmdbToken()

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed || !tokenConfigured) {
      setResults([])
      setLoading(false)
      if (!trimmed) setError('')
      return undefined
    }

    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const items = await searchTmdbMulti(trimmed, controller.signal)
        setResults(items)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message || 'Unable to search TMDB right now.')
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [query, tokenConfigured])

  const handlePick = (item) => {
    onSelect(item)
    setSelectedTitle(item.title)
    setQuery('')
    setResults([])
  }

  return (
    <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 p-gutter-md flex flex-col gap-gutter-sm">
      <div className="flex items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-lg text-light-on-surface flex items-center gap-gutter-xs">
          <span
            className="material-symbols-outlined text-[18px] text-light-primary"
            aria-hidden="true"
          >
            movie_filter
          </span>
          Autofill from TMDB
        </span>
        <span className="font-mono text-label-sm text-light-on-surface-variant">
          Movies &amp; Shows
        </span>
      </div>

      <div className="relative flex items-center">
        <span
          className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
          aria-hidden="true"
        >
          search
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setSelectedTitle('')
          }}
          placeholder={
            tokenConfigured
              ? 'Search TMDB by title (e.g., Past Lives, Severance)...'
              : 'Set VITE_TMDB_TOKEN in .env to search TMDB'
          }
          disabled={!tokenConfigured}
          className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant/60 pl-9 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant disabled:opacity-60 focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-state-change"
        />
      </div>

      {selectedTitle && (
        <div className="rounded bg-success-container text-on-success-container px-gutter-sm py-1.5 font-body text-body-sm flex items-center gap-gutter-xs">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            check_circle
          </span>
          <span>
            Filled details for <strong>{selectedTitle}</strong>. Review below and click save.
          </span>
        </div>
      )}

      {error && (
        <p role="alert" className="font-body text-body-sm text-light-error">
          {error}
        </p>
      )}

      {loading && (
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Searching TMDB...
        </p>
      )}

      {!loading && query.trim() && results.length === 0 && !error && tokenConfigured && (
        <p className="font-body text-body-sm text-light-on-surface-variant">
          No matching movies or shows found on TMDB.
        </p>
      )}

      {results.length > 0 && (
        <ul className="max-h-56 overflow-y-auto divide-y divide-light-outline-variant/30 rounded border border-light-outline-variant/40 bg-light-surface-container-lowest">
          {results.map((item) => (
            <li key={`${item.mediaType}-${item.id}`}>
              <button
                type="button"
                onClick={() => handlePick(item)}
                className="w-full p-gutter-sm flex items-start gap-gutter-sm text-left hover:bg-accent-soft/50 transition-colors duration-state-change"
              >
                <div className="w-10 h-14 rounded-sm bg-light-surface-container overflow-hidden shrink-0 flex items-center justify-center">
                  {item.posterUrl ? (
                    <img
                      src={item.posterUrl}
                      alt={`${item.title} poster`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span
                      className="material-symbols-outlined text-[18px] text-light-outline"
                      aria-hidden="true"
                    >
                      movie
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-title text-title-sm text-light-on-surface truncate">
                      {item.title}
                    </span>
                    <span className="font-mono text-label-sm text-light-primary shrink-0">
                      {item.mediaType === 'tv' ? 'TV' : 'Film'}
                      {item.year ? ` · ${item.year}` : ''}
                    </span>
                  </div>
                  {item.overview && (
                    <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                      {item.overview}
                    </p>
                  )}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
