const WEATHER_CACHE_KEY = 'pspace_weather_cache_v1'
const CACHE_TTL_MS = 30 * 60 * 1000 // 30 minutes

const DEFAULT_COORDS = {
  latitude: 28.6139,
  longitude: 77.209,
  fallbackLabel: 'New Delhi, IN',
}

const WEATHER_CODE_MAP = {
  0: { label: 'Clear Sky', icon: 'wb_sunny' },
  1: { label: 'Mainly Clear', icon: 'partly_cloudy_day' },
  2: { label: 'Partly Cloudy', icon: 'partly_cloudy_day' },
  3: { label: 'Overcast', icon: 'cloud' },
  45: { label: 'Foggy', icon: 'foggy' },
  48: { label: 'Depositing Rime Fog', icon: 'foggy' },
  51: { label: 'Light Drizzle', icon: 'rainy' },
  53: { label: 'Drizzle', icon: 'rainy' },
  55: { label: 'Dense Drizzle', icon: 'rainy' },
  56: { label: 'Freezing Drizzle', icon: 'rainy' },
  57: { label: 'Heavy Freezing Drizzle', icon: 'rainy' },
  61: { label: 'Light Rain', icon: 'rainy' },
  63: { label: 'Rain', icon: 'rainy' },
  65: { label: 'Heavy Rain', icon: 'rainy' },
  66: { label: 'Freezing Rain', icon: 'rainy' },
  67: { label: 'Heavy Freezing Rain', icon: 'rainy' },
  71: { label: 'Light Snow', icon: 'weather_snowy' },
  73: { label: 'Snow', icon: 'weather_snowy' },
  75: { label: 'Heavy Snow', icon: 'weather_snowy' },
  77: { label: 'Snow Grains', icon: 'weather_snowy' },
  80: { label: 'Rain Showers', icon: 'rainy' },
  81: { label: 'Moderate Showers', icon: 'rainy' },
  82: { label: 'Heavy Showers', icon: 'rainy' },
  85: { label: 'Snow Showers', icon: 'weather_snowy' },
  86: { label: 'Heavy Snow Showers', icon: 'weather_snowy' },
  95: { label: 'Thunderstorm', icon: 'thunderstorm' },
  96: { label: 'Thunderstorm & Hail', icon: 'thunderstorm' },
  99: { label: 'Severe Thunderstorm', icon: 'thunderstorm' },
}

const RAIN_CODES = new Set([
  51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99,
])

export function mapWeatherCode(code) {
  return WEATHER_CODE_MAP[code] || { label: 'Partly Cloudy', icon: 'partly_cloudy_day' }
}

export function getSmartWeatherAdvice({
  temperature,
  precipitation,
  rain,
  weatherCode,
  windSpeed,
  uvIndexMax,
}) {
  if (RAIN_CODES.has(weatherCode) || precipitation > 0 || rain > 0) {
    return 'Take an umbrella ☔'
  }
  if (typeof temperature === 'number' && temperature < 15) {
    return 'Wear a jacket 🧥'
  }
  if (typeof temperature === 'number' && temperature >= 15 && temperature <= 20) {
    return 'Carry a light layer / hoodie 🧶'
  }
  if (
    (typeof temperature === 'number' && temperature > 34) ||
    (typeof uvIndexMax === 'number' && uvIndexMax >= 7)
  ) {
    return 'Wear a hat & sunglasses, stay hydrated 🧢☀️'
  }
  if (typeof windSpeed === 'number' && windSpeed > 25) {
    return 'Windy outside 💨'
  }
  return 'Pleasant weather outside ✨'
}

export function readCachedWeather() {
  try {
    const raw = window.localStorage.getItem(WEATHER_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.timestamp || !parsed?.data) return null
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null
    }
    return parsed.data
  } catch {
    return null
  }
}

function writeCachedWeather(data) {
  try {
    window.localStorage.setItem(
      WEATHER_CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), data })
    )
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function getCurrentCoordinates() {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      resolve({ ...DEFAULT_COORDS, usedFallback: true })
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          fallbackLabel: null,
          usedFallback: false,
        })
      },
      () => {
        resolve({ ...DEFAULT_COORDS, usedFallback: true })
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 15 * 60 * 1000,
      }
    )
  })
}

async function reverseGeocodeLocation(latitude, longitude, fallbackLabel, signal) {
  try {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
        latitude
      )}&longitude=${encodeURIComponent(longitude)}&localityLanguage=en`,
      { signal }
    )
    if (!response.ok) throw new Error('Geocoding failed')
    const geo = await response.json()
    const area = geo.locality || geo.city || geo.principalSubdivision
    const country = geo.countryCode
    if (area && country) return `${area}, ${country}`
    if (area) return area
    return fallbackLabel || 'Current Location'
  } catch {
    return fallbackLabel || 'Current Location'
  }
}

export async function fetchLiveWeather({ forceRefresh = false, signal } = {}) {
  if (!forceRefresh) {
    const cached = readCachedWeather()
    if (cached) return cached
  }

  const coords = await getCurrentCoordinates()
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
    coords.latitude
  )}&longitude=${encodeURIComponent(
    coords.longitude
  )}&current=temperature_2m,apparent_temperature,precipitation,rain,weather_code,wind_speed_10m&daily=uv_index_max&timezone=Asia%2FKolkata`

  const [weatherRes, locationName] = await Promise.all([
    fetch(weatherUrl, { signal }),
    reverseGeocodeLocation(
      coords.latitude,
      coords.longitude,
      coords.fallbackLabel,
      signal
    ),
  ])

  if (!weatherRes.ok) {
    throw new Error(`Weather request failed (${weatherRes.status})`)
  }

  const payload = await weatherRes.json()
  const current = payload.current || {}
  const uvIndexMax = payload.daily?.uv_index_max?.[0] ?? null
  const temperature =
    typeof current.temperature_2m === 'number'
      ? Math.round(current.temperature_2m)
      : null
  const apparentTemperature =
    typeof current.apparent_temperature === 'number'
      ? Math.round(current.apparent_temperature)
      : null
  const weatherCode = current.weather_code ?? 2
  const { label, icon } = mapWeatherCode(weatherCode)

  const result = {
    temperature,
    apparentTemperature,
    precipitation: current.precipitation ?? 0,
    rain: current.rain ?? 0,
    weatherCode,
    conditionLabel: label,
    conditionIcon: icon,
    windSpeed: current.wind_speed_10m ?? 0,
    uvIndexMax,
    locationName,
    usedFallback: coords.usedFallback,
    advice: getSmartWeatherAdvice({
      temperature: current.temperature_2m,
      precipitation: current.precipitation ?? 0,
      rain: current.rain ?? 0,
      weatherCode,
      windSpeed: current.wind_speed_10m ?? 0,
      uvIndexMax,
    }),
  }

  writeCachedWeather(result)
  return result
}
