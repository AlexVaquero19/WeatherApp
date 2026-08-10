/**
 * WMO Weather Interpretation Codes
 * https://open-meteo.com/en/docs
 */

export const WEATHER_CODES = {
  0:  { label: 'Despejado',           icon: 'sunny',          group: 'clear' },
  1:  { label: 'Principalmente despejado', icon: 'mostly-sunny',  group: 'clear' },
  2:  { label: 'Parcialmente nublado', icon: 'partly-cloudy',  group: 'cloudy' },
  3:  { label: 'Nublado',             icon: 'cloudy',         group: 'cloudy' },
  45: { label: 'Niebla',              icon: 'foggy',          group: 'fog' },
  48: { label: 'Niebla con escarcha', icon: 'foggy',          group: 'fog' },
  51: { label: 'Llovizna ligera',     icon: 'drizzle',        group: 'rain' },
  53: { label: 'Llovizna moderada',   icon: 'drizzle',        group: 'rain' },
  55: { label: 'Llovizna intensa',    icon: 'drizzle',        group: 'rain' },
  56: { label: 'Llovizna helada ligera', icon: 'sleet',       group: 'sleet' },
  57: { label: 'Llovizna helada intensa', icon: 'sleet',      group: 'sleet' },
  61: { label: 'Lluvia ligera',       icon: 'rainy',          group: 'rain' },
  63: { label: 'Lluvia moderada',     icon: 'rainy',          group: 'rain' },
  65: { label: 'Lluvia intensa',      icon: 'heavy-rain',     group: 'rain' },
  66: { label: 'Lluvia helada ligera', icon: 'sleet',         group: 'sleet' },
  67: { label: 'Lluvia helada intensa', icon: 'sleet',        group: 'sleet' },
  71: { label: 'Nevada ligera',       icon: 'snowy',          group: 'snow' },
  73: { label: 'Nevada moderada',     icon: 'snowy',          group: 'snow' },
  75: { label: 'Nevada intensa',      icon: 'heavy-snow',     group: 'snow' },
  77: { label: 'Granizo',             icon: 'hail',           group: 'snow' },
  80: { label: 'Chubascos ligeros',   icon: 'showers',        group: 'rain' },
  81: { label: 'Chubascos moderados', icon: 'showers',        group: 'rain' },
  82: { label: 'Chubascos violentos', icon: 'heavy-rain',     group: 'rain' },
  85: { label: 'Chubascos de nieve ligeros', icon: 'snow-showers', group: 'snow' },
  86: { label: 'Chubascos de nieve intensos', icon: 'heavy-snow', group: 'snow' },
  95: { label: 'Tormenta',            icon: 'stormy',         group: 'storm' },
  96: { label: 'Tormenta con granizo ligero', icon: 'stormy', group: 'storm' },
  99: { label: 'Tormenta con granizo intenso', icon: 'stormy', group: 'storm' },
};

/**
 * Returns weather info for a given WMO code
 */
export function getWeatherInfo(code) {
  return WEATHER_CODES[code] ?? { label: 'Desconocido', icon: 'cloudy', group: 'cloudy' };
}

/**
 * Dynamic theme config based on weather group + day/night
 */
export function getTheme(code, isDay = true) {
  const info = getWeatherInfo(code);
  const themes = {
    clear: {
      day:   { gradient: 'from-sky-950 via-blue-900 to-amber-900',   accent: '#f59e0b', particle: 'sun' },
      night: { gradient: 'from-slate-950 via-indigo-950 to-purple-950', accent: '#818cf8', particle: 'stars' },
    },
    cloudy: {
      day:   { gradient: 'from-slate-900 via-slate-800 to-blue-950',  accent: '#94a3b8', particle: 'clouds' },
      night: { gradient: 'from-slate-950 via-slate-900 to-slate-800', accent: '#64748b', particle: 'stars' },
    },
    fog: {
      day:   { gradient: 'from-slate-800 via-slate-700 to-slate-800', accent: '#cbd5e1', particle: 'fog' },
      night: { gradient: 'from-slate-950 via-slate-900 to-slate-800', accent: '#94a3b8', particle: 'fog' },
    },
    rain: {
      day:   { gradient: 'from-slate-950 via-blue-950 to-blue-900',   accent: '#60a5fa', particle: 'rain' },
      night: { gradient: 'from-slate-950 via-blue-950 to-indigo-950', accent: '#3b82f6', particle: 'rain' },
    },
    sleet: {
      day:   { gradient: 'from-slate-900 via-slate-800 to-blue-900',  accent: '#93c5fd', particle: 'sleet' },
      night: { gradient: 'from-slate-950 via-blue-950 to-slate-900',  accent: '#60a5fa', particle: 'sleet' },
    },
    snow: {
      day:   { gradient: 'from-slate-800 via-blue-100/10 to-slate-700', accent: '#e0f2fe', particle: 'snow' },
      night: { gradient: 'from-slate-950 via-blue-950 to-slate-900',    accent: '#bae6fd', particle: 'snow' },
    },
    storm: {
      day:   { gradient: 'from-slate-950 via-purple-950 to-slate-900', accent: '#a855f7', particle: 'storm' },
      night: { gradient: 'from-slate-950 via-purple-950 to-indigo-950', accent: '#7c3aed', particle: 'storm' },
    },
  };
  const group = themes[info.group] ?? themes.cloudy;
  return group[isDay ? 'day' : 'night'];
}

/**
 * Wind direction label from degrees
 */
export function windDirection(degrees) {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSO', 'SO', 'OSO', 'O', 'ONO', 'NO', 'NNO'];
  return dirs[Math.round(degrees / 22.5) % 16];
}

/**
 * UV Index label
 */
export function uvLabel(uv) {
  if (uv <= 2) return { label: 'Bajo', color: 'text-green-400' };
  if (uv <= 5) return { label: 'Moderado', color: 'text-yellow-400' };
  if (uv <= 7) return { label: 'Alto', color: 'text-orange-400' };
  if (uv <= 10) return { label: 'Muy alto', color: 'text-red-400' };
  return { label: 'Extremo', color: 'text-purple-400' };
}
