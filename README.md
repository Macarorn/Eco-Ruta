# EcoRuta

Planificador de rutas eco-amigables para caminar, pasear en bici o usar transporte público.  
Hecho con **React + Vite + TypeScript + Tailwind**, mapas con **Leaflet**, y persistencia ligera en **localStorage**.  
Incluye historial, métricas, estadísticas, sistema de puntos, logros y ranking.

## Características

- 🌍 Mapa base (OpenStreetMap) centrado en tu ubicación.
- 🧭 Planificación simple: modo, origen/destino y paradas sobre el mapa.
- 📦 Resumen del recorrido: distancia, tiempo, ritmo, calorías y CO₂ ahorrado.
- 🕒 Historial local con filtros, totales y exportación **CSV/PDF**.
- 🏅 Gamificación: puntos, logros automáticos y ranking.
- 📊 Estadísticas: KPIs, distribución por modo y tendencias (sparklines).
- 🛠️ Panel admin de maqueta para crecer a gestión y reportes.

## Stack

- **Frontend:** React 19, React Router DOM, TypeScript, Vite
- **UI:** Tailwind CSS 4 (`@tailwindcss/vite`)
- **Mapas:** Leaflet + react-leaflet (tiles de OpenStreetMap)
- **Estado/Persistencia:** localStorage (historial, puntos, leaderboard demo)
- **Build/Dev:** Vite

## Requisitos

- Node.js 18+ recomendado
- Navegador con permisos de geolocalización  
  En producción usa HTTPS para que `navigator.geolocation` funcione.

## Ejecutar en local

```bash
# instalar deps
npm install

# entorno de desarrollo
npm run dev

# build de producción
npm run build

# previsualizar build
npm run preview

# lint opcional
npm run lint
