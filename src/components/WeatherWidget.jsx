import { useCallback, useEffect, useState } from 'react'
import { fetchLiveWeather, readCachedWeather } from '../lib/weather'

const SKYMET_WEATHER_URL = 'https://www.skymetweather.com/'

export default function WeatherWidget({ className = '' }) {
  const [weather, setWeather] = useState(() => readCachedWeather())
  const [loading, setLoading] = useState(() => !readCachedWeather())
  const [error, setError] = useState(false)

  const loadWeather = useCallback(async (forceRefresh = false, signal) => {
    setLoading(true)
    setError(false)
    try {
      const data = await fetchLiveWeather({ forceRefresh, signal })
      setWeather(data)
    } catch (err) {
      if (err.name === 'AbortError') return
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const cached = readCachedWeather()
    if (cached) {
      setWeather(cached)
      setLoading(false)
      return undefined
    }
    const controller = new AbortController()
    loadWeather(false, controller.signal)
    return () => controller.abort()
  }, [loadWeather])

  const tempDisplay =
    weather && typeof weather.temperature === 'number'
      ? `${weather.temperature}°C`
      : '--°C'

  return (
    <div className={`relative group ${className}`}>
      <a
        href={SKYMET_WEATHER_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open detailed weather forecast on Skymet Weather"
        className="block rounded-lg bg-gradient-to-br from-[#E3EEF7] to-[#CCE0F2] p-gutter-lg border border-[#BBD4E8] shadow-[0_4px_14px_rgba(30,58,95,0.06)] hover:brightness-[1.02] hover:border-[#9FC2DE] hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-[0_6px_18px_rgba(30,58,95,0.09)] transition-all duration-surface-enter ease-surface-enter flex flex-col gap-gutter-md cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
      >
        <div className="flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-mono text-headline-lg text-[#1E3A5F] tabular-nums">
                {tempDisplay}
              </span>
              <span className="font-body text-body-sm text-[#4A6580] truncate">
                {loading && !weather
                  ? 'Loading...'
                  : error && !weather
                  ? 'Unavailable'
                  : weather?.conditionLabel || 'Partly Cloudy'}
              </span>
            </div>

            <div className="flex items-center gap-gutter-xs text-[#4A6580] min-w-0">
              <span
                className="material-symbols-outlined text-[16px] text-[#1E3A5F] shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="font-body text-body-sm truncate">
                {weather?.locationName || (loading ? 'Locating...' : 'New Delhi, IN')}
              </span>
              <span
                className="material-symbols-outlined text-[14px] text-[#4A6580] opacity-0 group-hover:opacity-100 transition-opacity duration-state-change shrink-0"
                aria-hidden="true"
              >
                open_in_new
              </span>
            </div>
          </div>

          <div className="w-12 h-12 rounded-md bg-white/55 backdrop-blur-sm border border-white/60 flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-[26px] text-[#1E3A5F]"
              aria-hidden="true"
            >
              {weather?.conditionIcon || 'partly_cloudy_day'}
            </span>
          </div>
        </div>

        {/* Frosted-Glass Smart Advice Strip */}
        <div className="bg-white/55 backdrop-blur-sm border border-white/60 rounded-lg px-3 py-1.5 pr-8 flex items-center justify-between gap-gutter-sm">
          <span className="font-body text-body-sm text-[#4A6580] truncate">
            {weather?.advice ||
              (error
                ? 'Unable to reach weather service'
                : 'Checking local forecast...')}
          </span>
          {weather && typeof weather.apparentTemperature === 'number' && (
            <span className="font-mono text-label-sm text-[#4A6580] tabular-nums shrink-0">
              Feels {weather.apparentTemperature}°C
            </span>
          )}
        </div>
      </a>

      <button
        type="button"
        onClick={() => loadWeather(true)}
        disabled={loading}
        aria-label="Refresh weather"
        title="Refresh weather"
        className="absolute bottom-[27px] right-6 inline-flex items-center justify-center w-5 h-5 rounded-full text-[#4A6580] hover:text-[#1E3A5F] hover:bg-white/70 disabled:opacity-50 transition-colors duration-state-change"
      >
        <span
          className={`material-symbols-outlined text-[14px] ${
            loading ? 'animate-spin' : ''
          }`}
          aria-hidden="true"
        >
          refresh
        </span>
      </button>
    </div>
  )
}
