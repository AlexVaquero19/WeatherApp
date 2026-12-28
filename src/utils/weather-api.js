/**
 * Open-Meteo API utilities
 * Docs: https://open-meteo.com/en/docs
 * Geocoding: https://open-meteo.com/en/docs/geocoding-api
 * No API key required!
 */

const WEATHER_BASE = 'https://api.open-meteo.com/v1/forecast';
const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1/search';
const AIR_QUALITY_BASE = 'https://air-quality-api.open-meteo.com/v1/air-quality';

/**
 * Fetch current air quality data (EAQI + pollutants) for a lat/lon location
 */
export async function fetchAirQuality(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: ['european_aqi', 'pm2_5', 'pm10', 'ozone', 'nitrogen_dioxide', 'grass_pollen', 'birch_pollen', 'olive_pollen'].join(','),
    timezone: 'auto',
  });

  const res = await fetch(`${AIR_QUALITY_BASE}?${params}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Air Quality API error: ${res.status}`);
  return res.json();
}

/**
 * Fetch complete weather data for a lat/lon location
 */
export async function fetchWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'precipitation',
      'rain',
      'snowfall',
      'weather_code',
      'cloud_cover',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
      'surface_pressure',
      'uv_index',
      'visibility',
      'dew_point_2m',
      'is_day',
    ].join(','),
    hourly: [
      'temperature_2m',
      'apparent_temperature',
      'precipitation_probability',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'visibility',
      'uv_index',
      'surface_pressure',
    ].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'uv_index_max',
      'shortwave_radiation_sum',
    ].join(','),
    timezone: 'auto',
    forecast_days: '14',
    wind_speed_unit: 'kmh',
  });

  const res = await fetch(`${WEATHER_BASE}?${params}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Weather API error: ${res.status}`);
  return res.json();
}

/**
 * Search cities by name using Open-Meteo Geocoding API
 */
export async function searchCities(query, count = 8) {
  if (!query || query.trim().length < 2) return [];

  const params = new URLSearchParams({
    name: query.trim(),
    count: count.toString(),
    language: 'es',
    format: 'json',
  });

  const res = await fetch(`${GEO_BASE}?${params}`);
  if (!res.ok) throw new Error(`Geocoding API error: ${res.status}`);
  const data = await res.json();
  return data.results ?? [];
}

/**
 * Get user's current position via Geolocation API
 * Returns { latitude, longitude }
 */
export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocalización no disponible'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
      (err) => reject(err),
      { timeout: 10000, maximumAge: 300000 }
    );
  });
}

/**
 * Reverse geocode lat/lon to a city name using Open-Meteo geocoding trick:
 * We search by coordinates via a nearby-cities lookup fallback.
 * Returns a city label string.
 */
export async function reversGeocode(latitude, longitude) {
  // Use a public nominatim endpoint (no key needed, rate-limit friendly for personal use)
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=es`,
      { headers: { 'User-Agent': 'WeatherApp/1.0' } }
    );
    if (!res.ok) throw new Error('Nominatim error');
    const data = await res.json();
    const addr = data.address;
    return addr.city || addr.town || addr.village || addr.municipality || addr.county || 'Mi ubicación';
  } catch {
    return 'Mi ubicación';
  }
}

/**
 * Parse hourly data into a clean array for the next 24 hours
 */
export function parseHourlyForecast(hourlyData, currentTime) {
  const times = hourlyData.time;
  let nowStr;
  if (currentTime && typeof currentTime === 'string') {
    nowStr = currentTime.slice(0, 13); // "2026-12-28T23" in the city's own timezone
  } else {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    nowStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}`;
  }

  // Find the index for the current hour
  const startIdx = times.findIndex((t) => t >= nowStr);
  const idx = startIdx >= 0 ? startIdx : 0;

  const hours = [];
  for (let i = idx; i < Math.min(idx + 25, times.length); i++) {
    hours.push({
      time: times[i],
      temp: hourlyData.temperature_2m[i],
      feelsLike: hourlyData.apparent_temperature[i],
      precipProb: hourlyData.precipitation_probability[i],
      precip: hourlyData.precipitation[i],
      weatherCode: hourlyData.weather_code[i],
      windSpeed: hourlyData.wind_speed_10m[i],
      visibility: hourlyData.visibility[i],
      uvIndex: hourlyData.uv_index[i],
    });
  }
  return hours;
}

/**
 * Parse daily forecast data
 */
export function parseDailyForecast(dailyData) {
  return dailyData.time.map((date, i) => ({
    date,
    weatherCode: dailyData.weather_code[i],
    tempMax: dailyData.temperature_2m_max[i],
    tempMin: dailyData.temperature_2m_min[i],
    feelsMax: dailyData.apparent_temperature_max[i],
    feelsMin: dailyData.apparent_temperature_min[i],
    sunrise: dailyData.sunrise[i],
    sunset: dailyData.sunset[i],
    precipitation: dailyData.precipitation_sum[i],
    precipProb: dailyData.precipitation_probability_max[i],
    windMax: dailyData.wind_speed_10m_max[i],
    uvMax: dailyData.uv_index_max[i],
    radiation: dailyData.shortwave_radiation_sum[i],
  }));
}
