<div align="center">

# 🌤️ WeatherApp

### El tiempo en tiempo real, con diseño minimalista y sin API key.

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Ver_App-6366F1?style=for-the-badge)](https://alexvaquero19.github.io/WeatherApp)
[![Astro](https://img.shields.io/badge/Astro-7.5-FF5D01?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/PWA-Instalable-10B981?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)

</div>

---

## ✨ Experiencia principal

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🌡️ Tiempo en tiempo real</h3>
      <p>Temperatura actual, sensación térmica, máximas/mínimas, humedad, UV y precipitación con <b>fondo animado dinámico</b> que reacciona al clima y a la hora del día.</p>
    </td>
    <td width="50%" valign="top">
      <h3>📊 Previsión inteligente</h3>
      <p><b>24 horas interactivas</b> (alterna entre Temp., Lluvia % y Viento) y previsión de <b>7 / 14 días</b> con barras térmicas proporcionales y modal de detalle.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🧭 Viento, Luna y Aire</h3>
      <p><b>Brújula SVG animada</b> con rachas, <b>fase lunar</b> astronómica (iluminación y próxima luna llena), <b>calidad del aire (EAQI)</b> y niveles de polen.</p>
    </td>
    <td width="50%" valign="top">
      <h3>🗺️ Radar y utilidades</h3>
      <p><b>Radar de lluvia en vivo</b> con RainViewer, <b>mejor hora para salir</b>, <b>comparador de ciudades</b>, favoritas con <b>★</b> y botón flotante para compartir.</p>
    </td>
  </tr>
</table>

---

## 🎨 Detalles que marcan la diferencia

- **Glassmorphism adaptativo** — modo oscuro y claro con `backdrop-blur` y cabecera fija legible al hacer scroll.
- **PWA con modo offline** — `manifest.webmanifest` + Service Worker (`sw.js`) para instalarla en móvil y ver la última previsión sin conexión.
- **Ajustes persistentes** — `°C / °F`, viento (`km/h`, `m/s`, `mph`), presión (`hPa`, `mmHg`), fondo animado y soporte `prefers-reduced-motion`.
- **Cero API keys** — funciona al 100% con APIs públicas y gratuitas.

---

## 🏗️ Arquitectura

```mermaid
flowchart LR
    U[👤 Usuario] --> A[Astro 7 + Tailwind v4]
    A --> W[Open-Meteo Forecast API]
    A --> Q[Open-Meteo Air Quality API]
    A --> G[Nominatim Reverse Geocoding]
    A --> R[RainViewer Radar Embed]
    A --> S[Service Worker · Caché offline]
```

---

## 🧩 Stack y fuentes de datos

| Capa | Tecnología | Uso |
| :--- | :--- | :--- |
| **Framework** | Astro 7.5 | Generación estática ultrarrápida y arquitectura por componentes |
| **Estilos** | Tailwind CSS 4.3 | Diseño responsive, tokens de tema y glassmorphism |
| **Tiempo y aire** | Open-Meteo API | Previsión 14 días, EAQI y niveles de polen |
| **Geocodificación** | Nominatim (OSM) | Conversión de coordenadas GPS a nombre de ciudad |
| **Radar** | RainViewer | Mapa de precipitación en tiempo real |
| **Offline** | Service Worker | Caché local para consultar la última previsión sin red |

---

## ✅ Funcionalidades destacadas

- [x] Modo oscuro y claro con `theme-color` dinámico
- [x] Comparador de ciudades lado a lado y favoritas con `★`
- [x] Previsión por horas interactiva (`Temp.`, `Lluvia %`, `Viento`)
- [x] Modal de detalle completo por día y píldora de consejos
- [x] Ajustes persistentes (`°C/°F`, `km/h · m/s · mph`, `hPa · mmHg`)
- [x] Despliegue continuo en **GitHub Pages** mediante GitHub Actions

---

<div align="center">
  <sub>Hecho con 💙 usando <a href="https://astro.build/">Astro</a> · Datos por <a href="https://open-meteo.com/">Open-Meteo</a> · Radar por <a href="https://www.rainviewer.com/">RainViewer</a></sub>
</div>
