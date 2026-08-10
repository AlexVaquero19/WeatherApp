<div align="center">
  <img src="public/favicon.svg" alt="WeatherApp Logo" width="120" height="120">
  <br/>
  <h1>🌤️ WeatherApp</h1>
  <p>
    <strong>Una aplicación meteorológica moderna, rápida y elegante construida con Astro y Tailwind CSS</strong>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Astro-FF5D01?style=for-the-badge&logo=astro&logoColor=white" alt="Astro" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="TailwindCSS" />
    <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  </p>
</div>

<hr/>

## ✨ Características

- 📍 **Geolocalización Automática**: Detecta tu ubicación actual para ofrecerte el clima en tiempo real.
- 🌆 **Gestión de Múltiples Ciudades**: Busca y guarda tus ciudades favoritas para acceder rápidamente a ellas.
- 🎨 **Diseño Moderno (Glassmorphism)**: Interfaz minimalista y elegante con efectos translúcidos y desenfoques.
- 🌓 **Modo Claro / Oscuro**: Adaptación completa del tema de la aplicación, incluyendo una gráfica interactiva que cambia de color.
- 📊 **Pronóstico Extendido**: Alterna fácilmente entre una previsión detallada de 7 o 14 días.
- 📉 **Gráfica de 24 Horas**: Visualiza la evolución de la temperatura durante las próximas 24 horas de forma fluida.
- ⚡ **Extremadamente Rápida**: Construida con [Astro](https://astro.build), entregando el mínimo JavaScript posible al cliente.
- 🆓 **API Abierta**: Utiliza [Open-Meteo](https://open-meteo.com) para obtener datos precisos y sin necesidad de API keys.

## 🛠️ Tecnologías Utilizadas

- **Core**: [Astro JS](https://astro.build/)
- **Estilos**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Lógica**: Vanilla JavaScript / TypeScript
- **Gráficos**: SVG generado dinámicamente sin librerías externas.
- **Datos meteorológicos**: [Open-Meteo API](https://open-meteo.com/)
- **Geocodificación**: Nominatim (OpenStreetMap)

## 🚀 Instalación y Uso Local

Para correr este proyecto en tu máquina local, sigue estos pasos:

### 1. Clonar el repositorio
\`\`\`bash
git clone https://github.com/AlexVaquero19/WeatherApp.git
cd WeatherApp
\`\`\`

### 2. Instalar las dependencias
Asegúrate de tener Node.js instalado (v18+ recomendado).
\`\`\`bash
npm install
\`\`\`

### 3. Iniciar el servidor de desarrollo
\`\`\`bash
npm run dev
\`\`\`
La aplicación estará disponible en \`http://localhost:4321\`

### 4. Compilar para producción (Opcional)
\`\`\`bash
npm run build
\`\`\`

## 📱 Capturas de Pantalla

*(Añade aquí algunas capturas de tu aplicación funcionando en modo escritorio y móvil)*

## 🤝 Contribución

Si quieres contribuir a mejorar esta aplicación:
1. Haz un Fork del proyecto.
2. Crea una rama para tu función (\`git checkout -b feature/NuevaCaracteristica\`).
3. Haz un commit con tus cambios (\`git commit -m 'Añade una nueva característica'\`).
4. Sube la rama (\`git push origin feature/NuevaCaracteristica\`).
5. Abre un Pull Request.

---
<div align="center">
  Hecho con ❤️ usando Astro y Tailwind.
</div>
