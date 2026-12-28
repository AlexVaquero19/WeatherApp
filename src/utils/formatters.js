/**
 * Formatting utilities for weather data
 */

/**
 * Format temperature with unit symbol
 */
export function formatTemp(celsius, unit = 'C') {
  if (celsius === null || celsius === undefined) return '--';
  if (unit === 'F') return `${Math.round(celsius * 9/5 + 32)}°F`;
  return `${Math.round(celsius)}°C`;
}

/**
 * Format temperature number only (no symbol)
 */
export function tempNum(celsius, unit = 'C') {
  if (celsius === null || celsius === undefined) return '--';
  if (unit === 'F') return Math.round(celsius * 9/5 + 32);
  return Math.round(celsius);
}

/**
 * Format time string "2024-01-01T15:00" → "15:00"
 */
export function formatHour(isoString) {
  if (!isoString) return '';
  const time = isoString.split('T')[1] ?? isoString;
  return time.slice(0, 5);
}

/**
 * Format full date "2024-01-01" → "lun., 1 ene."
 */
export function formatDate(dateString, locale = 'es-ES') {
  if (!dateString) return '';
  const d = new Date(dateString + 'T12:00:00');
  return d.toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short' });
}

/**
 * Format short day "2024-01-01" → "lun."
 */
export function formatDay(dateString, locale = 'es-ES') {
  if (!dateString) return '';
  const d = new Date(dateString + 'T12:00:00');
  const weekday = d.toLocaleDateString(locale, { weekday: 'short' });
  return weekday.charAt(0).toUpperCase() + weekday.slice(1).replace('.', '');
}

/**
 * Is today?
 */
export function isToday(dateString) {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  return dateString === today;
}

/**
 * Format sunrise/sunset "2024-01-01T07:23" → "07:23"
 */
export function formatSunTime(isoString) {
  return formatHour(isoString);
}

/**
 * Format wind speed
 */
export function formatWind(kmh) {
  if (kmh === null || kmh === undefined) return '--';
  return `${Math.round(kmh)} km/h`;
}

/**
 * Format visibility in km
 */
export function formatVisibility(meters) {
  if (meters === null || meters === undefined) return '--';
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
  return `${Math.round(meters)} m`;
}

/**
 * Format pressure in hPa
 */
export function formatPressure(hpa) {
  if (hpa === null || hpa === undefined) return '--';
  return `${Math.round(hpa)} hPa`;
}

/**
 * Format precipitation
 */
export function formatPrecip(mm) {
  if (mm === null || mm === undefined) return '--';
  return `${mm.toFixed(1)} mm`;
}

/**
 * Format humidity
 */
export function formatHumidity(pct) {
  if (pct === null || pct === undefined) return '--';
  return `${Math.round(pct)}%`;
}

/**
 * Percentage to bar width class (0-100 → 0%-100%)
 */
export function pctToWidth(pct) {
  return `${Math.min(100, Math.max(0, Math.round(pct ?? 0)))}%`;
}

/**
 * City display name from geocoding result
 */
export function cityLabel(result) {
  const parts = [result.name];
  if (result.admin1) parts.push(result.admin1);
  if (result.country_code) parts.push(result.country_code.toUpperCase());
  return parts.join(', ');
}

/**
 * Short city label (just name + country)
 */
export function cityShortLabel(result) {
  if (typeof result === 'string') return result;
  const parts = [result.name];
  if (result.country_code) parts.push(result.country_code.toUpperCase());
  return parts.join(', ');
}
